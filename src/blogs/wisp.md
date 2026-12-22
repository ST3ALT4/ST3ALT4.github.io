---
title: a coding agent that lives on my laptop
date: '2026-11-25'
description: wisp is a local-first coding agent in rust that runs on a normal cpu instead of needing a gpu or an api key.
category: 'tech-blog'
tags: ['rust', 'agents', 'local-first', 'llm']
author: Ani
---

so every coding agent out there kinda assumes you have an api key and a big model sitting on someone else's server. i dont really like sending every file i'm working on to some random server, and i also just like owning the tools i use. so i started building wisp, a coding agent that runs on whatever machine i already have, my laptop or a small box on my tailscale network, no gpu needed.

## how it works

```
wisp CLI → UDS → wisp daemon → UDS/HTTP → llama-server (local)
```

there's a small daemon that sits in the background and talks to a local llama-server over unix sockets, so nothing is listening on the network. the goal is to keep the daemon under 25 MiB of ram when idle and make the cli respond in under 10 ms, because if it's slow i'm just not gonna use it. it also checks how many cores and how much free ram you have when it starts instead of guessing.

if you want to use a bigger model on another machine over tailscale you just change the config, nothing else.

## editor stuff

i use neovim but i didnt want wisp to only work with neovim, so the daemon talks a simple json protocol over a socket and `wisp.nvim` is just one client for it. if someone wants vscode or helix support they just have to write a small client.

## config

config is in lua (luajit), like neovim:

```lua
wisp.setup({
  profiles = { "daily_driver", "pure_ai", "eco" },
  backends = { main = { model = "qwen2.5-coder-7b" } },
})
```

it runs in a separate process so if your config breaks it doesnt take the daemon down with it.

## where its at

still a work in progress. i havent benchmarked it properly yet so i'm not putting any numbers here that i havent actually measured. next thing is to actually test if all the context tricks make small local models better at writing code or if i'm just wasting my time lol.

Code: [github.com/ST3ALT4/wisp](https://github.com/ST3ALT4/wisp)
