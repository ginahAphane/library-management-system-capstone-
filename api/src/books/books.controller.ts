import { Controller, Get, Post, Patch, Delete, Query, Param, Body, UseGuards, SetMetadata } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
@Controller('books')
export class BooksController {
  constructor(private prisma: PrismaService) {}
  @Get()
  findAll(@Query('search') search?: string, @Query('genre') genre?: string) {
    return this.prisma.book.findMany({
      where: { AND: [
        search ? { OR: [{ title: { contains: search, mode: 'insensitive' } }, { author: { contains: search, mode: 'insensitive' } }] } : {},
        genre ? { genre: { name: genre } } : {},
      ]},
      include: { genre: true, reviews: { include: { user: true } } },
    });
  }
  @Get(':id') findOne(@Param('id') id: string) {
    return this.prisma.book.findUnique({ where: { id }, include: { genre: true, reviews: { include: { user: true } } } });
  }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @SetMetadata('roles', ['LIBRARIAN'])
  create(@Body() dto: any) { return this.prisma.book.create({ data: dto }); }
  @Patch(':id') @UseGuards(JwtAuthGuard, RolesGuard) @SetMetadata('roles', ['LIBRARIAN'])
  update(@Param('id') id: string, @Body() dto: any) { return this.prisma.book.update({ where: { id }, data: dto }); }
  @Delete(':id') @UseGuards(JwtAuthGuard, RolesGuard) @SetMetadata('roles', ['LIBRARIAN'])
  remove(@Param('id') id: string) { return this.prisma.book.delete({ where: { id } }); }
}