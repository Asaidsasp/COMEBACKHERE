import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  resolve: {
    alias: {
      // Redis is not available in the legacy TypeScript workspace; tests inject
      // an in-memory client through this stub.
      '../db/redis': fileURLToPath(new URL('./test/stubs/redis.ts', import.meta.url)),
      '@nestjs/common': fileURLToPath(new URL('./test/stubs/nestjs-common.ts', import.meta.url)),
      '@nestjs/typeorm': fileURLToPath(new URL('./test/stubs/nestjs-typeorm.ts', import.meta.url)),
      'typeorm': fileURLToPath(new URL('./test/stubs/typeorm.ts', import.meta.url)),
      './entities/notification.entity': fileURLToPath(new URL('./test/stubs/notification.entity.ts', import.meta.url)),
      './entities/dead-letter-notification.entity': fileURLToPath(new URL('./test/stubs/dead-letter-notification.entity.ts', import.meta.url)),
      './webhook.service': fileURLToPath(new URL('./test/stubs/webhook.service.ts', import.meta.url)),
      'argon2': fileURLToPath(new URL('./test/stubs/argon2.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
});
