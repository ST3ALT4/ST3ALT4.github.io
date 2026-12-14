import type { LayoutServerLoad } from './$types';
import { getAllPosts } from '$lib/server/posts';

export const prerender = true;

export const load: LayoutServerLoad = async () => {
	return {
		posts: getAllPosts()
	};
};
