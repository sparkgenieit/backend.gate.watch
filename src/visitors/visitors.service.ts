import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
import { PushService } from '../push/push.service';

@Injectable()
export class VisitorsService {
  constructor(private prisma: PrismaService, private push: PushService) {}

  list() {
    return this.prisma.visitor.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: { name: string; phone: string; flat: string; imageUrl: string }) {
    const visitor = await this.prisma.visitor.create({
      data: {
        name: data.name,
        phone: data.phone,
        flat: data.flat,
        imageUrl: data.imageUrl,
      },
    });

    // Fire-and-forget push
    this.push
      .notifyAll({
        title: 'Visitor Arrived',
        body: `${visitor.name} at flat ${visitor.flat}`,
        url: `/visitors/${visitor.id}`,
      })
      .catch(() => void 0);

    return visitor;
  }

  // Controller should pass a number (use ParseIntPipe), but we guard just in case.
  async updateStatus(id: number | string, dto: UpdateVisitorDto) {
    const visitorId = this.toNumericId(id);

    const exists = await this.prisma.visitor.findUnique({ where: { id: visitorId } });
    if (!exists) throw new NotFoundException('Visitor not found');

    return this.prisma.visitor.update({
      where: { id: visitorId },
      data: { status: dto.status },
    });
  }

  private toNumericId(id: number | string): number {
    const n = typeof id === 'string' ? Number(id) : id;
    if (!Number.isFinite(n)) throw new BadRequestException('Invalid id');
    return n;
  }
}
