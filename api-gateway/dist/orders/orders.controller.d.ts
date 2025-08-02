import { ClientProxy } from '@nestjs/microservices';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersController {
    private readonly ordersClient;
    constructor(ordersClient: ClientProxy);
    create(createOrderDto: CreateOrderDto): Promise<import("rxjs").Observable<any>>;
    findAll(): Promise<import("rxjs").Observable<any>>;
    findOne(id: string): Promise<import("rxjs").Observable<any>>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<import("rxjs").Observable<any>>;
    remove(id: string): Promise<import("rxjs").Observable<any>>;
    findByUserId(userId: string): Promise<import("rxjs").Observable<any>>;
}
