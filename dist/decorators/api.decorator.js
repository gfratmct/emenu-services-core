"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiController = void 0;
const common_1 = require("@nestjs/common");
function ApiController(path, version = 1) {
    return (0, common_1.Controller)(`/api/v${version}/${path}`);
}
exports.ApiController = ApiController;
//# sourceMappingURL=api.decorator.js.map