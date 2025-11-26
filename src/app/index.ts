import { listenExit } from "../../pkg/closer";
import { DI } from "../di";

export class App {
    protected di: DI = new DI();

    constructor() {}

    async Start(): Promise<void> {
        await Promise.all([this.Telegram()]);

        listenExit();
    }

    async Telegram(): Promise<void> {
        const telegram = this.di.Telegram();
        await telegram.SetupSystemMiddlewares();

        this.di.UserController();

        await telegram.Start();
    }
}
