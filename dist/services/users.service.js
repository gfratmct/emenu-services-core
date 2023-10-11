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
exports.UsersService = void 0;
const bcrypt = require("bcrypt");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
let UsersService = class UsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async list(organization) {
        return await this.userRepository.find({
            where: {
                organization: organization
            },
            relations: {
                organization: true
            }
        });
    }
    async signup(data, organization) {
        const email = await this.userRepository.findOne({
            where: { email: data.email },
        });
        if (email)
            throw new common_1.BadRequestException('Email already used');
        data.password = await bcrypt.hash(data.password, 10);
        return await this.userRepository.save({
            ...data,
            organization: organization,
            role: user_entity_1.UserRole.ADMIN,
            status: 0
        });
    }
    async create(org, data) {
        const email = await this.userRepository.findOne({
            where: { email: data.email },
        });
        if (email)
            throw new common_1.BadRequestException('Email already used');
        data.password = await bcrypt.hash(data.password, 10);
        return await this.userRepository.save({
            ...data,
            organization: org,
            status: 1,
        });
    }
    async single(org, id) {
        const result = await this.userRepository.findOne({ where: { organization: org, id }, relations: { organization: true } });
        if (result === null)
            throw new common_1.NotFoundException('User not found');
        delete result.password;
        return result;
    }
    async update(org, id, data) {
        if (await this.single(org, id) === null)
            throw new common_1.NotFoundException('User not found');
        return await this.userRepository.update(id, data);
    }
    async delete(org, id) {
        if (await this.single(org, id) === null)
            throw new common_1.NotFoundException('User not found');
        return await this.userRepository.delete(id);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map