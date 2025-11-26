import { Telegram } from "../utils/telegram";
import type { DI } from ".";
import { config } from "../config";

export function telegram(this: DI): Telegram {
    if (this.has("telegram.bot")) {
        return this.get<Telegram>("telegram.bot");
    }

    const bot = new Telegram(config.TELEGRAM_BOT_TOKEN);

    this.logger.info("Telegram bot initialized");

    return this.set("telegram.bot", bot);
}
