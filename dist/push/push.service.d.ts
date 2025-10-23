import { PrismaService } from '../prisma/prisma.service';
export interface PushPayload {
    title: string;
    body: string;
    url: string;
}
export declare class PushService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    addSubscription(body: any): Promise<{
        ok: boolean;
    }>;
    notifyAll(payload: PushPayload): Promise<{
        sent: number;
    }>;
}
