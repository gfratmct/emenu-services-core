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
exports.Product = exports.ProductType = void 0;
const uuid_1 = require("uuid");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("./organization.entity");
const menu_entity_1 = require("./menu.entity");
var ProductType;
(function (ProductType) {
    ProductType[ProductType["INGREDIENT"] = 0] = "INGREDIENT";
    ProductType[ProductType["ADD_ON"] = 1] = "ADD_ON";
    ProductType[ProductType["FULL"] = 2] = "FULL";
})(ProductType || (exports.ProductType = ProductType = {}));
let Product = class Product {
};
exports.Product = Product;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, default: (0, uuid_1.v4)() }),
    __metadata("design:type", String)
], Product.prototype, "uuid", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, (org) => org.id, { cascade: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organization' }),
    __metadata("design:type", organization_entity_1.Organization)
], Product.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", Number)
], Product.prototype, "nutritionProtein", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", Number)
], Product.prototype, "nutritionFiber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", Number)
], Product.prototype, "nutritionFat", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", Number)
], Product.prototype, "nutritionCalories", void 0);
__decorate([
    (0, typeorm_1.Column)({}),
    __metadata("design:type", String)
], Product.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: null }),
    __metadata("design:type", String)
], Product.prototype, "informations", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: [] }),
    __metadata("design:type", Array)
], Product.prototype, "ingredients", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: null }),
    __metadata("design:type", Number)
], Product.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Product.prototype, "vegan", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Product.prototype, "gluten", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], Product.prototype, "spicy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false, default: false }),
    __metadata("design:type", Number)
], Product.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => menu_entity_1.MenuSection, m => m.products, { eager: false }),
    __metadata("design:type", Array)
], Product.prototype, "menus", void 0);
exports.Product = Product = __decorate([
    (0, typeorm_1.Entity)()
], Product);
//# sourceMappingURL=product.entity.js.map