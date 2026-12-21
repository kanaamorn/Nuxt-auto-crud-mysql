import { mysqlEnum, mysqlTable, text, varchar } from 'drizzle-orm/mysql-core'
import { systemFields } from './utils'
import { users } from './users'
import { relations } from 'drizzle-orm'

export const testimonials = mysqlTable('testimonials', {
  ...systemFields,
  status: mysqlEnum('status', ['active', 'inactive']).default('inactive'),
  name: varchar('name', { length: 255 }).notNull(),
  role: varchar('role', { length: 255 }).notNull(),
  content: text('content').notNull(),
  avatar: varchar('avatar', { length: 512 }),
  company: varchar('company', { length: 255 }),
})

export const testimonialsRelations = relations(testimonials, ({ one }) => ({
  creator: one(users, {
    fields: [testimonials.createdBy],
    references: [users.id],
    relationName: 'creator',
  }),
  updater: one(users, {
    fields: [testimonials.updatedBy],
    references: [users.id],
    relationName: 'updater',
  }),
}))
