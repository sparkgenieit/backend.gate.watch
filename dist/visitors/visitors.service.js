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
exports.VisitorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const push_service_1 = require("../push/push.service");
let VisitorsService = class VisitorsService {
    constructor(prisma, push) {
        this.prisma = prisma;
        this.push = push;
    }
    list() {
        return this.prisma.visitor.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async create(data) {
        const visitor = await this.prisma.visitor.create({
            data: {
                name: data.name,
                phone: data.phone,
                flat: data.flat,
                imageUrl: data.imageUrl,
            },
        });
        this.push
            .notifyAll({
            title: 'Visitor Arrived',
            body: `${visitor.name} at flat ${visitor.flat}`,
            url: `/visitors/${visitor.id}`,
        })
            .catch(() => void 0);
        return visitor;
    }
    async updateStatus(id, dto) {
        const visitorId = this.toNumericId(id);
        const exists = await this.prisma.visitor.findUnique({ where: { id: visitorId } });
        if (!exists)
            throw new common_1.NotFoundException('Visitor not found');
        return this.prisma.visitor.update({
            where: { id: visitorId },
            data: { status: dto.status },
        });
    }
    toNumericId(id) {
        const n = typeof id === 'string' ? Number(id) : id;
        if (!Number.isFinite(n))
            throw new common_1.BadRequestException('Invalid id');
        return n;
    }
};
exports.VisitorsService = VisitorsService;
exports.VisitorsService = VisitorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, push_service_1.PushService])
], VisitorsService);
//# sourceMappingURL=visitors.service.js.map