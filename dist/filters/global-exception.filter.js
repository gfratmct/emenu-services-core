"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalExceptionFilter = exports.RedirectException = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../config/common");
class RedirectException extends common_1.HttpException {
    constructor(url) {
        super(url, common_1.HttpStatus.SEE_OTHER);
    }
}
exports.RedirectException = RedirectException;
let GlobalExceptionFilter = class GlobalExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const utilsInfo = {
            timestemp: new Date().getTime(),
            path: request.url
        };
        if (exception instanceof RedirectException) {
            response.status(exception.getStatus()).redirect(exception.getResponse().toString());
        }
        else if (exception instanceof common_1.HttpException) {
            const error = exception.getResponse().message instanceof Array ? exception.getResponse().message[0] : exception.message;
            response.status(exception.getStatus()).json({ ok: false, error: error, ...utilsInfo });
        }
        else {
            response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({ ok: false, result: 'Oops, something went wrong', exception: common_2.default.debug ? exception.stack : null, ...utilsInfo });
            console.log(exception.stack);
        }
    }
};
exports.GlobalExceptionFilter = GlobalExceptionFilter;
exports.GlobalExceptionFilter = GlobalExceptionFilter = __decorate([
    (0, common_1.Catch)()
], GlobalExceptionFilter);
//# sourceMappingURL=global-exception.filter.js.map