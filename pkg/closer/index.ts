const callbacks: Array<() => Promise<unknown>> = [];

export const onExit = (callback: () => Promise<unknown>): void => {
    callbacks.push(callback);
};

export const listenExit = () => {
    const exit = async () => {
        for await (const callback of callbacks) {
            await callback();
        }

        process.exit(0);
    };

    process.once("SIGINT", exit);
    process.once("SIGTERM", exit);
    process.once("SIGUSR2", exit);
};
