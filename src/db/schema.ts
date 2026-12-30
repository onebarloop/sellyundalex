import {
  integer,
  pgTable,
  varchar,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  color: varchar({ length: 256 })
    .notNull()
    .default('oklch(90.5% 0.182 98.111)'),
});

export const spendingTypeEnum = pgEnum('type', [
  'food',
  'household',
  'fun',
  'misc',
]);

export const spendings = pgTable('spendings', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  amount: integer().default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  spendingDate: timestamp('spending_date').defaultNow().notNull(),
  spenderId: integer('spender_id')
    .references(() => users.id)
    .notNull(),
  spendingType: spendingTypeEnum().default('food'),
});

export type Spending = typeof spendings.$inferSelect;
export type User = typeof users.$inferSelect;
export type SpendingTypes = typeof spendingTypeEnum.enumValues;
