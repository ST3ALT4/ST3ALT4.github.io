export interface Education {
	institution: string;
	degree: string;
	timeline: string;
}

export interface SkillCategory {
	area: string;
	technologies: string[];
}

export interface Certification {
	title: string;
	issuer: string;
	description: string;
}

export interface SystemSpecItem {
	key: string;
	value: string;
}

export interface Profile {
	name: string;
	fullName: string;
	handle: string;
	headline: string;
	bio: string;
	systemSpecs: SystemSpecItem[];
	links: {
		github: string;
		email: string;
	};
	education: Education;
	skills: SkillCategory[];
	certifications: Certification[];
	interests: string[];
}

export const profile: Profile = {
	name: 'Ani',
	fullName: 'Ani',
	handle: 'ST3ALT4',
	headline: 'Electronics & Computer Engineering · Systems, Edge AI & Silicon',
	bio: 'I enjoy exploring systems that shine in tightly constrained environments or where speed is everything—whether in low-level software, GPU computing, or digital electronics. I daily drive Arch Linux btw, and I am currently migrating my workflow to Nix.',
	systemSpecs: [
		{ key: 'HOST', value: 'Arch Linux → Nix' },
		{ key: 'EDITOR', value: 'Neovim' },
		{ key: 'FOCUS', value: 'Systems · Edge AI · Silicon' },
		{ key: 'SCHOOL', value: "TIET '27 (B.E. ECE)" },
		{ key: 'STACK', value: 'Rust · C++ · CUDA · Verilog' }
	],
	links: {
		github: 'https://github.com/ST3ALT4',
		email: 'mailto:anikait.work@gmail.com'
	},
	education: {
		institution: 'Thapar Institute of Engineering & Technology',
		degree: 'B.E. Electronics and Computer Engineering',
		timeline: 'Expected 2027'
	},
	skills: [
		{
			area: 'Languages',
			technologies: ['C', 'C++', 'Rust', 'Python', 'Go', 'SQL']
		},
		{
			area: 'Embedded & RTOS',
			technologies: ['ESP32', 'NVIDIA Jetson Nano', 'FreeRTOS', 'Arduino']
		},
		{
			area: 'Debugging & Profiling',
			technologies: ['GDB', 'LLDB', 'LLVM/Clang', 'Nsight Systems']
		},
		{
			area: 'Systems & Build Tools',
			technologies: ['Linux', 'Nix', 'Docker', 'Kubernetes', 'Git', 'Make', 'CMake']
		},
		{
			area: 'GPU & Performance',
			technologies: [
				'CUDA',
				'CUDA Python',
				'Numba',
				'CuPy',
				'TensorRT',
				'NVIDIA DeepStream',
				'Vulkan'
			]
		},
		{
			area: 'ML & Vision',
			technologies: ['PyTorch', 'NumPy', 'pandas', 'OpenCV', 'ONNX', 'DALI']
		},
		{
			area: 'Hardware Design',
			technologies: ['Verilog', 'SystemVerilog', 'KLayout', 'Verilator', 'KiCAD']
		}
	],
	certifications: [
		{
			issuer: 'NVIDIA Deep Learning Institute (DLI)',
			title: 'AI on Jetson Nano',
			description: 'Deploying TensorRT inference software on resource-constrained ARM edge devices.'
		},
		{
			issuer: 'NVIDIA Deep Learning Institute (DLI)',
			title: 'Accelerated Computing in CUDA C/C++',
			description:
				'Writing and optimising parallel kernels, managing memory, profiling with Nsight Systems.'
		},
		{
			issuer: 'NVIDIA Deep Learning Institute (DLI)',
			title: 'Accelerated Computing with CUDA Python',
			description: 'GPU-accelerated software design using Numba CUDA.'
		},
		{
			issuer: 'NVIDIA Deep Learning Institute (DLI)',
			title: 'Deep Learning Fundamentals',
			description: 'Implementing CNN architectures and end-to-end training pipelines.'
		}
	],
	interests: [
		'Systems programming',
		'GPU computing',
		'Edge AI',
		'Embedded firmware',
		'Developer tooling',
		'Digital electronics'
	]
};
