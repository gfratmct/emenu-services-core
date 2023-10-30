import { TypeOrmModule } from "@nestjs/typeorm";
import { Menu, MenuSection } from "src/entities/menu.entity";
import { OrderItem, OrderMain } from "src/entities/order.entity";

import { Organization } from "src/entities/organization.entity";
import { Product } from "src/entities/product.entity";
import { User } from "src/entities/user.entity";
import { CONFIG } from "src/utils/config";

export function getDatabaseConfig() {
  return TypeOrmModule.forRoot({
    type: 'mysql',
    host: CONFIG.get('DB_HOST'),
    port: 3306,
    username: CONFIG.get('DB_USER'),
    password: CONFIG.get('DB_PASS'),
    database: CONFIG.get('DB_NAME'),
    socketPath: CONFIG.get('DB_SOCK'),
    entities: [Organization, User, Menu, MenuSection, Product, OrderMain, OrderItem],
    synchronize: true,
  });
}