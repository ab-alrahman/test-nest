import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { OrdersGateway } from './order.gateway';
import { Order } from '../schema/order.schema';

@Injectable()
export class OrderEventsListener {
    constructor(private ordersGateway: OrdersGateway) {}

    @OnEvent('order.status.updated')
    handleOrderStatusUpdated(order: Order) {
        this.ordersGateway.broadcastStatusUpdate(order);
    }

    @OnEvent('order.created')
    handleOrderCreated(order: Order) {
        this.ordersGateway.broadcastOrderCreated(order);
    }
}
