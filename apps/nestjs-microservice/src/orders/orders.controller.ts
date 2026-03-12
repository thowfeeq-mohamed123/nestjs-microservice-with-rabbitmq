import { Body, Controller, Inject, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { NewOrderDto } from './dto/new-order-dto';
import { ClientProxy } from '@nestjs/microservices';

@Controller('orders')
export class OrdersController {
  constructor(
    private orderService: OrdersService,
    @Inject('NOTIFICATION_SERVICE') private readonly client: ClientProxy,
  ) {}

  @Post()
  async createOrder(@Body() order: NewOrderDto): Promise<any> {
    const orderInfo = await this.orderService.createOrder(order);
    this.client.emit('order_created', order);
    return orderInfo;
  }
}
