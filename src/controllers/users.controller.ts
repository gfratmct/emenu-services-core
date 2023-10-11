import { Body, Delete, Get, Param, Patch, Post, Put, Req } from '@nestjs/common';

import { ApiController } from 'src/decorators/api.decorator';
import { UsersService } from 'src/services/users.service';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { CreateUserDto, UpdateUserDto, UserRole } from 'src/entities/user.entity';
import { successResponse } from 'src/utils/responses';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiController('users')
export class UsersController {
  constructor(
    private usersService: UsersService
  ) {}

  @Authenticated()
	@ApiBearerAuth()
  @Get('/me')
  async me(@Req() req) {
    return successResponse(req.user);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Post('/create')
  async create(@Body() body: CreateUserDto, @Req() req) {
    const result = await this.usersService.create(req.user.organization, body);
    delete result.password;
    
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Get('/list')
  async list(@Req() req) {
    const result = await this.usersService.list(req.user.organization);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Get('/single/:id')
  async single(@Req() req, @Param('id') id) {
    const result = await this.usersService.single(req.user.organization, id);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Patch('/single/:id')
  async update(@Req() req, @Param('id') id, @Body() body: UpdateUserDto) {
    const result = await this.usersService.update(req.user.organization, id, body);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Delete('/single/:id')
  async delete(@Req() req, @Param('id') id) {
    const result = await this.usersService.delete(req.user.organization, id);
    return successResponse(result);
  }
}