import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import profile from '../../content/site.json'
import { published, link } from '../library'

export async function GET({ site }: APIContext) {
  return rss({
    title: profile.name,
    description: profile.introduction,
    site: site!,
    items: (await published()).filter(entry => !entry.data.pending).map(entry => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.description,
      link: link(entry),
      categories: entry.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  })
}
