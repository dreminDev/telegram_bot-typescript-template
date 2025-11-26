import type { UserRepo } from ".";
import type { User } from "@prisma/client";
import type { SelectFields } from "../../types/selectFieIds";

type Projection = {
    [key: string]: number;
};

export async function fetchByUserId<T extends keyof User>(
    this: UserRepo,
    userId: number,
    ...fields: T[]
): Promise<SelectFields<User, T> | null> {
    const projection: Projection = {};

    fields.forEach((field) => {
        projection[field as string] = 1;
    });

    const user = await this.database.user.findFirst({
        where: {
            telegramId: userId,
        },
        select: projection,
    });

    return user as SelectFields<User, T> | null;
}
