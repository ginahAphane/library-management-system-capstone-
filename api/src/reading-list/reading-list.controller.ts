import { Controller, Post, Get, Delete, Param, UseGuards, Request, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
@Controller('reading-list')
export class ReadingListController {
  constructor(private prisma: PrismaService) {}
  @Post() @UseGuards(JwtAuthGuard) add(@Body() dto: any, @Request() req: any) {
    return this.prisma.readingList.create({ data: { bookId: dto.bookId, userId: req.user.sub || req.user.userId } });
  }
  @Get() @UseGuards(JwtAuthGuard) list(@Request() req: any) {
    return this.prisma.readingList.findMany({ where: { userId: req.user.sub || req.user.userId }, include: { book: true } });
  }
  @Delete(':bookId') @UseGuards(JwtAuthGuard) remove(@Param('bookId') bookId: string, @Request() req: any) {
    return this.prisma.readingList.deleteMany({ where: { bookId, userId: req.user.sub || req.user.userId } });
  }
}