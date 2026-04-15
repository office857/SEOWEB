// hooks/usePosts.js
// Loads all JSON posts using Vite's import.meta.glob — zero runtime overhead

const postModules = import.meta.glob('../content/posts/*.json', { eager: true })

export function getAllPosts() {
  return Object.values(postModules)
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function getPostBySlug(slug) {
  return Object.values(postModules).find(p => p.slug === slug) || null
}

export function getFeaturedPosts(count = 3) {
  return getAllPosts().filter(p => p.featured).slice(0, count)
}

export function getPostsByCategory(category) {
  return getAllPosts().filter(p => p.category === category)
}

export function getAllCategories() {
  const cats = getAllPosts().map(p => p.category).filter(Boolean)
  return [...new Set(cats)]
}

export function getAllTags() {
  const tags = getAllPosts().flatMap(p => p.tags || [])
  return [...new Set(tags)]
}
