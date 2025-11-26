import type { DI } from ".";
import { TelegramUserController } from "../controllers/telegram/user";
import { UserRepo } from "../repo/user";

export function userController(this: DI): TelegramUserController {
    if (this.has("user.controller")) {
        return this.get<TelegramUserController>("user.controller");
    }

    const userController = new TelegramUserController(
        this.Telegram(),
        this.Database(),
        this.UserRepo()
    );

    userController.Setup().catch((err) => {
        this.logger.error("Error initializing user controller", err);
        process.exit(1);
    });

    this.logger.info("User controller initialized");

    return this.set("user.controller", userController);
}

export function userRepo(this: DI): UserRepo {
    if (this.has("user.repo")) {
        return this.get<UserRepo>("user.repo");
    }

    const userRepo = new UserRepo(this.Database());

    this.logger.info("User repo initialized");

    return this.set("user.repo", userRepo);
}
