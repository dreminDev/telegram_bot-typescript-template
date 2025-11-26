import { logger } from "../../pkg/logger";
import { database } from "./database";
import { telegram } from "./telegram";
import { userController, userRepo } from "./user";

export class DI {
    protected injections: Map<String, unknown> = new Map();

    protected logger = logger;

    Telegram = telegram;
    Database = database;

    UserController = userController;
    UserRepo = userRepo;
    
    constructor() {
        this.injections = new Map();
    }

    protected get<T = unknown>(key: string) {
        return this.injections.get(key) as T;
    }

    protected has(key: string): boolean {
        return this.injections.has(key);
    }

    protected set<T = unknown>(key: string, value: T): T {
        this.injections.set(key, value);

        return value;
    }
}
