import { Injectable } from '@nestjs/common';
import { NewOrderDto } from './dto/new-order-dto';

@Injectable()
export class OrdersService {
  private orders: NewOrderDto[] = [];

  async createOrder(order: NewOrderDto): Promise<any> {
    this.orders.push(order);
    return order;
  }
}
