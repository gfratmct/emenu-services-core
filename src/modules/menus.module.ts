import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenusController } from 'src/controllers/menus.controller';

import { Menu, MenuSection } from 'src/entities/menu.entity';
import { Product } from 'src/entities/product.entity';
import { MenusService } from 'src/services/menus.service';
import { ProductsService } from 'src/services/products.service';
import { SectionsService } from 'src/services/sections.service';

@Module({
  imports: [
		TypeOrmModule.forFeature([Menu, MenuSection, Product]),
	],
  providers: [MenusService, SectionsService, ProductsService],
  controllers: [MenusController],
  exports: [MenusService]
})
export class MenusModule {}