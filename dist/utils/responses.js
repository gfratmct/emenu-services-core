"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = void 0;
const successResponse = (results = null, others = {}) => {
    return {
        ok: true,
        results,
        ...others
    };
};
exports.successResponse = successResponse;
//# sourceMappingURL=responses.js.map