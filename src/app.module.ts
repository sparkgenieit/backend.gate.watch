import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { VisitorsModule } from './visitors/visitors.module';
import { PushModule } from './push/push.module';
import { FlatOwnersModule } from './flat-owners/flat-owners.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    VisitorsModule,
    PushModule,
    FlatOwnersModule
  ],
})
export class AppModule {}
