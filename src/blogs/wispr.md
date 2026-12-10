---
title: Controlling my Linux box by voice, without asking a cloud server what I said
date: '2026-12-03'
description: wispr pushes speech recognition and intent parsing onto the phone itself, so voice commands never leave the device to be understood.
category: 'tech-blog'
tags: ['privacy', 'android', 'rust', 'on-device-ml']
author: Anikait
---

I wanted to say "download the ubuntu iso to downloads" at my phone and have it happen on a machine at home, without opening an SSH session first. That's a small, solvable problem. The part I actually cared about was _where the understanding happens_ — I didn't want a phrase like that leaving the phone as raw audio before anyone decided what to do with it. So `wispr` does both speech recognition and intent parsing on-device, and only sends a small structured command over the network.

## Two constraints, in order

1. **No required backend.** The core voice-to-action path has to work fully self-contained, because most people pairing a phone to a Linux box won't have anything else installed.
2. **On-device first.** ASR and intent-parsing both run on the phone via ExecuTorch — not in the cloud, and not on the remote device either.

```
Android app                                   wisprd (remote Linux box)
┌───────────────────────────┐                 ┌──────────────────────────┐
│ push-to-talk               │                 │ WS listener, bound to    │
│ → Whisper-tiny (ExecuTorch)│   WebSocket      │ the Tailscale interface  │
│ → Qwen2.5-0.5B (intent)    │ ──over Tailscale→│ pairing-token auth       │
│ → {intent, args} JSON      │                 │ risk.rs: no-sudo, jail,  │
│ → confirm-sheet for risky  │ ←────────────── │ confirm gate             │
│   actions                  │                 │ JobManager (progress)    │
└───────────────────────────┘                 └──────────────────────────┘
```

Both sides of the wire speak the exact same `{intent, args}` JSON shape, which sounds obvious but saves you from maintaining two translation layers that quietly drift apart.

## The part I'm most careful about: the daemon that runs on the receiving box

`wisprd` is the thing with actual blast radius — it runs on a machine I care about. So the safety model isn't "ask the LLM to be careful," it's deterministic code:

- `wisprd` never invokes `sudo`, `su`, `pkexec`, or `doas`, and never runs as root. This is enforced at the point where `Command` objects get constructed, not just in a risk-classifier layer above it — defense in depth, not a single gate.
- A separate, non-model risk classifier decides whether an action needs confirmation: overwriting a file, writing outside the configured workspace root, a download of unknown/large size, or an update target. Everything else auto-executes, because waiting for a confirm tap on "what's the update status" would defeat the point of a voice assistant.
- Tailscale provides the network-layer auth and encryption. A lightweight pairing token sits on top of that, so `wisprd` isn't implicitly trusting every device on the tailnet — only ones that completed a pairing handshake.

## Why not just reuse `wisp`

`wisp` — a separate project of mine — is a coding-agent daemon, and it's tempting to reuse infrastructure between two Rust daemons I both wrote. I decided against making it load-bearing here: `wisp`'s daemon is Unix-socket-only with no network listener, and has no concept of downloads, jobs, or device control — wiring `wispr` to depend on it would mean every `wispr` install also needs `wisp` configured correctly, for a feature most people won't use. Instead, forwarding a freeform utterance to a local `wisp` daemon's `Ask` RPC is an _optional_ path, gated off by default, only used if `wispd` happens to already be running on that box.

## Where it is now

Early. The Android app doesn't need to exist until the on-device models are already talking to a working `wisprd` — pairing, the risk gate, and real streaming downloads come before a single line of ASR code, so I'm not debugging two unfinished halves of the system at once.

Code: [github.com/ST3ALT4/wispr](https://github.com/ST3ALT4/wispr)
