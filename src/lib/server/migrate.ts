import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import { db } from "./db.js";

export function runMigrations() {
	migrate(db, { migrationsFolder: "./drizzle" });
}
