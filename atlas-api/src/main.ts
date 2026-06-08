import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS: in dev the Angular server runs on :4200/:4300; in prod set
  // CORS_ORIGINS to your Firebase Hosting origin(s), comma-separated.
  // Unset → reflect any origin (handy for local dev / quick demos).
  const origins = process.env.CORS_ORIGINS?.split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  app.enableCors({ origin: origins && origins.length ? origins : true });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Atlas API listening on http://localhost:${port}`);
}
bootstrap();
