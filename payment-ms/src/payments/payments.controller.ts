import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Controller()
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}

  @MessagePattern({ cmd: 'make-payment' })
  process(@Payload() dto: CreatePaymentDto) {
    return this.service.processPayment(dto);
  }
}
