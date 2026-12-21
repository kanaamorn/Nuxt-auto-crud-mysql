import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from 'drizzle-orm/mysql-core'
import { systemFields } from './utils'
import { categories } from './common'

export const posts = mysqlTable('posts', {
  ...systemFields,
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  content: text('content'),
  excerpt: text('excerpt'),
  coverImage: varchar('cover_image', { length: 512 }),
  categoryId: int('category_id').references(() => categories.id),
  isPublished: boolean('is_published').default(false),
  status: mysqlEnum('status', ['draft', 'active', 'archived']).default('draft'),
  publishedAt: timestamp('published_at', { mode: 'date' }),
})
