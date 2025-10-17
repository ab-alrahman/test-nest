import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { OrderStatus } from 'src/common/types/enum';
import { User } from 'src/user/schema/user.schema';

export type OrderDocument = HydratedDocument<Order>;

@Schema({ timestamps: true })
export class Order {
    
    @Prop()
    clientName : string

    @Prop({type: mongoose.Schema.Types.ObjectId, ref: 'User'})
    user : User

    @Prop({enum : OrderStatus , default : OrderStatus.PENDING})
    status : OrderStatus

}

export const OrderSchema = SchemaFactory.createForClass(Order);
