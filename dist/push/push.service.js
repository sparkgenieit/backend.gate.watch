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
var PushService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PushService = void 0;
const common_1 = require("@nestjs/common");
const webpush = require("web-push");
const prisma_service_1 = require("../prisma/prisma.service");
let PushService = PushService_1 = class PushService {
    constructor(prisma) {
        this.prisma = prisma;
        this.logger = new common_1.Logger(PushService_1.name);
        const pub = process.env.VAPID_PUBLIC_KEY;
        const priv = process.env.VAPID_PRIVATE_KEY;
        if (!pub || !priv) {
            this.logger.warn('VAPID keys not set. Push notifications will fail. Set VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY in .env');
        }
        else {
            webpush.setVapidDetails('mailto:admin@example.com', pub, priv);
        }
    }
    async addSubscription(body) {
        var _a, _b;
        if (!(body === null || body === void 0 ? void 0 : body.endpoint) || !((_a = body === null || body === void 0 ? void 0 : body.keys) === null || _a === void 0 ? void 0 : _a.p256dh) || !((_b = body === null || body === void 0 ? void 0 : body.keys) === null || _b === void 0 ? void 0 : _b.auth)) {
            throw new Error('Invalid subscription');
        }
        await this.prisma.pushSubscription.upsert({
            where: { endpoint: body.endpoint },
            create: {
                endpoint: body.endpoint,
                p256dh: body.keys.p256dh,
                auth: body.keys.auth,
            },
            update: {
                p256dh: body.keys.p256dh,
                auth: body.keys.auth,
            },
        });
        return { ok: true };
    }
    async notifyAll(payload) {
        const subs = await this.prisma.pushSubscription.findMany();
        const message = JSON.stringify(payload);
        const results = await Promise.allSettled(subs.map((s) => webpush.sendNotification({
            endpoint: s.endpoint,
            keys: { p256dh: s.p256dh, auth: s.auth }
        }, message)));
        await Promise.all(results.map((r, i) => {
            if (r.status === 'rejected') {
                const err = r.reason;
                if ((err === null || err === void 0 ? void 0 : err.statusCode) === 410 || (err === null || err === void 0 ? void 0 : err.statusCode) === 404) {
                    return this.prisma.pushSubscription.delete({ where: { endpoint: subs[i].endpoint } }).catch(() => undefined);
                }
            }
            return Promise.resolve();
        }));
        return { sent: subs.length };
    }
};
exports.PushService = PushService;
exports.PushService = PushService = PushService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PushService);
//# sourceMappingURL=push.service.js.map