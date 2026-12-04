// app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { BorrowModule } from './borrow/borrow.module';
import { BookingsModule } from './bookings/bookings.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ReadingListModule } from './reading-list/reading-list.module';
@Module({ imports: [PrismaModule, AuthModule, BooksModule, BorrowModule, BookingsModule, ReviewsModule, ReadingListModule] })
export class AppModule {}