import { integer, pgTable, varchar, text, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "./users";
import { memo } from "react";
export const guildsTable = pgTable("guilds", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  description: text(),
  createdAt: timestamp().notNull(),
  members: integer().notNull().default(0),
  ownerId: integer().notNull().references(() => usersTable.id),
  memberIds: integer().array().notNull().default([]),
  
});