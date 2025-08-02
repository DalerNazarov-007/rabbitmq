import { Injectable } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
  async processPayment(dto: CreatePaymentDto) {
    if (dto.amount > 10000) {
      return {
        status: 'failure',
        message: 'Transaction declined: amount too high',
      };
    }
    if (dto.amount < 0) {
      return {
        status: 'failure',
        message: 'Transaction declined: amount too low',
      };
    }

    return {
      status: 'success',
      message: `Charged $${dto.amount} for user #${dto.userId}`,
    };
  }
}
