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
exports.OrganizationsController = void 0;
const common_1 = require("@nestjs/common");
const api_decorator_1 = require("../decorators/api.decorator");
const auth_decorator_1 = require("../decorators/auth.decorator");
const responses_1 = require("../utils/responses");
const organizations_service_1 = require("../services/organizations.service");
const organization_entity_1 = require("../entities/organization.entity");
const user_entity_1 = require("../entities/user.entity");
const swagger_1 = require("@nestjs/swagger");
let OrganizationsController = class OrganizationsController {
    constructor(organizationsService) {
        this.organizationsService = organizationsService;
    }
    async me(req) {
        return (0, responses_1.successResponse)(req.user.organization);
    }
    async create(body) {
        const result = await this.organizationsService.create(body, body.user);
        return (0, responses_1.successResponse)(result);
    }
    async single(req) {
        const result = await this.organizationsService.single(req.user.organization.id);
        return (0, responses_1.successResponse)(result);
    }
    async update(req, body) {
        const result = await this.organizationsService.update(req.user.organization.id, body);
        return (0, responses_1.successResponse)(result);
    }
    async delete(req) {
        const result = await this.organizationsService.delete(req.user.organization.id);
        return (0, responses_1.successResponse)(result);
    }
};
exports.OrganizationsController = OrganizationsController;
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Get)('/me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrganizationsController.prototype, "me", null);
__decorate([
    (0, common_1.Post)('/create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [organization_entity_1.CreateOrganizationDto]),
    __metadata("design:returntype", Promise)
], OrganizationsController.prototype, "create", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Get)('/'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrganizationsController.prototype, "single", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Patch)('/'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, organization_entity_1.UpdateOrganizationDto]),
    __metadata("design:returntype", Promise)
], OrganizationsController.prototype, "update", null);
__decorate([
    (0, auth_decorator_1.Authenticated)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, auth_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Delete)('/'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrganizationsController.prototype, "delete", null);
exports.OrganizationsController = OrganizationsController = __decorate([
    (0, api_decorator_1.ApiController)('organizations'),
    __metadata("design:paramtypes", [organizations_service_1.OrganizationsService])
], OrganizationsController);
//# sourceMappingURL=organization.controller.js.map