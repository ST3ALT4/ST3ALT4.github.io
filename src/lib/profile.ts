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

export interface Profile {
	name: string;
	fullName?: string;
	headline: string;
	bio: string;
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
	fullName: 'Anikait',
	headline: 'Electronics & Computer Engineering student',
	bio: 'I enjoy exploring stuff which shines in a highly constraint enviroment or something in which speed is everything weather it is software or digital electronics which means i enjoy working with Low Level Programming/ Systems Programming, High Performance Computing or even highly efficient AI models. \n I daily drive an Arch btw! and currently trying to setup a nix machine and try some experiments with it.',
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
			technologies: ['C', 'C++', 'Python', 'Rust', 'Go', 'SQL']
		},
		{
			area: 'Embedded & RTOS',
			technologies: [
				'ESP32',
				'NVIDIA Jetson Nano',
				'Arduino',
			]
		},
		{
			area: 'Debugging & Profiling',
			technologies: [
				'GDB',
				'LLDB',
				'LLVM/Clang',
				'Nsight Systems'
			]
		},
		{
			area: 'Systems & Build Tools',
			technologies: ['Linux', 'Docker', 'Kubernetes', 'Git', 'Make', 'CMake']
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
			technologies: ['Verilog, System Verilog, KLayout, Verilator, KiCAD']
		},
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
		'Developer tooling'
	]
};
