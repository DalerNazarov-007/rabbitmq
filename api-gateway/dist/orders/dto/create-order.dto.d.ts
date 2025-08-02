export declare class OrderItemDto {
    bookId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    userId: string;
    items: OrderItemDto[];
    shippingAddress: string;
    notes?: string;
}
