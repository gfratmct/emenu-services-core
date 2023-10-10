import { Body, Delete, Get, Param, Patch, Post, Put, Req } from '@nestjs/common';

import { ApiController } from 'src/decorators/api.decorator';
import { UsersService } from 'src/services/users.service';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { CreateUserDto, UpdateUserDto, UserRole } from 'src/entities/user.entity';
import { successResponse } from 'src/utils/responses';

@ApiController('users')
export class UsersController {
  constructor(
    private usersService: UsersService
  ) {}

  @Authenticated()
  @Get('/me')
  async me(@Req() req) {
    return successResponse(req.user);
  }

  @Post('/create')
  async create(@Body() body: CreateUserDto) {
    const result = await this.usersService.create(body);
    delete result.password;
    
    return successResponse(result);
  }

  @Authenticated()
  @Roles(UserRole.ADMIN)
  @Get('/list')
  async list() {
    const result = await this.usersService.list();
    return successResponse(result);
  }

  @Authenticated()
  @Roles(UserRole.ADMIN)
  @Get('/single/:id')
  async single(@Req() req, @Param('id') id) {
    const result = await this.usersService.single(id);
    return successResponse(result);
  }

  @Authenticated()
  @Roles(UserRole.ADMIN)
  @Patch('/single/:id')
  async update(@Req() req, @Param('id') id, @Body() body: UpdateUserDto) {
    const result = await this.usersService.update(id, body);
    return successResponse(result);
  }

  @Authenticated()
  @Roles(UserRole.ADMIN)
  @Delete('/single/:id')
  async delete(@Req() req, @Param('id') id) {
    const result = await this.usersService.delete(id);
    return successResponse(result);
  }

  // @Authenticated()
  // @Post('/assistence/request')
  // async assistenceRequest(@Req() req, @Body() body: SendAssistenceRequest) {
  //   const result = await this.usersService.assistenceRequest(req.user, body);
  //   return successResponse(result);
  // }

  // @Authenticated()
  // @Post('/assistence/help')
  // async assistenceHelp(@Req() req, @Body() body: SendAssistenceHelpDesk) {
  //   const result = await this.usersService.assistenceHelpDesk(req.user, body);
  //   return successResponse(result);
  // }

  // @Authenticated()
  // @Post('/assistence/renewal')
  // async assistenceRenewal(@Req() req, @Body() body: SendAssistenceRenewal) {
  //   const result = await this.usersService.assistenceRenewal(req.user, body);
  //   return successResponse(result);
  // }
}