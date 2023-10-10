import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SetMetadata } from '@nestjs/common';
import { RolesGuard } from 'src/guards/roles.guard';
import { PermissionsGuard } from 'src/guards/permissions.guard';

export const Authenticated = () => {
  return UseGuards(AuthGuard('jwt'), RolesGuard, PermissionsGuard);
}
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);
export const HasPermission = (permission: string) => SetMetadata('permission', permission);