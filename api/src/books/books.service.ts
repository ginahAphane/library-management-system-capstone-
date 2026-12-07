import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async findAll({ genreId, search, page, limit }: { genreId?: number; search?: string; page: number; limit: number }) {
    const skip = (page - 1) * limit;
    const where: any = {};
    if (genreId) where.genreId = genreId;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { author: { contains: search, mode: 'insensitive' } },
      ];
    }
    const [data, total] = await Promise.all([
      this.prisma.book.findMany({ where, skip, take: limit, include: { genre: true }, orderBy: { createdAt: 'desc' } }),
      this.prisma.book.count({ where }),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({ where: { id }, include: { genre: true } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  create(dto: CreateBookDto) { return this.prisma.book.create({ data: dto }); }

  async update(id: number, dto: UpdateBookDto) {
    await this.findOne(id);
    return this.prisma.book.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.book.delete({ where: { id } });
  }

  findAllGenres() { return this.prisma.genre.findMany(); }

  async findOneGenre(id: number) {
    const genre = await this.prisma.genre.findUnique({ where: { id } });
    if (!genre) throw new NotFoundException('Genre not found');
    return genre;
  }

  createGenre(dto: CreateGenreDto) { return this.prisma.genre.create({ data: dto }); }

  async updateGenre(id: number, dto: UpdateGenreDto) {
    await this.findOneGenre(id);
    return this.prisma.genre.update({ where: { id }, data: dto });
  }

  async removeGenre(id: number) {
    await this.findOneGenre(id);
    return this.prisma.genre.delete({ where: { id } });
  }
}