import { mysqlTable, varchar } from 'drizzle-orm/mysql-core'
import { systemFields } from './utils'
import { relations } from 'drizzle-orm'
import { users } from './users'

export const subscribers = mysqlTable('subscribers', {
  ...systemFields,
  email: varchar('email', { length: 255 }).notNull().unique(),
})

export const subscribersRelations = relations(subscribers, ({ one }) => ({
  creator: one(users, {
    fields: [subscribers.createdBy],
    references: [users.id],
    relationName: 'creator',
  }),
  updater: one(users, {
    fields: [subscribers.updatedBy],
    references: [users.id],
    relationName: 'updater',
  }),
}))
