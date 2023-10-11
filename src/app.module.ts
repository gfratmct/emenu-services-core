import { Module } from '@nestjs/common';

import { getDatabaseConfig } from './config/database';
import { AuthModule } from './modules/auth.module';
import { UsersModule } from './modules/users.module';
import { OrganizationsModule } from './modules/organizations.module';

@Module({
  imports: [
		getDatabaseConfig(),
		AuthModule,
		OrganizationsModule,
		UsersModule,
	],
  controllers: [],
  providers: [],
})
export class AppModule {}
