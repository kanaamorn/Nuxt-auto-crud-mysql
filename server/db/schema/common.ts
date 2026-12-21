import { boolean, index, int, mysqlEnum, mysqlTable, text, varchar } from 'drizzle-orm/mysql-core'
import { relations } from 'drizzle-orm'
import { systemFields, baseFields } from './utils'
import { users } from './users'

export const categories = mysqlTable('categories', {
  ...systemFields,

  ...baseFields,
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  type: mysqlEnum('type', ['post', 'product', 'service']).notNull().default('post'),
})

export const comments = mysqlTable('comments', {
  ...systemFields,
  content: text('content').notNull(),

  // Polymorphic Fields (Generic for any resource: 'post', 'product', 'service', etc.)
  resourceType: varchar('resource_type', { length: 100 }).notNull(),
  resourceId: int('resource_id').notNull(),

  authorId: int('author_id').references(() => users.id),
  authorName: varchar('author_name', { length: 255 }), // For guest comments
  authorEmail: varchar('author_email', { length: 255 }), // For guest comments

  rating: int('rating'), // Optional: 1-5 stars. If present, this acts as a "Review"
  isApproved: boolean('is_approved').default(false),
}, t => ([
  index('resource_idx').on(t.resourceType, t.resourceId)
]))

export const commentsRelations = relations(comments, ({ one }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
    relationName: 'comment_author',
  }),
}))
