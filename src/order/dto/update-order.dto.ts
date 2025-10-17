import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { OrderStatus } from "src/common/types/enum";

export class UpdateOrderDto {
    
    @IsArray()
    @IsNotEmpty()
    @IsOptional()
    items : string []
    
    @IsOptional()
    @IsNumber()
    total : number
}

export class UpdateStatusOrderDto {
    @IsEnum(OrderStatus)
    status ?: OrderStatus
}