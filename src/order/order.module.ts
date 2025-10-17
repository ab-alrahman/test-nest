import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from './schema/order.schema';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { OrdersGateway } from './notifications/order.gateway';
import { OrderEventsListener } from './notifications/order-events.listener';

@Module({
  imports: [MongooseModule.forFeature([{name : Order.name , schema : OrderSchema}]),UserModule,JwtModule],
  controllers: [OrderController],
  providers: [OrderService, OrdersGateway, OrderEventsListener],
})
export class OrderModule {}
