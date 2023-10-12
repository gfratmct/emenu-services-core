import { ApiController } from 'src/decorators/api.decorator';
import { Body, Delete, Get, Param, Patch, Post } from '@nestjs/common';

import { successResponse } from 'src/utils/responses';
import { ProductsService } from 'src/services/products.service';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { UserRole } from 'src/entities/user.entity';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ProductDto } from 'src/entities/product.entity';

@ApiController('products')
export class ProductsController {
  constructor(
    private productService: ProductsService
  ) {}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/")
	async list() {
		const result = await this.productService.list();
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/:id")
	async single(@Param() id) {
		const result = await this.productService.single(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/")
	async create(@Body() body: ProductDto) {
		console.log(body)
		const result = await this.productService.create(body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Patch("/:id")
	async update(@Param() id, @Body() body: ProductDto) {
		const result = await this.productService.update(id, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/:id")
	async delete(@Param() id) {
		const result = await this.productService.delete(id);
		return successResponse(result);
	}
}