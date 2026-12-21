import { mysqlTable, text, int, timestamp, varchar } from 'drizzle-orm/mysql-core'
import { roles } from './permissions'
import { systemFields } from './utils'
import { relations } from 'drizzle-orm'

export const users = mysqlTable('users', {
  ...systemFields,

  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).unique(),
  password: text('password').notNull(),
  avatar: varchar('avatar', { length: 512 }),
  roleId: int('role_id').references(() => roles.id),
  resetToken: varchar('reset_token', { length: 255 }),
  resetExpires: timestamp('reset_expires', { mode: 'date' }),
  facebookId: varchar('facebook_id', { length: 255 }).unique(),
  googleId: varchar('google_id', { length: 255 }).unique(),
  lineId: varchar('line_id', { length: 255 }).unique(),
})

export const usersRelations = relations(users, ({ one }) => ({
  assignedRole: one(roles, {
    fields: [users.roleId],
    references: [roles.id],
  }),
  creator: one(users, {
    fields: [users.createdBy],
    references: [users.id],
    relationName: 'creator',
  }),
  updater: one(users, {
    fields: [users.updatedBy],
    references: [users.id],
    relationName: 'updater',
  }),
}))

export type User = typeof users.$inferSelect
