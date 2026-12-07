import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // GET /books?genreId=xxx&search=xxx&page=1&limit=10
  @Get()
  findAllBooks(
    @Query('genreId') genreId?: string,
    @Query('search') search?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.booksService.findAll({
      genreId: genreId ? genreId : undefined,
      search,
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
    });
  }

  // GET /books/genres
  @Get('genres')
  findAllGenres() {
    return this.booksService.findAllGenres();
  }

  // GET /books/genres/:id
  @Get('genres/:id')
  findOneGenre(@Param('id') id: string) {
    return this.booksService.findOneGenre(id);
  }

  // POST /books/genres - librarian only
  @Post('genres')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  createGenre(@Body() dto: CreateGenreDto) {
    return this.booksService.createGenre(dto);
  }

  // PATCH /books/genres/:id - librarian only
  @Patch('genres/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  updateGenre(@Param('id') id: string, @Body() dto: UpdateGenreDto) {
    return this.booksService.updateGenre(id, dto);
  }

  // DELETE /books/genres/:id - librarian only
  @Delete('genres/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  removeGenre(@Param('id') id: string) {
    return this.booksService.removeGenre(id);
  }

  // GET /books/:id
  @Get(':id')
  findOneBook(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  // POST /books - librarian only
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  createBook(@Body() dto: CreateBookDto) {
    return this.booksService.create(dto);
  }

  // PATCH /books/:id - librarian only
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  updateBook(@Param('id') id: string, @Body() dto: UpdateBookDto) {
    return this.booksService.update(id, dto);
  }

  // DELETE /books/:id - librarian only
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  removeBook(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}