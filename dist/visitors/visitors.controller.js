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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisitorsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path = require("path");
const fs = require("fs");
const visitors_service_1 = require("./visitors.service");
const create_visitor_dto_1 = require("./dto/create-visitor.dto");
const update_visitor_dto_1 = require("./dto/update-visitor.dto");
function filenameWithTimestamp(file) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
    const ext = path.extname(file.originalname || '') || '.jpg';
    return `${unique}${ext}`;
}
function ensureDir(p) {
    if (!fs.existsSync(p))
        fs.mkdirSync(p, { recursive: true });
}
const UPLOAD_DIR = path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads');
let VisitorsController = class VisitorsController {
    constructor(service) {
        this.service = service;
    }
    all() {
        return this.service.list();
    }
    async create(body, file) {
        if (!file)
            throw new common_1.BadRequestException('Photo is required');
        const imageUrl = `/uploads/${file.filename}`;
        return this.service.create(Object.assign(Object.assign({}, body), { imageUrl }));
    }
    update(id, dto) {
        return this.service.updateStatus(id, dto);
    }
};
exports.VisitorsController = VisitorsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VisitorsController.prototype, "all", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('photo', {
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, cb) => {
                ensureDir(UPLOAD_DIR);
                cb(null, UPLOAD_DIR);
            },
            filename: (_req, file, cb) => cb(null, filenameWithTimestamp(file)),
        }),
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: (_req, file, cb) => {
            if (/^image\/(jpe?g|png|webp|gif)$/i.test(file.mimetype))
                return cb(null, true);
            cb(new common_1.BadRequestException('Only image files are allowed'), false);
        },
    })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_visitor_dto_1.CreateVisitorDto, Object]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_visitor_dto_1.UpdateVisitorDto]),
    __metadata("design:returntype", void 0)
], VisitorsController.prototype, "update", null);
exports.VisitorsController = VisitorsController = __decorate([
    (0, common_1.Controller)('visitors'),
    __metadata("design:paramtypes", [visitors_service_1.VisitorsService])
], VisitorsController);
//# sourceMappingURL=visitors.controller.js.map