import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { useContainer } from 'class-validator';
import { AppModule } from './app.module';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.setGlobalPrefix('api/v1');
	//app.useGlobalFilters(new HttpExceptionFilter());
	app.enableCors({
		origin: true,
		methods: 'GET,PUT,PATCH,POST,DELETE,OPTIONS',
	});

	app.useGlobalPipes(
		new ValidationPipe({
			transform: true,
		}),
	);

	useContainer(app.select(AppModule), { fallbackOnErrors: true });
	await app.listen(process.env.PORT ?? 1000);
}
bootstrap();
