import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schema/order.schema';
import { UserService } from 'src/user/user.service';
import { UpdateStatusOrderDto } from './dto/update-order.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Cache } from 'cache-manager';

@Injectable()
export class OrderService {
    constructor(@InjectModel(Order.name)
        private readonly orderModel : Model<Order>,
        private readonly userModel : UserService, 
        private eventEmitter: EventEmitter2,
        @Inject('CACHE_MANAGER') private cacheManager : Cache
    ){}

    async createOrder (userId : string){
        const user = await this.userModel.findOneUser(userId)
        if (!user) throw new HttpException('User Not Found' , HttpStatus.NOT_FOUND)
        const newOrder = await this.orderModel.create({
            clientName : user.user.name,
        })
        this.eventEmitter.emit('order.created', newOrder.toObject());
        return {
            success : true ,
            order : newOrder
        }
    }

    async getOrders (){
        const cacheData = await this.cacheManager.get('Orders')
        if (cacheData) return cacheData
        const orders = await this.orderModel.find().lean().exec()
        await this.cacheManager.set('Orders' , orders)
        return {
            success : true ,
            orders : orders
        }
    }

    async getOrderById (id : string){
        const order = await this.orderModel.findById(id).lean().exec()
        if (!order) throw new HttpException('Order Not Found' , HttpStatus.NOT_FOUND)
        return {
            success : true,
            order : order
        }
    }

    async removeOrder (id : string){
        const order = await this.orderModel.findById(id)
        if (!order) throw new HttpException('Order Not Found' , HttpStatus.NOT_FOUND)
        
        await this.orderModel.findByIdAndDelete(id)
        return {
            success : true,
            message : 'Order has been deleted'
        }
    }

    async updateStatusOrder(id : string , updateOrderDto : UpdateStatusOrderDto ){
        const order = await this.orderModel.findById(id)
        if (!order) throw new HttpException('Order Not Found' , HttpStatus.NOT_FOUND)
        
        const orderUpdate = await this.orderModel.findByIdAndUpdate(id , {
            status : updateOrderDto.status
        },{new : true})

        if (orderUpdate) {
            this.eventEmitter.emit('order.status.updated', orderUpdate);
        }
        return {
            success : true,
            order : orderUpdate
        }
    }
}
