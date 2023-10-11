"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const helmet_1 = require("helmet");
const express_rate_limit_1 = require("express-rate-limit");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const global_exception_filter_1 = require("./filters/global-exception.filter");
const common_1 = require("./config/common");
const common_2 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    const corsOpt = {
        origin: [],
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        preflightContinue: false,
        optionsSuccessStatus: 204,
        credentials: true,
    };
    if (common_1.default.debug) {
        corsOpt.origin.push('http://localhost:3000');
    }
    app.enableCors(corsOpt);
    (0, express_rate_limit_1.default)({
        windowMs: 100,
        max: 1,
        keyGenerator: (req) => req.ip + req.path + req.method,
    });
    app.useGlobalPipes(new common_2.ValidationPipe());
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    const configSwagger = new swagger_1.DocumentBuilder()
        .setTitle("E-Menu Core")
        .setDescription("n/a")
        .setVersion("1.0")
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, configSwagger);
    swagger_1.SwaggerModule.setup('/api/v1', app, document);
    await app.listen(5000);
}
bootstrap();
//# sourceMappingURL=main.js.map