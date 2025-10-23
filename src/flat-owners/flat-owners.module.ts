// src/flat-owners/flat-owners.module.ts
import { Module } from '@nestjs/common';
import { FlatOwnersController } from './flat-owners.controller';
import { FlatOwnersService } from './flat-owners.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [FlatOwnersController],
  providers: [FlatOwnersService, PrismaService],
  exports: [FlatOwnersService],
})
export class FlatOwnersModule {}
