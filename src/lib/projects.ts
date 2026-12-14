import type { Project } from './types';

export const projects: Project[] = [
	{
		slug: 'wisp',
		name: 'wisp: CPU-First Extensible Agent Harness',
		shortName: 'wisp',
		domain: 'systems',
		featured: true,
		tagline: 'Local-first Rust coding-agent harness built for CPU-bound machines.',
		description:
			'A local-first coding agent harness for CPU-bound workstations, daily-driver laptops, and remote Tailscale inference boxes. Talks to a local llama-server/Ollama over a Unix domain socket, not the network, and ships a sandboxed LuaJIT control plane for custom tools, roles, and hooks.',
		stack: ['Rust', 'LuaJIT', 'llama.cpp', 'UDS/IPC'],
		metrics: ['< 25 MiB RSS', '< 10 ms CLI', 'UDS IPC'],
		pipeline: 'wisp CLI → UDS → wisp daemon → UDS/HTTP → llama-server (local)',
		blogSlug: 'wisp',
		href: 'https://github.com/ST3ALT4/wisp',
		highlights: [
			'Daemon targets < 25 MiB idle RSS and < 10 ms CLI round-trip, inspecting live CPU topology and free RAM to pick thread/KV layouts.',
			'Defaults to Unix domain sockets for llama-server IPC on Linux — no network listener required to run locally.',
			'Out-of-process sandboxed LuaJIT config layer (wisp.setup) for modular profiles, custom tools/roles, and lifecycle hooks.',
			'Decouples editors behind an NDJSON-over-UDS IDE protocol (wisp-ide), with wisp.nvim as the reference Neovim client.'
		]
	},
	{
		slug: 'wispr',
		name: 'wispr: Voice Control for Remote Linux over Tailscale',
		shortName: 'wispr',
		domain: 'gpu-ai',
		featured: true,
		tagline: 'On-device speech-to-intent for controlling a Linux box by voice, no cloud.',
		description:
			'An Android app plus a small Rust daemon that lets you say "download the ubuntu iso to downloads" and have it happen on a remote Linux machine over Tailscale — with both speech recognition and intent parsing running entirely on the phone.',
		stack: ['Rust', 'Kotlin/Compose', 'ExecuTorch', 'Tailscale'],
		metrics: ['On-device ASR', 'Zero root/sudo', 'Tailscale WS'],
		pipeline: 'Android (Whisper-tiny → Qwen2.5-0.5B) → {intent, args} over Tailscale → wisprd',
		blogSlug: 'wispr',
		href: 'https://github.com/ST3ALT4/wispr',
		highlights: [
			'ASR (Whisper-tiny) and intent parsing (Qwen2.5-0.5B) both run on-device via ExecuTorch — no network round-trip to understand a command.',
			'wisprd never shells out to sudo/su/pkexec and never runs as root, enforced at the command-construction layer as defense in depth.',
			'A deterministic risk classifier (not model-based) gates anything risky — overwrites, writes outside the workspace root, large downloads, update targets — behind an explicit confirm step.',
			'Tailscale handles network-layer auth/encryption; a lightweight pairing token on top means wisprd never blindly trusts every peer on the tailnet.'
		]
	},
	{
		slug: 'flint',
		name: 'flint: Nix Dev-Shell Generator',
		shortName: 'flint',
		domain: 'systems',
		featured: true,
		tagline: 'Scans a project and generates a minimal Nix flake.nix dev shell.',
		description:
			"A Rust CLI that detects a project's languages and dev tools, then writes a flake.nix with explicit pkgs.* references and sane per-toolchain env defaults — so dropping into a reproducible dev shell doesn't mean hand-writing Nix first.",
		stack: ['Rust', 'Nix'],
		metrics: ['Zero `with pkgs;`', 'Managed blocks', '8+ toolchains'],
		blogSlug: 'flint',
		href: 'https://github.com/ST3ALT4/flint',
		highlights: [
			'Detects Python (uv/poetry/pdm/pip/conda), C/C++ (clang/gcc/cmake/meson), Rust, JS/TS, Go, Zig, and Java toolchains, plus tools like just and pre-commit.',
			'Generates explicit devShells.default with no `with pkgs;` and per-toolchain env defaults (RUST_SRC_PATH, CC=clang, GOTOOLCHAIN=local, JAVA_HOME, etc.).',
			'Re-runs only touch a managed block (`# flint:managed-start` ... `# flint:managed-end`); hand-added userPackages are always preserved.',
			'`flint preview` shows the detected stack and the flake.nix it would write without touching the filesystem.'
		]
	},
	{
		slug: 'crix',
		name: 'CRIX: Code Runtime & Input eXplorer',
		shortName: 'CRIX',
		domain: 'systems',
		featured: true,
		tagline: 'Multi-language visual code-execution and data-structure explorer.',
		description:
			'Feed CRIX a C/C++/Rust/Go/Python source file or a LeetCode-style function, and it combines LSP symbol analysis, DAP step-by-step debugging, and name-free topology inference to render an interactive Vulkan + ImGui visualization — or a headless JSON/table trace for CI.',
		stack: ['C++17', 'Vulkan', 'LLVM/Clang', 'DAP', 'ImGui'],
		metrics: ['Vulkan + ImGui', 'LSP + DAP', '5 languages'],
		pipeline: 'Source → LSP (symbols) + DAP (lldb-dap) → Topology Inference → Vulkan UI / JSON',
		href: 'https://github.com/ST3ALT4/crix',
		highlights: [
			'Explorer mode renders textbook-quality diagrams — trees, linked lists, arrays/windows, stacks/queues — with a synchronized animation engine and adaptive pacing that slows down on swaps/mutations/calls.',
			'Arena mode wraps a pasted function or class with an auto-generated harness and testcase JSON, for LeetCode-style step-through.',
			'Auto-detects the language server (clangd, rust-analyzer, pyright, gopls) for scopes/symbols, and steps real execution via cppdap + lldb-dap.',
			'Classifies data structures from runtime pointer graphs and mutation behavior — without relying on variable or field names — and exports full traces as JSON.'
		]
	},
	{
		slug: 'esp32-spotify-controller',
		name: 'ESP32 Spotify Controller',
		shortName: 'esp32-spotify',
		domain: 'embedded',
		tagline: 'Custom embedded firmware & physical interface for Spotify Web API.',
		description:
			'Hardware controller firmware with interrupt-driven inputs, custom I2C display drivers, and secure cloud API integration running on FreeRTOS.',
		stack: ['C++', 'ESP-IDF', 'FreeRTOS', 'I2C', 'CMake'],
		metrics: ['GPIO ISR', '128×64 OLED', '2.5s poll'],
		href: 'https://github.com/ST3ALT4/spotify-controller',
		highlights: [
			'ESP32 firmware for a physical Spotify controller with 5 buttons, a 128×64 SSD1306 OLED, buzzer, and photoresistor.',
			'Interrupt-driven buttons (GPIO ISR → FreeRTOS queue → callback), I2C OLED driver with framebuffer, and one-shot ADC light sensing.',
			'Wi-Fi and Spotify Web API integration (OAuth refresh-token flow, HTTPS/JSON via cJSON) polling state every 2.5s.'
		]
	},
	{
		slug: 'edgeai-sim',
		name: 'Hand-Tracking Particle Simulator',
		shortName: 'edgeai-sim',
		domain: 'gpu-ai',
		tagline: 'Real-time gesture-driven particle dynamics on NVIDIA Jetson edge AI.',
		description:
			'Embedded edge AI application combining hardware-accelerated video pipelines with deep neural networks for responsive, zero-latency physical simulation.',
		stack: ['Python', 'OpenCV', 'NVIDIA DeepStream', 'Docker', 'Jetson Nano'],
		metrics: ['30+ FPS', '21 keypoints', 'L4T Docker'],
		href: 'https://github.com/ST3ALT4/edgeai_sim',
		highlights: [
			'Gesture-controlled particle simulator using CUDA-accelerated resnet18-hand pose estimation (21 keypoints) at 30+ FPS on Jetson Nano.',
			'Hardware-accelerated DeepStream pipeline offloading video encode and decode directly on NVIDIA silicon.',
			'Hand position, finger count, and wrist tilt dynamically modulate gravity, attraction, particle count, size, and vortex rotation.',
			'Containerised with Docker (L4T base image) for reproducible, single-command edge deployment.'
		]
	},
	{
		slug: 'nn-pruning-toolkit',
		name: 'Neural Network Pruning Analysis Toolkit',
		shortName: 'nn-pruning',
		domain: 'gpu-ai',
		tagline: 'Custom parallel CUDA kernels & benchmarking harness for model sparsity.',
		description:
			'High-performance evaluation framework benchmarking structured vs. unstructured neural network pruning, identifying hardware crossover thresholds.',
		stack: ['Python', 'PyTorch', 'NumPy', 'CUDA (Numba)'],
		metrics: ['Custom CUDA', 'Sparsity bench'],
		highlights: [
			'Reproducible evaluation harness comparing structured vs. unstructured pruning, measuring memory footprint and runtime.',
			'Custom parallel CUDA kernels for magnitude thresholding and sparse matrix multiplication.',
			'Identified the hardware crossover point where optimized sparse implementations surpass dense-library baselines.'
		]
	},
	{
		slug: 'dotd',
		name: 'dotd: Downloads Folder Organiser Daemon',
		shortName: 'dotd',
		domain: 'systems',
		tagline: 'Automated background file organisation daemon for Linux.',
		description:
			'High-efficiency background service written in Go with rule-based routing, collision handling, and native systemd/journald integration.',
		stack: ['Go', 'Linux', 'systemd'],
		metrics: ['systemd', '8 categories', '7-cmd CLI'],
		href: 'https://github.com/ST3ALT4/dotd',
		highlights: [
			'Lightweight Go daemon that sorts incoming files in ~/Downloads by type using an editable, nested dotd.conf covering 8 categories — docs, images, audio, video, archives, installers, web, and code.',
			'Only rescans when something changed, waits for file sizes to stabilise before moving, and safely ignores unfinished browser downloads (.crdownload, .part, .tmp).',
			'7-command CLI (start, stop, reload, status, install, uninstall, run) with systemd start-on-boot and journald logging.'
		]
	}
];
