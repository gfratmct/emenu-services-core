import { Body, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiController } from 'src/decorators/api.decorator';

import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { MenuSectionDto } from 'src/entities/menu.entity';
import { ProductDto } from 'src/entities/product.entity';
import { UserRole } from 'src/entities/user.entity';
import { SectionsService } from 'src/services/sections.service';
import { successResponse } from 'src/utils/responses';

@ApiController('sections')
export class SectionsController {
  constructor(
    private sectionsService: SectionsService
  ) {}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/")
	async list() {
		const result = await this.sectionsService.list();
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/:id")
	async single(@Param('id') id) {
		console.log(id)
		const result = await this.sectionsService.single(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/")
	async create(@Body() body: MenuSectionDto) {
		const result = await this.sectionsService.create(body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Patch("/:id")
	async update(@Param('id') id, @Body() body: MenuSectionDto) {
		const result = await this.sectionsService.update(id, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/:id")
	async delete(@Param('id') id) {
		const result = await this.sectionsService.delete(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/product/:menuSectionId")
	async addProduct(@Param('menuSectionId') menuSectionId, @Body() body: ProductDto) {
		const result = await this.sectionsService.addProduct(menuSectionId, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/product/:menuSectionId/:productId")
	async removeProduct(@Param('menuSectionId') menuSectionId, @Param('productId') productId) {
		const result = await this.sectionsService.removeProduct(menuSectionId, productId);
		return successResponse(result);
	}
}