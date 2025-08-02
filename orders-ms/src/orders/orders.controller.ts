import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller()
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @MessagePattern({ cmd: 'create_order' })
  create(@Payload() dto: CreateOrderDto) {
    return this.service.create(dto);
  }

  @MessagePattern({ cmd: 'get_all_orders' })
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern({ cmd: 'get_order_by_id' })
  findOne(@Payload() data: { id: string }) {
    const id = parseInt(data.id, 10);
    if (isNaN(id)) {
      return { success: false, message: 'Invalid ID' };
    }
    return this.service.findOne(id);
  }
}

