import { Module } from '@nestjs/common';

import { getDatabaseConfig } from './config/database';
import { AuthModule } from './modules/auth.module';
import { UsersModule } from './modules/users.module';
import { OrganizationsModule } from './modules/organizations.module';
import { MenusModule } from './modules/menus.module';
import { ProductsModule } from './modules/products.module';
import { SectionsModule } from './modules/sections.module';

@Module({
  imports: [
		getDatabaseConfig(),
		AuthModule,
		OrganizationsModule,
		UsersModule,
		ProductsModule,
		MenusModule,
		SectionsModule
	],
  controllers: [],
  providers: [],
})
export class AppModule {}
