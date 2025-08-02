import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersClient;
    constructor(usersClient: ClientProxy);
    create(createUserDto: CreateUserDto): Promise<import("rxjs").Observable<any>>;
    findAll(): Promise<import("rxjs").Observable<any>>;
    findOne(id: string): Promise<import("rxjs").Observable<any>>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<import("rxjs").Observable<any>>;
    remove(id: string): Promise<import("rxjs").Observable<any>>;
}
