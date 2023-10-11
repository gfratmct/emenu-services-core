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
exports.OrganizationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const organization_entity_1 = require("../entities/organization.entity");
const users_service_1 = require("./users.service");
let OrganizationsService = class OrganizationsService {
    constructor(organizationRepository, userService) {
        this.organizationRepository = organizationRepository;
        this.userService = userService;
    }
    async list() {
        return await this.organizationRepository.find();
    }
    async create(organization, user) {
        let result = null;
        const organizations = await this.organizationRepository
            .createQueryBuilder()
            .where("phone = :phone OR email = :email OR vatNumber = :vatNumber", { phone: organization.phone, email: organization.email, vatNumber: organization.vatNumber })
            .getMany();
        if (organizations.length > 0)
            throw new common_1.BadRequestException('Organization already registered');
        const org = await this.organizationRepository.save({
            ...organization,
            status: organization_entity_1.OrganizationStatus.PENDING,
        });
        try {
            await this.userService.signup(user, org);
        }
        catch (err) {
            this.organizationRepository.delete({ id: org.id });
            throw err;
        }
        return "Signed Up";
    }
    async single(id) {
        const result = await this.organizationRepository.findOne({ where: { id } });
        if (result === null)
            throw new common_1.NotFoundException('User not found');
        return result;
    }
    async update(id, data) {
        if (await this.single(id) === null)
            throw new common_1.NotFoundException('User not found');
        return await this.organizationRepository.update(id, data);
    }
    async delete(id) {
        if (await this.single(id) === null)
            throw new common_1.NotFoundException('User not found');
        return await this.organizationRepository.delete(id);
    }
};
exports.OrganizationsService = OrganizationsService;
exports.OrganizationsService = OrganizationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(organization_entity_1.Organization)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        users_service_1.UsersService])
], OrganizationsService);
//# sourceMappingURL=organizations.service.js.map