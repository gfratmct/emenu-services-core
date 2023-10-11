import { ApiController } from 'src/decorators/api.decorator';
import { Body, Get, Param, Post, Req, UnauthorizedException } from '@nestjs/common';

import { successResponse } from 'src/utils/responses';
import { MenusService } from 'src/services/menus.service';

@ApiController('menus')
export class MenusController {
  constructor(
    private menuService: MenusService
  ) {}
}