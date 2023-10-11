import { ApiController } from 'src/decorators/api.decorator';
import { Body, Get, Param, Post, Req, UnauthorizedException } from '@nestjs/common';

import { successResponse } from 'src/utils/responses';
import { ProductsService } from 'src/services/products.service';

@ApiController('products')
export class ProductsController {
  constructor(
    private productService: ProductsService
  ) {}
}