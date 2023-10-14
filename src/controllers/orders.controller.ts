import { Body, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiController } from 'src/decorators/api.decorator';

import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { OrderDto, OrderItemDto } from 'src/entities/orders.entity';
import { UserRole } from 'src/entities/user.entity';
import { OrdersService } from 'src/services/orders.service';
import { successResponse } from 'src/utils/responses';

@ApiController('orders')
export class OrdersController {
  constructor(
    private ordersService: OrdersService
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
	async addProduct(@Param('orderId') orderId, @Body() body: OrderItemDto) {
		const result = await this.ordersService.addOrderItem(orderId, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/order-item/:orderId/:orderItemId")
	async removeProduct(@Param('orderId') orderId, @Param('orderItemId') orderItemId) {
		const result = await this.ordersService.removeOrderItem(orderId, orderItemId);
		return successResponse(result);
	}
}