import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller('mailer')
export class MailerController {
  @EventPattern('order_created')
  async handlerOrder(order: Record<string, unknown>): Promise<any> {
    console.log('order created: ', order);
  }
}
