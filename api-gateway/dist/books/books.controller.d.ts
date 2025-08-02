import { ClientProxy } from '@nestjs/microservices';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksClient;
    constructor(booksClient: ClientProxy);
    create(createBookDto: CreateBookDto): Promise<import("rxjs").Observable<any>>;
    findAll(): Promise<import("rxjs").Observable<any>>;
    findOne(id: string): Promise<import("rxjs").Observable<any>>;
    update(id: string, updateBookDto: UpdateBookDto): Promise<import("rxjs").Observable<any>>;
    remove(id: string): Promise<import("rxjs").Observable<any>>;
}
