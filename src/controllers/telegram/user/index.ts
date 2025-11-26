import type { Telegram } from "../../../utils/telegram";
import type { PrismaClient } from "@prisma/client";

import type { UserRepo } from "../../../repo/user";

import { start } from "./start";
export class TelegramUserController {
    protected telegram: Telegram;
    protected database: PrismaClient;
    protected userRepo: UserRepo;

    constructor(
        telegram: Telegram,
        database: PrismaClient,
        userRepo: UserRepo
    ) {
        this.telegram = telegram;
        this.database = database;
        this.userRepo = userRepo;
    }

    start = start;

    async Setup(): Promise<void> {
        const bot = this.telegram.GetBot();

        // bot.on("message", (ctx) => {
        //     console.log(ctx.message);
        //     ctx.reply("Hello, world!");
        // });

        bot.command("start", (ctx) => this.start(ctx));
    }
}
