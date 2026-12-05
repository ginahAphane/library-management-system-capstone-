import { Controller, Post, Patch, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { calculateFine, calculateStreak } from './fine-calculator';
@Controller('borrow-requests')
export class BorrowController {
  constructor(private prisma: PrismaService) {}
  @Post() @UseGuards(JwtAuthGuard)
  async create(@Body() dto: any, @Request() req: any) {
    return this.prisma.borrow.create({ data: { userId: req.user.sub || req.user.userId, bookId: dto.bookId, dueDate: new Date(dto.dueDate), status: 'PENDING' } });
  }
  @Get() @UseGuards(JwtAuthGuard)
  findAll(@Request() req: any) { return this.prisma.borrow.findMany({ where: { userId: req.user.sub || req.user.userId }, include: { book: true } }); }
  @Patch(':id') @UseGuards(JwtAuthGuard)
  async update(@Param('id') id: string, @Body() dto: any) {
    const existing = await this.prisma.borrow.findUnique({ where: { id } });
    const fine = dto.status === 'RETURNED' ? calculateFine(existing.dueDate) : existing.fine;
    const all = await this.prisma.borrow.findMany({ where: { userId: existing.userId } });
    return this.prisma.borrow.update({ where: { id }, data: { status: dto.status, returnDate: dto.status === 'RETURNED' ? new Date() : undefined, fine, streak: calculateStreak(all) } });
  }
}