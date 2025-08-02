import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateBookDto {
  @ApiProperty({ description: 'Book title', example: 'The Great Gatsby' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Book author', example: 'F. Scott Fitzgerald' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ description: 'Book description', example: 'A story of the Jazz Age' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Book price', example: 19.99 })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ description: 'Book ISBN', example: '978-0743273565' })
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiProperty({ description: 'Book genre', example: 'Fiction' })
  @IsString()
  @IsOptional()
  genre?: string;
} 