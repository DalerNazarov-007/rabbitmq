import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsNotEmpty, IsArray, IsOptional } from 'class-validator';

export class OrderItemDto {
  @ApiProperty({ description: 'Book ID', example: '1' })
  @IsString()
  @IsNotEmpty()
  bookId: string;

  @ApiProperty({ description: 'Quantity', example: 2 })
  @IsNumber()
  @IsNotEmpty()
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({ description: 'User ID', example: '1' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ description: 'Order items', type: [OrderItemDto] })
  @IsArray()
  @IsNotEmpty()
  items: OrderItemDto[];

  @ApiProperty({ description: 'Shipping address', example: '123 Main St, City, Country' })
  @IsString()
  @IsNotEmpty()
  shippingAddress: string;

  @ApiProperty({ description: 'Order notes', example: 'Please deliver in the morning' })
  @IsString()
  @IsOptional()
  notes?: string;
} 