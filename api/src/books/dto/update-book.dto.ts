import { IsInt, IsOptional, IsString } from 'class-validator';
export class UpdateBookDto {
  @IsString() @IsOptional() title?: string;
  @IsString() @IsOptional() author?: string;
  @IsString() @IsOptional() isbn?: string;
  @IsInt() @IsOptional() publishedYr?: number;
  @IsString() @IsOptional() genreId?: string;
} 