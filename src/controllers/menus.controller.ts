import { Body, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiController } from 'src/decorators/api.decorator';

import { ApiBearerAuth } from '@nestjs/swagger';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { MenuDto, MenuSectionDto } from 'src/entities/menu.entity';
import { UserRole } from 'src/entities/user.entity';
import { MenusService } from 'src/services/menus.service';
import { successResponse } from 'src/utils/responses';

@ApiController('menus')
export class MenusController {
  constructor(
    private menuService: MenusService
  ) {}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/")
	async list() {
		const result = await this.menuService.list();
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Get("/:id")
	async single(@Param('id') id) {
		const result = await this.menuService.single(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/")
	async create(@Body() body: MenuDto) {
		const result = await this.menuService.create(body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Patch("/:id")
	async update(@Param('id') id, @Body() body: MenuDto) {
		const result = await this.menuService.update(id, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/:id")
	async delete(@Param('id') id) {
		const result = await this.menuService.delete(id);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Post("/:id/sections")
	async addSection(@Param('id') id, @Body() body: MenuSectionDto) {
		const result = await this.menuService.addSection(id, body);
		return successResponse(result);
	}

	@Authenticated()
	@Roles(UserRole.ADMIN)
	@ApiBearerAuth()
	@Delete("/:id/sections/:sectionId")
	async removeProduct(@Param('id') id, @Param('sectionId') menuSectionId) {
		const result = await this.menuService.removeSection(id, menuSectionId);
		return successResponse(result);
	}
}