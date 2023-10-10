"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONFIG = void 0;
const dotenv = require("dotenv");
const fs = require("fs");
class Config {
    constructor(filePath) {
        this.envConfig = dotenv.parse(fs.readFileSync(filePath));
    }
    get(key) {
        return this.envConfig[key];
    }
    getNumber(key) {
        return +this.envConfig[key];
    }
}
exports.CONFIG = new Config(`process.${process.env.NODE_ENV || 'dev'}.env`);
//# sourceMappingURL=config.js.map