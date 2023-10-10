import { Module } from '@nestjs/common';

import { getDatabaseConfig } from './config/database';
import { AuthModule } from './modules/auth.module';
import { UsersModule } from './modules/users.module';

@Module({
  imports: [
		getDatabaseConfig(),
		AuthModule,
		UsersModule
	],
  controllers: [],
  providers: [],
})
export class AppModule {}
