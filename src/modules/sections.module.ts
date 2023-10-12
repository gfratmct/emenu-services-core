import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SectionsController } from 'src/controllers/sections.controller';
import { MenuSection } from 'src/entities/menu.entity';
import { Product } from 'src/entities/product.entity';
import { ProductsService } from 'src/services/products.service';
import { SectionsService } from 'src/services/sections.service';


@Module({
  imports: [
		TypeOrmModule.forFeature([Product, MenuSection]),
	],
  providers: [SectionsService, ProductsService],
  controllers: [SectionsController],
  exports: [SectionsService]
})
export class SectionsModule {}