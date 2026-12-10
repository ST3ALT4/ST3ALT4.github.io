---
title: I got tired of hand-writing flake.nix, so I stopped
date: '2026-12-08'
description: flint scans a project and generates a minimal Nix dev shell, so switching projects doesn't mean rewriting the same flake by hand every time.
category: 'tech-blog'
tags: ['nix', 'rust', 'tooling']
author: Anikait
---

I'm in the middle of moving my daily setup to Nix, and the one thing that kept slowing me down wasn't Nix itself — it was writing the same `flake.nix` boilerplate for every project. A Rust crate needs `RUST_SRC_PATH` for rust-analyzer. A `uv`-managed Python project wants `UV_PYTHON_DOWNLOADS=never`. A C project wants `CC=clang` if that's the toolchain you actually use. None of that is hard, it's just repetitive enough that I was copy-pasting old flakes between repos and manually fixing the parts that didn't apply. So I wrote `flint` to do the scanning and writing for me.

## What it actually does

```sh
flint preview   # show detected stack + the flake.nix it would write, no filesystem changes
flint           # scan . and write/update flake.nix (same as `flint init`)
flint list      # see every supported language/toolchain/dev tool
```

It detects languages and their specific toolchain (Python via `uv`/`poetry`/`pdm`/`pip`/`conda`, C/C++ via `clang`/`gcc`/`cmake`/`meson`, Rust via `nixpkgs` or `rustup`, JS/TS, Go, Zig, Java), plus dev tools like `just`, `pre-commit`, and `protobuf`/`buf`. The generated flake has no `with pkgs;` — every package reference is explicit — and systems are fanned out with `nixpkgs.lib.genAttrs` instead of pulling in `flake-utils` as a dependency just for that.

## The part that actually matters: re-runs

A generator that only works on day one isn't useful, because real `flake.nix` files accumulate hand-added packages over a project's life. So `flint` only ever touches a managed block:

```nix
# flint:managed-start
# ...toolchain-detected packages and env...
# flint:managed-end
```

Anything in `userPackages` is yours — `flint` reads it, never overwrites it, and re-running after adding a new language to the project just updates the managed section around it. `flint --force` exists for the rare case you want a clean regeneration (it also migrates flakes written by older `flint` versions to the current layout), but it's opt-in, not the default.

## Why this, specifically, in Rust

There's no deep reason beyond: it's a small, fast CLI that runs once per `cd` into a new project, and I didn't want to wait on a runtime startup for that. `nixpkgs` resolves to whatever channel you configure (`flint config`, or `--channel` for a one-off run), so `flake.lock` stays reproducible across machines without `flint` itself needing to pin anything beyond what the project asks for.

It's a small tool. It just happens to be the one I reach for every single time I start something new.

Code: [github.com/ST3ALT4/flint](https://github.com/ST3ALT4/flint)
