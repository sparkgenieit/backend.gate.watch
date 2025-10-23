import { VisitorsService } from './visitors.service';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
export declare class VisitorsController {
    private readonly service;
    constructor(service: VisitorsService);
    all(): import(".prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }[]>;
    create(body: CreateVisitorDto, file: Express.Multer.File): Promise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }>;
    update(id: number, dto: UpdateVisitorDto): Promise<{
        id: number;
        name: string;
        phone: string;
        flat: string;
        imageUrl: string;
        status: string;
        createdAt: Date;
    }>;
}
