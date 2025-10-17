import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CurrentUser } from 'src/common/decorator/current-user.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { JwtPayloadType } from 'src/common/types/type';
import { UpdateStatusOrderDto } from './dto/update-order.dto';
import { ApiKeyGuard } from 'src/common/guards/api-key.guard';

@Controller('api/order')
@UseGuards(ApiKeyGuard)
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @UseGuards(AuthGuard)
  createOrder(@CurrentUser() payload : JwtPayloadType){
    return this.orderService.createOrder(payload.id)
  }

  @Get()
  @UseGuards(AuthGuard)
  getOrders (){
    return this.orderService.getOrders()
  }

  @Get('/:orderId')
  @UseGuards(AuthGuard)
  getOrderById (@Param('orderId') orderId : string){
    return this.orderService.getOrderById(orderId)
  }

  @Patch('/status/:orderId')
  @UseGuards(AuthGuard)
  updateStatusOrder (@Param('orderId') orderId : string , @Body() updateOrderDto : UpdateStatusOrderDto){
    return this.orderService.updateStatusOrder(orderId , updateOrderDto)
  }

  @Delete('/:orderId')
  @UseGuards(AuthGuard)
  removeOrder (@Param('orderId') orderId : string){
    return this.orderService.removeOrder(orderId)
  }
}
