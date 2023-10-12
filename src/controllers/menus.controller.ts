import { ApiController } from 'src/decorators/api.decorator';
import { Body, Delete, Get, Param, Patch, Post, Req, UnauthorizedException } from '@nestjs/common';

import { successResponse } from 'src/utils/responses';
import { MenusService } from 'src/services/menus.service';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { UserRole } from 'src/entities/user.entity';
import { ApiBearerAuth } from '@nestjs/swagger';
import { MenuDto } from 'src/entities/menu.entity';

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
		console.log(body)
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
}