import type { Project } from './types';

export const projects: Project[] = [
	{
		slug: 'crix',
		name: 'CRIX: Code Runtime & Input eXplorer',
		tagline: 'Interactive C/C++ execution tracer & debugger driven via DAP & Clang AST.',
		description:
			'Advanced debugging tool that auto-compiles C/C++ with clang and drives a live lldb-dap session through a Debug Adapter Protocol client, merging compiler symbol scopes with runtime states.',
		stack: ['C++17', 'LLVM/Clang', 'LLDB', 'DAP'],
		href: 'https://github.com/ST3ALT4/crix',
		highlights: [
			'Debugging tool that auto-compiles C/C++ with clang -g -O0 and drives a live lldb-dap debugger through a Debug Adapter Protocol client.',
			'Records variables, pointers, call stacks, and control flow at every execution step.',
			'Uses a clangd LSP client for symbol scope and type resolution, merged with runtime values across nested scopes.',
			'Exports traces as JSON, with a terminal trace mode featuring per-step deltas and interactive step-through.'
		]
	},
	{
		slug: 'esp32-spotify-controller',
		name: 'ESP32 Spotify Controller',
		tagline: 'Custom embedded firmware & physical interface for Spotify Web API.',
		description:
			'Hardware controller firmware with interrupt-driven inputs, custom I2C display drivers, and secure cloud API integration running on FreeRTOS.',
		stack: ['C++', 'ESP-IDF', 'FreeRTOS', 'I2C', 'CMake'],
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
		tagline: 'Real-time gesture-driven particle dynamics on NVIDIA Jetson edge AI.',
		description:
			'Embedded edge AI application combining hardware-accelerated video pipelines with deep neural networks for responsive, zero-latency physical simulation.',
		stack: ['Python', 'OpenCV', 'NVIDIA DeepStream', 'Docker', 'Jetson Nano'],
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
		tagline: 'Custom parallel CUDA kernels & benchmarking harness for model sparsity.',
		description:
			'High-performance evaluation framework benchmarking structured vs. unstructured neural network pruning, identifying hardware crossover thresholds.',
		stack: ['Python', 'PyTorch', 'NumPy', 'CUDA (Numba)'],
		highlights: [
			'Reproducible evaluation harness comparing structured vs. unstructured pruning, measuring memory footprint and runtime.',
			'Custom parallel CUDA kernels for magnitude thresholding and sparse matrix multiplication.',
			'Identified the hardware crossover point where optimized sparse implementations surpass dense-library baselines.'
		]
	},
	{
		slug: 'dotd',
		name: 'dotd: Downloads Folder Organiser Daemon',
		tagline: 'Automated background file organisation daemon for Linux.',
		description:
			'High-efficiency background service written in Go with rule-based routing, collision handling, and native systemd/journald integration.',
		stack: ['Go', 'Linux', 'systemd'],
		href: 'https://github.com/ST3ALT4/dotd',
		highlights: [
			'Lightweight Go daemon that sorts incoming files in ~/Downloads by type using an editable JSON configuration (12 default rules).',
			'Waits for file sizes to stabilise, safely ignores unfinished browser downloads (.crdownload, .part, .tmp), and renames collisions.',
			'6-command CLI (start, stop, status, install, uninstall, run) with systemd start-on-boot and journald logging.'
		]
	}
];
