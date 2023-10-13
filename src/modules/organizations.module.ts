import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrganizationsController } from 'src/controllers/organization.controller';
import { Organization } from 'src/entities/organization.entity';
import { User } from 'src/entities/user.entity';
import { OrganizationsService } from 'src/services/organizations.service';
import { UsersService } from 'src/services/users.service';

@Module({
  imports: [
		TypeOrmModule.forFeature([Organization, User]),
	],
  providers: [OrganizationsService, UsersService],
  controllers: [OrganizationsController],
  exports: [OrganizationsService]
})
export class OrganizationsModule {}