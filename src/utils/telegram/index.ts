import type { FileFlavor } from "@grammyjs/files";
import { Bot, Context, session, type SessionFlavor } from "grammy";
import { run, sequentialize } from "@grammyjs/runner";
import { autoRetry } from "@grammyjs/auto-retry";
import { limit } from "@grammyjs/ratelimiter";
import { hydrateFiles } from "@grammyjs/files";

import { onExit } from "../../../pkg/closer";

interface SessionData {}

export type MessageContext = FileFlavor<Context & SessionFlavor<SessionData>>;

export class Telegram {
    protected bot: Bot<MessageContext>;

    constructor(token: string) {
        this.bot = new Bot<MessageContext>(token);
    }

    GetBot(): Bot<MessageContext> {
        return this.bot;
    }

    async Start(): Promise<void> {
        this.bot.catch((err) => {
            console.error(err);
        });

        const runner = run(this.bot, {
            runner: {},
        });

        onExit(async () => {
            console.log("shutdown bot");

            return runner.isRunning() && runner.stop();
        });

        return;
    }

    async SetupSystemMiddlewares(): Promise<void> {
        this.bot.api.config.use(
            autoRetry({
                maxDelaySeconds: 10,
                maxRetryAttempts: 3,
            })
        );
        this.bot.use(
            limit({
                limit: 5,
                timeFrame: 1000,
            })
        );

        this.bot.api.config.use(hydrateFiles(this.bot.token));

        this.bot.use(sequentialize(this.getSessionKey));
        this.bot.use(session({ getSessionKey: this.getSessionKey }));
    }

    private getSessionKey(ctx: Context) {
        return ctx.chat?.id.toString();
    }

    sequenter = (ctx: any) => {
        const chat = ctx.chat?.id.toString();
        const user = ctx.from?.id.toString();
        return [chat, user].filter((con) => con !== undefined);
    };
}
