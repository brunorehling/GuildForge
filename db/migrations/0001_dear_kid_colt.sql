ALTER TABLE "guilds" ALTER COLUMN "name" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "guilds" ALTER COLUMN "description" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "guilds" ALTER COLUMN "createdAt" SET DATA TYPE timestamp;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "name" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "email" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "image" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "createdAt" SET DATA TYPE timestamp;