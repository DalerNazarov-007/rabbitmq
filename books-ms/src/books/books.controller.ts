import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller()
export class BooksController {
  constructor(private readonly service: BooksService) {}

  @MessagePattern({ cmd: 'create_book' })
  create(@Payload() dto: CreateBookDto) {
    return this.service.create(dto);
  }

  @MessagePattern({ cmd: 'get_all_books' })
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern({ cmd: 'get_book_by_id' })
  findOne(@Payload() data: { id: string }) {
    return this.service.findOne(data.id);
  }

  @MessagePattern({ cmd: 'update_book' })
  update(@Payload() data: { id: string; dto: UpdateBookDto }) {
    return this.service.update(data.id, data.dto);
  }

  @MessagePattern({ cmd: 'delete_book' })
  remove(@Payload() data: { id: string }) {
    return this.service.remove(data.id);
  }

  @MessagePattern({ cmd: 'update_stock' })
  updateStock(@Payload() data: { id: string; quantity: number }) {
    return this.service.updateStock(data.id, data.quantity);
  }
} 