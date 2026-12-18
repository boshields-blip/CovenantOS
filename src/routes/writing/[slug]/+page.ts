import { error } from '@sveltejs/kit';
import { getPost, getPosts } from '$lib/writing';

export const prerender = true;

export function entries() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
  const post = getPost(params.slug);
  if (!post) throw error(404, 'Not found');
  return { post };
}
