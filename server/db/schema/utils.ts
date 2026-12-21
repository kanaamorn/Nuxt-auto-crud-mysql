import { int, mysqlEnum, text, timestamp, varchar } from 'drizzle-orm/mysql-core'

// 1. System Fields (Safe for almost every table)

export const systemFields = {
  id: int('id').autoincrement().primaryKey(),
  status: mysqlEnum('status', ['active', 'inactive']).default('active'),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { mode: 'date' }), // Soft delete
  createdBy: int('created_by'), // Track who created this
  updatedBy: int('updated_by'), // Track who last updated this
}

// 3. Base Fields (Common descriptive fields for entities)
export const baseFields = {
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
}
