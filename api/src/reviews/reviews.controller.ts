import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
@Controller('reviews')
export class ReviewsController {
  constructor(private prisma: PrismaService) {}
  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() dto: any, @Request() req: any) {
    return this.prisma.review.create({ data: { bookId: dto.bookId, rating: dto.rating, comment: dto.comment, userId: req.user.sub || req.user.userId } });
  }
  @Get('book/:bookId') findByBook(@Param('bookId') id: string) {
    return this.prisma.review.findMany({ where: { bookId: id }, include: { user: true } });
  }
}