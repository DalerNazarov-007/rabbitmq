import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors();
  
  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Books Microservices API Gateway')
    .setDescription('API Gateway for Books, Orders, and Users microservices')
    .setVersion('1.0')
    .addTag('books', 'Books management endpoints')
    .addTag('orders', 'Orders management endpoints')
    .addTag('users', 'Users management endpoints')
    .addTag('auth', 'Authentication endpoints')
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('API Gateway is running on: http://localhost:3000');
  console.log('Swagger documentation: http://localhost:3000/api');
}
bootstrap(); 