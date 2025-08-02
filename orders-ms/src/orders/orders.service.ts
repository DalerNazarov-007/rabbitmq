import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { CreateOrderDto } from './dto/create-order.dto';
import { firstValueFrom } from 'rxjs';
import { Order } from './entity/order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private repo: Repository<Order>,
    @Inject('PRODUCT_SERVICE') private productClient: ClientProxy,
    @Inject('PAYMENT_SERVICE') private paymentClient: ClientProxy
  ) {}

  async create(dto: CreateOrderDto) {
    const product = await firstValueFrom(
      this.productClient.send({ cmd: 'get-product' }, dto.productId)
    );

    if (!product?.data) {
      return { success: false, message: 'Product not found' };
    }

    const amount = product.data.price;

    const payment = await firstValueFrom(
      this.paymentClient.send({ cmd: 'make-payment' }, {
        userId: dto.userId,
        amount,
      })
    );

    if (payment.status !== 'success') {
      const failedOrder = this.repo.create({
        ...dto,
        amount,
        status: 'FAILED',
      });
      await this.repo.save(failedOrder);
      return { success: false, message: 'Payment failed', payment };
    }

    const order = this.repo.create({
      ...dto,
      amount,
      status: 'PAID',
    });
    await this.repo.save(order);

    return { success: true, message: 'Order placed', order };
  }

  async findAll() {
    const orders = await this.repo.find();
    return { success: true, data: orders };
  }

  async findOne(id: number) {
    const order = await this.repo.findOneBy({ id });
    if (!order) return { success: false, message: 'Order not found' };
    return { success: true, data: order };
  }
}
