import { timestamp, integer, pgTable, varchar, text } from "drizzle-orm/pg-core";
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  email: text().notNull().unique(),
  image: text(),
  xp: integer().notNull().default(0),
  level: integer().notNull().default(1),
  createdAt: timestamp().notNull(),
});