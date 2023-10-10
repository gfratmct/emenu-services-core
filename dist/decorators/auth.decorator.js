"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HasPermission = exports.Roles = exports.Authenticated = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const common_2 = require("@nestjs/common");
const roles_guard_1 = require("../guards/roles.guard");
const permissions_guard_1 = require("../guards/permissions.guard");
const Authenticated = () => {
    return (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), roles_guard_1.RolesGuard, permissions_guard_1.PermissionsGuard);
};
exports.Authenticated = Authenticated;
const Roles = (...roles) => (0, common_2.SetMetadata)('roles', roles);
exports.Roles = Roles;
const HasPermission = (permission) => (0, common_2.SetMetadata)('permission', permission);
exports.HasPermission = HasPermission;
//# sourceMappingURL=auth.decorator.js.map