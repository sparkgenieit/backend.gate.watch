import { PrismaService } from '../prisma/prisma.service';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
import { PushService } from '../push/push.service';
export declare class VisitorsService {
    private prisma;
    private push;
    constructor(prisma: PrismaService, push: PushService);
    list(): import(".prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }[]>;
    create(data: {
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
    }): Promise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }>;
    updateStatus(id: number | string, dto: UpdateVisitorDto): Promise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }>;
    private toNumericId;
}
