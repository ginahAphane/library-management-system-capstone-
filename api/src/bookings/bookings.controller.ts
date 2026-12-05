import { Controller, Post, Get, Body, UseGuards, Request, ConflictException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
@Controller('bookings')
export class BookingsController {
  constructor(private prisma: PrismaService) {}
  @Post() @UseGuards(JwtAuthGuard)
  async create(@Body() dto: any, @Request() req: any) {
    const existing = await this.prisma.booking.findMany({ where: { space: dto.space, date: dto.date } });
    const conflict = existing.some(b => dto.startTime < b.endTime && dto.endTime > b.startTime);
    if (conflict) throw new ConflictException('This space is already booked for that time');
    return this.prisma.booking.create({ data: { ...dto, userId: req.user.sub || req.user.userId } });
  }
  @Get() @UseGuards(JwtAuthGuard) findAll() { return this.prisma.booking.findMany({ include: { user: true } }); }
}