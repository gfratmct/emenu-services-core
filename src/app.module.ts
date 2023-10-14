import { Module } from '@nestjs/common';

import { getDatabaseConfig } from './config/database';
import { AuthModule } from './modules/auth.module';
import { MenusModule } from './modules/menus.module';
import { OrganizationsModule } from './modules/organizations.module';
import { ProductsModule } from './modules/products.module';
import { SectionsModule } from './modules/sections.module';
import { UsersModule } from './modules/users.module';
import { OrdersModule } from './modules/orders.module';

@Module({
  imports: [
		getDatabaseConfig(),
		AuthModule,
		OrganizationsModule,
		UsersModule,
		ProductsModule,
		MenusModule,
		SectionsModule,
		OrdersModule
	],
  controllers: [],
  providers: [],
})
export class AppModule {}
