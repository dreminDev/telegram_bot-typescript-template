import type { DI } from ".";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { config } from "../config";

export function database(this: DI) {
    if (this.has("database.prisma")) {
        return this.get<PrismaClient>("database.prisma");
    }

    const pool = new Pool({
        user: config.POSTGRES_USER,
        password: config.POSTGRES_PASSWORD,
        host: config.POSTGRES_HOST,
        port: parseInt(config.POSTGRES_PORT),
        database: config.POSTGRES_DB,
    });
    const adapter = new PrismaPg(pool);

    const database = new PrismaClient({
        adapter,
        // log: ["query", "info", "warn", "error"],
    });

    this.logger.info("Database Postgres initialized");

    return this.set("database.prisma", database);
}
