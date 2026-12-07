import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { BookingsController } from './bookings.controller';

@Module({
  imports: [PrismaModule],
  controllers: [BookingsController],
})
export class BookingsModule {}