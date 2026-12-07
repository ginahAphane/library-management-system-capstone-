import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { BorrowController } from './borrow.controller';

@Module({
  imports: [PrismaModule],
  controllers: [BorrowController],
})
export class BorrowModule {}