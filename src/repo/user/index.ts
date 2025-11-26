import type { PrismaClient } from "@prisma/client";
import { fetchByUserId } from "./fetchByUserId";

export class UserRepo {
    protected database: PrismaClient;

    fetchByUserId = fetchByUserId;

    constructor(database: PrismaClient) {
        this.database = database;
    }
}
