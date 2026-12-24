import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet'
async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  // app.use(helmet())
  const config = new DocumentBuilder().setTitle("Task Management API").build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup("api-docs",app,document)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted:true
  }))
  app.useGlobalInterceptors(app.get(ResponseInterceptor))
  app.useGlobalFilters(app.get(HttpExceptionFilter))
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

