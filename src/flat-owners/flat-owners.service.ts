// src/flat-owners/flat-owners.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFlatOwnerDto, UpdateFlatOwnerDto, FlatOwnerRow } from './flat-owners.dto';

function toRow(f: any): FlatOwnerRow {
  return {
    id: f.id,
    block: f.block ?? null,
    flatNumber: f.flat_number,
    ownerName: f.owner?.name ?? '',
    ownerPhone: f.owner?.phone ?? '',
    ownerEmail: f.owner?.email ?? null,
    createdAt: f.createdAt?.toISOString?.() ?? f.createdAt,
    updatedAt: f.updatedAt?.toISOString?.() ?? f.updatedAt,
  };
}

@Injectable()
export class FlatOwnersService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<FlatOwnerRow[]> {
    const list = await this.prisma.flat.findMany({
      include: { owner: true },
      orderBy: { id: 'desc' },
    });
    return list.map(toRow);
  }

  async findOne(id: number): Promise<FlatOwnerRow> {
    const f = await this.prisma.flat.findUnique({
      where: { id },
      include: { owner: true },
    });
    if (!f) throw new NotFoundException('Flat not found');
    return toRow(f);
  }

  async create(dto: CreateFlatOwnerDto): Promise<FlatOwnerRow> {
    const result = await this.prisma.$transaction(async (tx) => {
      const flat = await tx.flat.create({
        data: { block: dto.block ?? null, flat_number: dto.flatNumber, },
      });
      await tx.flatOwner.create({
        data: {
          id: flat.id, // SAME id
          name: dto.ownerName,
          phone: dto.ownerPhone,
          email: dto.ownerEmail ?? null,
        },
      });
      return tx.flat.findUnique({
        where: { id: flat.id },
        include: { owner: true },
      });
    });
    return toRow(result);
  }

  async update(id: number, dto: UpdateFlatOwnerDto): Promise<FlatOwnerRow> {
    const exists = await this.prisma.flat.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Flat not found');

    const result = await this.prisma.$transaction(async (tx) => {
      if (dto.block !== undefined || dto.flatNumber !== undefined) {
        await tx.flat.update({
          where: { id },
          data: {
            block: dto.block === undefined ? undefined : dto.block ?? null,
            flat_number: dto.flatNumber ?? undefined,
          },
        });
      }
      if (
        dto.ownerName !== undefined ||
        dto.ownerPhone !== undefined ||
        dto.ownerEmail !== undefined
      ) {
        await tx.flatOwner.upsert({
          where: { id },
          create: {
            id,
            name: dto.ownerName ?? '',
            phone: dto.ownerPhone ?? '',
            email: dto.ownerEmail ?? null,
          },
          update: {
            name: dto.ownerName ?? undefined,
            phone: dto.ownerPhone ?? undefined,
            email: dto.ownerEmail === undefined ? undefined : dto.ownerEmail ?? null,
          },
        });
      }

      return tx.flat.findUnique({ where: { id }, include: { owner: true } });
    });

    return toRow(result);
  }

  async remove(id: number): Promise<void> {
    // FlatOwner has onDelete: Cascade, so deleting Flat removes owner automatically
    await this.prisma.flat.delete({ where: { id } });
  }
}
