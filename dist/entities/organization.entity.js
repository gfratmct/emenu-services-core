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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationDto = exports.CreateOrganizationDto = exports.Organization = exports.OrganizationStatus = void 0;
const uuid_1 = require("uuid");
const typeorm_1 = require("typeorm");
const class_validator_1 = require("class-validator");
const user_entity_1 = require("./user.entity");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
var OrganizationStatus;
(function (OrganizationStatus) {
    OrganizationStatus[OrganizationStatus["PENDING"] = 0] = "PENDING";
    OrganizationStatus[OrganizationStatus["ACTIVE"] = 1] = "ACTIVE";
    OrganizationStatus[OrganizationStatus["BLOCKED"] = 2] = "BLOCKED";
})(OrganizationStatus || (exports.OrganizationStatus = OrganizationStatus = {}));
let Organization = class Organization {
};
exports.Organization = Organization;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Organization.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, default: (0, uuid_1.v4)() }),
    __metadata("design:type", String)
], Organization.prototype, "uuid", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Organization.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Organization.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "address1", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", String)
], Organization.prototype, "address2", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "postCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "organizationName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "vatNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: OrganizationStatus.PENDING }),
    __metadata("design:type", Number)
], Organization.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], Organization.prototype, "isActive", void 0);
exports.Organization = Organization = __decorate([
    (0, typeorm_1.Entity)()
], Organization);
class CreateOrganizationDto {
}
exports.CreateOrganizationDto = CreateOrganizationDto;
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsPhoneNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "address1", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "address2", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(6),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "postCode", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "organizationName", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(16),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateOrganizationDto.prototype, "vatNumber", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => user_entity_1.SignUserDto),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", user_entity_1.SignUserDto)
], CreateOrganizationDto.prototype, "user", void 0);
class UpdateOrganizationDto {
}
exports.UpdateOrganizationDto = UpdateOrganizationDto;
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsEmail)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, class_validator_1.IsPhoneNumber)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "address1", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "address2", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(6),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "postCode", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(50),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "organizationName", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(16),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "vatNumber", void 0);
//# sourceMappingURL=organization.entity.js.map