import { Body, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiController } from 'src/decorators/api.decorator';

import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { OrderDto, OrderItemDto } from 'src/entities/order.entity';
import { UserRole } from 'src/entities/user.entity';
import { OrderItemsService } from 'src/services/order-items.service';
import { OrdersService } from 'src/services/orders.service';
import { successResponse } from 'src/utils/responses';

@ApiController('orders')
export class OrdersController {
  constructor(
    private ordersService: OrdersService,
		private orderItemsService: OrderItemsService
  ) {}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/")
	async list() {
		const result = await this.ordersService.list();
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/:id")
	async single(@Param('id') id) {
		console.log(id)
		const result = await this.ordersService.single(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/")
	async create(@Body() body: OrderDto) {
		const result = await this.ordersService.create(body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Patch("/:id")
	async update(@Param('id') id, @Body() body: OrderDto) {
		const result = await this.ordersService.update(id, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/:id")
	async delete(@Param('id') id) {
		const result = await this.ordersService.delete(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/order-item/:orderId")
	async createItem(@Param('orderId') orderId, @Body() body: OrderItemDto) {
		const result = await this.ordersService.addOrderItem(orderId, body)
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/order-item/:orderId/:itemId")
	async removeItem(@Param('orderId') orderId, @Param('itemId') itemId) {
		const result = await this.ordersService.removeOrderItem(orderId, itemId)
		return successResponse(result);
	}
}