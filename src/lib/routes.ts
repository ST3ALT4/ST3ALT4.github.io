export const ROUTES = {
	home: '/',
	about: '/about',
	projects: '/projects',
	blog: '/blog',
	blogPost: (slug: string) => `/blog/${slug}`
} as const;
