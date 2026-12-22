---
title: The AI overlords please have mercy
date: '2026-12-08'
description: flint scans a project and generates a minimal Nix dev shell, so switching projects doesn't mean rewriting the same flake by hand every time.
category: 'tech-blog'
tags: ['nix', 'rust', 'tooling']
author: Ani
---

So i got an old device on which i decided to run nixos as i wanted to try something new, the nix experience so far had been kinda meh... i like the idea of
nix but setting it up and writing configs and flake files take a lot of time so i though maybe i should automate this, and voila here is flint.

## What it actually does

```sh
flint preview   # show detected stack + the flake.nix it would write, no filesystem changes
flint init      # create a flake.nix based on your project structure and depencies
flint           # scan . and write/update flake.nix (same as `flint init`)
flint list      # see every supported language/toolchain/dev tool
```

It detects languages and their specific toolchain (Python via `uv`/`poetry`/`pdm`/`pip`/`conda`, C/C++ via `clang`/`gcc`/`cmake`/`meson`, Rust via `nixpkgs` or `rustup`, JS/TS, Go, Zig, Java), plus dev tools like `just`, `pre-commit`, and `protobuf`/`buf`. The generated flake has no `with pkgs;` — every package reference is explicit — and systems are fanned out with `nixpkgs.lib.genAttrs` instead of pulling in `flake-utils` as a dependency just for that.

so this is probably first project which had been fully vibecoded from start to finish and let me tell you i feel i can no longer code and i am at a 
weird place where i dont know how to feel about them 

Code: [github.com/ST3ALT4/flint](https://github.com/ST3ALT4/flint)
