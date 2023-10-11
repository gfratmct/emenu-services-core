"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const api_decorator_1 = require("../decorators/api.decorator");
const users_service_1 = require("../services/users.service");
const auth_decorator_1 = require("../decorators/auth.decorator");
const user_entity_1 = require("../entities/user.entity");
const responses_1 = require("../utils/responses");
const swagger_1 = require("@nestjs/swagger");
let UsersController = class UsersController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    async me(req) {
        return (0, responses_1.successResponse)(req.user);
    }
    async create(body, req) {
        const result = await this.usersService.create(req.user.organization, body);
        delete result.password;
        return (0, responses_1.successResponse)(result);
    }
    async list(req) {
        const result = await this.usersService.list(req.user.organization);
        return (0, responses_1.successResponse)(result);
    }
    async single(req, id) {
        const result = await this.usersService.single(req.user.organization, id);
        return (0, responses_1.successResponse)(result);
    }
    async update(req, id, body) {
        const result = await this.usersService.update(req.user.organization, id, body);
        return (0, responses_1.successResponse)(result);
    }
    async delete(req, id) {
        const result = await this.usersService.delete(req.user.organization, id);
        return (0, responses_1.successResponse)(result);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Get)('/me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "me", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Post)('/create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.CreateUserDto, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Get)('/list'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "list", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Get)('/single/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "single", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Patch)('/single/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, user_entity_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Delete)('/single/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "delete", null);
exports.UsersController = UsersController = __decorate([
    (0, api_decorator_1.ApiController)('users'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map