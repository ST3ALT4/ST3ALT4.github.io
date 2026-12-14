export type ProjectDomain = 'systems' | 'gpu-ai' | 'embedded';

export type Project = {
	slug: string;
	name: string;
	shortName: string;
	domain: ProjectDomain;
	tagline: string;
	description: string;
	stack: string[];
	metrics?: string[];
	pipeline?: string;
	blogSlug?: string;
	href?: string;
	highlights: string[];
	featured?: boolean;
};

export type BlogCategory = 'tech-blog' | 'life-skills' | 'random-stuff';

export interface CategoryInfo {
	slug: BlogCategory;
	title: string;
	description: string;
}

export const BLOG_CATEGORIES: CategoryInfo[] = [
	{
		slug: 'tech-blog',
		title: 'Tech blog',
		description: 'Low-level systems, compilers, GPU internals, and hardware'
	},
	{
		slug: 'life-skills',
		title: 'Life skills',
		description: 'Productivity, learning habits, engineering mindset, and workflow'
	},
	{
		slug: 'random-stuff',
		title: 'Random stuff',
		description: 'Curiosities, experiments, and interesting finds'
	}
];

export interface BlogPostMeta {
	slug: string;
	title: string;
	date: string;
	description: string;
	tags: string[];
	author?: string;
	category?: BlogCategory;
	readingTime?: string;
}
