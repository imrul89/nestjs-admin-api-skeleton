import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AuthModule } from '@modules/auth/auth.module';
import { PermissionsModule } from '@modules/permissions/permissions.module';
import { RolesModule } from '@modules/roles/roles.module';
import { UsersModule } from '@modules/users/users.module';
import { IsUniqueConstraint } from '@shared/validators/is-unique-constraint';
import appConfig from '@/config/app.config';
import databaseConfig from '@/config/database.config';
import jwtConfig from '@/config/jwt.config';

@Module({
	imports: [
		ConfigModule.forRoot({
			envFilePath: '.env',
			isGlobal: true,
			load: [appConfig, databaseConfig, jwtConfig],
		}),
		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (config: ConfigService): TypeOrmModuleOptions => {
				const dbConfig = config.get<TypeOrmModuleOptions>('database');
				return {
					...dbConfig,
					autoLoadEntities: true,
				};
			},
		}),
		JwtModule.registerAsync({
			global: true,
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => {
				const jwtConfig = configService.get<{secret: string}>('jwt');
				return {
					secret: jwtConfig?.secret,
					signOptions: { expiresIn: '1h' },
				};
			},
		}),
		AuthModule,
		UsersModule,
		RolesModule,
		PermissionsModule,
	],
	providers: [
		IsUniqueConstraint
	],
})
export class AppModule {}
