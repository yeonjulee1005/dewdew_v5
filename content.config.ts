import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { defineSitemapSchema } from '@nuxtjs/sitemap/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        path: z.string(),
        title: z.string(),
        description: z.string(),
        tags: z.array(z.string()),
        image: z.string(),
        date: z.date(),
        updated: z.date(),
        author: z.string(),
        category: z.string(),
        isDraft: z.boolean().optional().default(false),
        // 블로그 글을 /sitemap.xml에 포함 (초안 제외, lastmod = updated ?? date)
        sitemap: defineSitemapSchema({
          z,
          name: 'blog',
          filter: entry => !entry.isDraft,
          onUrl(url, entry) {
            const lastmod = entry.updated ?? entry.date
            if (lastmod) url.lastmod = lastmod
          },
        }),
        content: z.string(),
        seo: z.intersection(
          z.object({
            title: z.string().optional(),
            description: z.string().optional(),
            meta: z.array(z.record(z.string(), z.any())).optional(),
            link: z.array(z.record(z.string(), z.any())).optional(),
          }),
          z.record(z.string(), z.any()),
        ).optional().default({}),
        body: z.object({
          type: z.string(),
          children: z.any(),
          toc: z.any(),
        }),
        navigation: z.union([
          z.boolean(),
          z.object({
            title: z.string(),
            description: z.string(),
            icon: z.string(),
          }),
        ]).default(true),
      }),
    }),
  },
})
