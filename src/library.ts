import { getCollection, type CollectionEntry } from 'astro:content'

export type Entry = CollectionEntry<'posts'> | CollectionEntry<'projects'>
export const labels = { posts: '文章', projects: '项目' }
export const link = (entry: Entry) => entry.data.pending
  ? `/${entry.collection}/#${entry.id}`
  : `/${entry.collection}/${entry.id}/`
export const isoDate = (date: Date) => date.toISOString().slice(0, 10)
export const displayDate = (date: Date) => isoDate(date).replaceAll('-', '.')

export async function published() {
  const [posts, projects] = await Promise.all([getCollection('posts'), getCollection('projects')])
  return [...posts, ...projects]
    .filter(entry => !entry.data.draft || import.meta.env.DEV)
    .sort((a, b) => Number(a.data.draft) - Number(b.data.draft)
      || b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id))
}
