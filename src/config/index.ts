import dotenv from "dotenv";
import { z } from "zod";

export const IS_DEV =
    process.env.NODE_ENV !== "production" && Boolean(process.env.NODE_ENV);

const configValidator = z.object({
    ENV: z.enum(["production", "development", "test"]).default("production"),
    
    TELEGRAM_BOT_TOKEN: z.string(),
    POSTGRES_USER: z.string(),
    POSTGRES_PASSWORD: z.string(),
    POSTGRES_DB: z.string(),
    POSTGRES_HOST: z.string(),
    POSTGRES_PORT: z.string(),
});

const envConfig = dotenv.config({
    debug: IS_DEV,
});

if (envConfig.error || !envConfig.parsed) {
    console.error(
        "some error ocured while parsing .env, please recheck and try again",
        envConfig.error
    );

    process.exit(1);
}

const parsed = configValidator.safeParse(envConfig.parsed);
if (!parsed.success) {
    const errMessage: { [key: string]: string } = {};

    parsed.error.issues.forEach((issue) => {
        const pathKey = issue.path[0];
        if (pathKey && typeof pathKey === "string") {
            errMessage[pathKey] = issue.message;
        }
    });

    console.error("validation error ocured for config file", {
        is_valid_config: parsed.success,
        err: errMessage,
    });

    process.exit(1);
}

export const config = {
    ...parsed.data,
};
