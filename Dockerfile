FROM oven/bun:1 AS base
WORKDIR /app

# Установка зависимостей
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Копирование исходного кода
COPY . .

# Генерация Prisma Client (DATABASE_URL нужен только для загрузки конфига, не для генерации)
RUN DATABASE_URL="postgresql://user:password@localhost:5432/db" bunx prisma generate

# Запуск приложения
CMD ["bun", "run", "index.ts"]

