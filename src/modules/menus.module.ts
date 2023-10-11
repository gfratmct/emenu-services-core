import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenusController } from 'src/controllers/menus.controller';

import { Menu } from 'src/entities/menu.entity';
import { MenusService } from 'src/services/menus.service';

@Module({
  imports: [
		TypeOrmModule.forFeature([Menu]),
	],
  providers: [MenusService],
  controllers: [MenusController],
  exports: [MenusService]
})
export class MenusModule {}