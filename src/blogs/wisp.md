---
title: Why I built a coding agent that refuses to touch the cloud
date: '2026-11-25'
description: Notes on wisp, a local-first Rust coding-agent harness built around a CPU budget instead of a GPU budget.
category: 'tech-blog'
tags: ['rust', 'agents', 'local-first', 'llm']
author: Anikait
---

Most coding agents assume you have a frontier model sitting behind an API key. I don't want that assumption baked into my workflow — partly because I like owning the tools I depend on, and partly because sending every file I'm editing to someone else's server is a habit I'd rather not get used to. So I built `wisp`: a local-first Rust agent harness designed around a CPU budget, not a GPU budget.

## The constraint is the design

`wisp` is meant to run on whatever you already have — a daily-driver laptop, a CPU-bound workstation, or a small box reachable over Tailscale. That means two numbers mattered more than anything else while building it:

- idle daemon RSS under **25 MiB**
- a warm CLI round-trip under **10 ms**

Hitting those meant the daemon inspects live CPU topology and free RAM at startup rather than assuming a fixed thread count, and it keeps the hot path — `wisp status`, `wisp run` — off the network entirely. On Linux, IPC to the daemon and to `llama-server` both default to Unix domain sockets. There's no listener to firewall, because there's nothing listening on the network.

```
wisp CLI → UDS → wisp daemon → UDS/HTTP → llama-server (local)
```

If you want to point it at a bigger model on a Tailscale box instead of your laptop, that's a config change, not an architecture change — the daemon doesn't care where the socket on the other end lives, only that it's reachable.

## Decoupling the editor

Most agent tools bolt themselves directly into one editor. I didn't want `wisp` tied to Neovim just because that's what I use, so the daemon exposes an NDJSON-over-Unix-socket protocol (`--ide-socket`) that any editor can speak. `wisp.nvim` is just the reference client — it attaches to the socket, forwards buffer/cursor/LSP state, and renders diffs and tool calls in a floating window. Writing a client for another editor means implementing one small wire protocol, not re-architecting the agent.

## Config as code, sandboxed

The one place I did want real expressiveness is configuration — roles, tools, hooks, custom hardware profiles. Rather than inventing a half-hearted YAML DSL that inevitably needs an escape hatch, `wisp` embeds LuaJIT, out-of-process, for `init.lua` and modular `lua/*.lua` files:

```lua
wisp.setup({
  profiles = { "daily_driver", "pure_ai", "eco" },
  backends = { main = { model = "qwen2.5-coder-7b" } },
})
```

Keeping it out-of-process and sandboxed means a bad config can't take the daemon down with it, and `wisp.register_mode` + `wisp.sys.info()` give you enough hooks to build custom tools and harnesses without forking the project.

## What I'm still measuring

I'm deliberately not publishing throughput numbers I haven't actually run — the benchmark doc is explicit that unmeasured figures don't belong in it. The next real milestone is a Phase 5 ablation: naive whole-file prompt stuffing versus the full pipeline (AST context packer, KV-prefix stabilization, constrained tool schema, automatic verify/repair loop), measured across small local models on Pass@1 and patch-apply success rate. If the systems work doesn't move those numbers, it wasn't worth doing.

For now, `wisp` does what I wanted: an agent that lives on my machine, talks to a model that also lives on my machine, and doesn't need either of those facts to change for it to be useful.

Code: [github.com/ST3ALT4/wisp](https://github.com/ST3ALT4/wisp)
