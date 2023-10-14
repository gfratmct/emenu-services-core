import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from 'src/controllers/orders.controller';
import { OrderMain, OrderItem } from 'src/entities/orders.entity';
import { Product } from 'src/entities/product.entity';
import { OrderItemsService } from 'src/services/order-items.service';
import { OrdersService } from 'src/services/orders.service';


@Module({
  imports: [
		TypeOrmModule.forFeature([Product, OrderMain, OrderItem]),
	],
  providers: [OrdersService, OrderItemsService],
  controllers: [OrdersController],
  exports: [OrdersService]
})
export class OrdersModule {}