import { drizzle } from "drizzle-orm/bun-sqlite";
import { Database } from "bun:sqlite";
import { sql } from "drizzle-orm";
import { DATABASE_PATH, NODE_ENV } from "$env/static/private";

const dbPath = NODE_ENV === "development" ? "sqlite.db" : DATABASE_PATH;
const sqlite = new Database(dbPath);
export const db = drizzle(sqlite);

// suositellut sqlite asetukset Litestreamin kanssa
db.run(sql`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA wal_autocheckpoint = 0;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;
`);
