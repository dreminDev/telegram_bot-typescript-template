import type { TelegramUserController } from ".";
import type { MessageContext } from "../../../utils/telegram";

export async function start(this: TelegramUserController, ctx: MessageContext) {
    if (!ctx.from?.id) {
        return;
    }

    // template use database query
    const user = await this.userRepo.fetchByUserId<"telegramId">(ctx.from?.id);

    await ctx.reply("Hello, world!");
}
