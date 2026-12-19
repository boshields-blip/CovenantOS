const files = import.meta.glob(['/content/writing/*.md', '!/content/writing/_*.md'], { eager: true });

export function getPosts() {
  return Object.entries(files)
    .map(([path, mod]) => ({
      slug: path.split('/').pop().replace(/\.md$/, ''),
      component: mod.default,
      ...(mod.metadata || {})
    }))
    .filter((p) => import.meta.env.DEV || !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });
}
