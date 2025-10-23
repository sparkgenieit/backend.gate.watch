// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as express from 'express';
import * as path from 'path';
import * as cookieParser from 'cookie-parser';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Helmet (relaxed for dev so cross-origin assets & fetches work)
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(cookieParser());

  // Build allow list from env (comma separated) or defaults
  // Example env: CORS_ORIGIN=http://localhost:5173,http://localhost:5174
  const corsFromEnv = (process.env.CORS_ORIGIN ?? '')
    .split(',')
    .map(s => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const allowedOrigins =
    corsFromEnv.length > 0
      ? corsFromEnv
      : ['http://localhost:5173', 'http://localhost:5174'];

  // IMPORTANT: use an array, NOT a callback that throws.
  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  // Static for image previews
  const uploadDir = process.env.UPLOAD_DIR || 'uploads';
  app.use('/uploads', express.static(path.join(process.cwd(), uploadDir)));

  // Keep API under /api for frontend calls
  app.setGlobalPrefix('api');

  const port = parseInt(process.env.PORT ?? '3000', 10);
  await app.listen(port);
  console.log(`🚀 GateWatch backend http://localhost:${port}/api`);
}
bootstrap();
