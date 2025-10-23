"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const helmet_1 = require("helmet");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.use(cookieParser());
    const origin = process.env.CORS_ORIGIN || true;
    app.enableCors({
        origin,
        credentials: true,
        methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization']
    });
    const uploadDir = process.env.UPLOAD_DIR || 'uploads';
    app.use('/uploads', express.static(path.join(process.cwd(), uploadDir)));
    app.setGlobalPrefix('api');
    const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
    await app.listen(port);
    console.log(`🚀 GateWatch backend (Prisma+MySQL) http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map