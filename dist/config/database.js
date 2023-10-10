"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabaseConfig = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const organization_entity_1 = require("../entities/organization.entity");
const user_entity_1 = require("../entities/user.entity");
require('dotenv').config();
function getDatabaseConfig() {
    return typeorm_1.TypeOrmModule.forRoot({
        type: 'mysql',
        host: process.env.DB_HOST,
        port: 3306,
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        socketPath: process.env.DB_SOCK,
        entities: [organization_entity_1.Organization, user_entity_1.User],
        synchronize: true,
    });
}
exports.getDatabaseConfig = getDatabaseConfig;
//# sourceMappingURL=database.js.map