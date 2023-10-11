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
exports.MenuSection = exports.Menu = void 0;
const uuid_1 = require("uuid");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("./organization.entity");
const product_entity_1 = require("./product.entity");
let Menu = class Menu {
};
exports.Menu = Menu;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Menu.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, default: (0, uuid_1.v4)() }),
    __metadata("design:type", String)
], Menu.prototype, "uuid", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, (org) => org.id, { cascade: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organization' }),
    __metadata("design:type", organization_entity_1.Organization)
], Menu.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], Menu.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], Menu.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", String)
], Menu.prototype, "informations", void 0);
exports.Menu = Menu = __decorate([
    (0, typeorm_1.Entity)()
], Menu);
let MenuSection = class MenuSection {
};
exports.MenuSection = MenuSection;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MenuSection.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, default: (0, uuid_1.v4)() }),
    __metadata("design:type", String)
], MenuSection.prototype, "uuid", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, (org) => org.id, { cascade: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organization' }),
    __metadata("design:type", organization_entity_1.Organization)
], MenuSection.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Menu, (p) => p.id),
    (0, typeorm_1.JoinColumn)({ name: 'menu' }),
    __metadata("design:type", Menu)
], MenuSection.prototype, "menu", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], MenuSection.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], MenuSection.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => product_entity_1.Product, (p) => p.menus),
    (0, typeorm_1.JoinColumn)({ name: 'products' }),
    __metadata("design:type", Array)
], MenuSection.prototype, "products", void 0);
exports.MenuSection = MenuSection = __decorate([
    (0, typeorm_1.Entity)()
], MenuSection);
//# sourceMappingURL=menu.entity.js.map