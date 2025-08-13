import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable cookie parsing
  app.use(cookieParser());
  
  // Set trust proxy for proper IP detection
  app.getHttpAdapter().getInstance().set('trust proxy', 1);
  
  // Enable CORS for frontend with credentials
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Allow cookies
  });
  
  // Enable validation pipes
  app.useGlobalPipes(new ValidationPipe());
  
  // Set port
  const port = process.env.PORT || 3001;
  await app.listen(port);
  // logs removed
}
bootstrap();
