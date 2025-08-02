import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private books: (CreateBookDto & { id: string; stock: number; createdAt: Date; updatedAt: Date })[] = [];
  private idCounter = 1;

  async create(dto: CreateBookDto) {
    const book = {
      id: this.idCounter.toString(),
      ...dto,
      stock: 10,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.books.push(book);
    this.idCounter++;
    
    return { success: true, message: 'Book created', data: book };
  }

  async findAll() {
    return { success: true, data: this.books };
  }

  async findOne(id: string) {
    const book = this.books.find(b => b.id === id);
    if (!book) throw new NotFoundException('Book not found');
    return { success: true, data: book };
  }

  async update(id: string, dto: UpdateBookDto) {
    const bookIndex = this.books.findIndex(b => b.id === id);
    if (bookIndex === -1) throw new NotFoundException('Book not found');
    
    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...dto,
      updatedAt: new Date(),
    };
    
    return { success: true, message: 'Book updated', data: this.books[bookIndex] };
  }

  async remove(id: string) {
    const bookIndex = this.books.findIndex(b => b.id === id);
    if (bookIndex === -1) throw new NotFoundException('Book not found');
    
    const removedBook = this.books.splice(bookIndex, 1)[0];
    return { success: true, message: 'Book deleted', data: removedBook };
  }

  async updateStock(id: string, quantity: number) {
    const book = this.books.find(b => b.id === id);
    if (!book) throw new NotFoundException('Book not found');
    
    book.stock += quantity;
    book.updatedAt = new Date();
    
    return { success: true, message: 'Stock updated', data: book };
  }
} 