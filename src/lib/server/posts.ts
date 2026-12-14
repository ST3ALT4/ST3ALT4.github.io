import type { BlogPostMeta, BlogCategory } from '$lib/types';

export function getAllPosts(): BlogPostMeta[] {
	const paths = import.meta.glob<{ metadata?: Partial<BlogPostMeta> }>('/src/blogs/*.md', {
		eager: true
	});

	const posts: BlogPostMeta[] = Object.entries(paths).map(([path, file]) => {
		const slug = path.split('/').pop()?.replace('.md', '') ?? '';
		const meta = file.metadata;
		return {
			slug,
			title: meta?.title ?? slug,
			date: meta?.date ?? '',
			description: meta?.description ?? '',
			tags: meta?.tags ?? [],
			author: meta?.author ?? 'Ani',
			category: (meta?.category as BlogCategory) ?? 'tech-blog',
			readingTime: meta?.readingTime
		};
	});

	posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	return posts;
}
