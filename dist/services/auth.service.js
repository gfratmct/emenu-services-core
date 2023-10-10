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
exports.AuthService = void 0;
const bcrypt = require("bcrypt");
const crypto_1 = require("crypto");
const typeorm_1 = require("typeorm");
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const typeorm_2 = require("@nestjs/typeorm");
const user_entity_1 = require("../entities/user.entity");
const session_entity_1 = require("../entities/session.entity");
const moment = require("moment");
let AuthService = class AuthService {
    constructor(userRepository, sessionRepository, jwtService) {
        this.userRepository = userRepository;
        this.sessionRepository = sessionRepository;
        this.jwtService = jwtService;
    }
    async validateUser(email, password) {
        const user = await this.userRepository.findOneBy({ email });
        if (user == null)
            return;
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return null;
        }
        if (!user.isActive) {
            return null;
        }
        return user;
    }
    async signPayload(user) {
        const payload = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
        };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
    async forgotPassword(body) {
        const user = await this.userRepository.findOneBy({ email: body.email });
        if (user === null)
            return `Controlla la tua casella di posta.`;
        const uuid = (0, crypto_1.randomUUID)();
        const expires = moment().add(1, 'hour').toDate().getTime().toString();
        const session = await this.sessionRepository.save({
            uuid: uuid,
            expires: expires,
            email: body.email,
        });
        return `Controlla la tua casella di posta.`;
    }
    async recoveryPassword(body) {
        const { sessionUuid, password } = body;
        const session = await this.sessionRepository.findOneBy({ uuid: sessionUuid });
        const user = await this.userRepository.findOneBy({ email: session.email });
        if (user === null)
            throw new common_1.BadRequestException('User not found');
        if (new Date().getTime() >= parseInt(session.expires))
            throw new common_1.ForbiddenException("Session expired");
        const result = await this.userRepository.update({ email: session.email }, { password: await bcrypt.hash(password, 10) });
        await this.sessionRepository.delete(session.id);
        return result;
    }
    async checkSession(sessionUuid) {
        const session = await this.sessionRepository.findOneBy({ uuid: sessionUuid });
        if (!session)
            throw new common_1.NotFoundException("Session expired");
        if (new Date().getTime() >= parseInt(session.expires))
            throw new common_1.ForbiddenException("Session expired");
        return true;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_2.InjectRepository)(session_entity_1.Session)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map