import { Body, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';

import { ApiController } from 'src/decorators/api.decorator';
import { Authenticated, Roles } from 'src/decorators/auth.decorator';
import { successResponse } from 'src/utils/responses';
import { OrganizationsService } from 'src/services/organizations.service';
import { CreateOrganizationDto, UpdateOrganizationDto } from 'src/entities/organization.entity';
import { UserRole } from 'src/entities/user.entity';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiController('organizations')
export class OrganizationsController {
  constructor(
    private organizationsService: OrganizationsService
  ) {}

  @Authenticated()
	@ApiBearerAuth()
  @Get('/me')
  async me(@Req() req) {
    return successResponse(req.user.organization);
  }

  @Post('/create')
  async create(@Body() body: CreateOrganizationDto) {
		const result = await this.organizationsService.create(body, body.user);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Get('/')
  async single(@Req() req) {
    const result = await this.organizationsService.single(req.user.organization.id);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Patch('/')
  async update(@Req() req, @Body() body: UpdateOrganizationDto) {
    const result = await this.organizationsService.update(req.user.organization.id, body);
    return successResponse(result);
  }

  @Authenticated()
	@ApiBearerAuth()
  @Roles(UserRole.ADMIN)
  @Delete('/')
  async delete(@Req() req) {
    const result = await this.organizationsService.delete(req.user.organization.id);
    return successResponse(result);
  }
}