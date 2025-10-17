import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, UseGuards } from '@nestjs/common';
import { Order } from '../schema/order.schema';
import { ApiKeyGuard } from 'src/common/guards/api-key.guard';

@WebSocketGateway({ cors: true })
@UseGuards(ApiKeyGuard)
@Injectable()
export class OrdersGateway {
    @WebSocketServer()
    server: Server;

    handleConnection(client: Socket) {
        const key = client.handshake.auth?.apiKey || client.handshake.headers['x-api-key'];
        if (key !== process.env.API_KEY) {
            client.emit('error', 'Invalid API Key');
            client.disconnect(true);
        }
    }

    broadcastStatusUpdate(order: Order) {
        this.server.emit('orderStatusUpdate', order);
    }

    broadcastOrderCreated(order: Order) {
        this.server.emit('orderCreated', order);
    }

    @SubscribeMessage('ping')
    handlePing(@ConnectedSocket() client: Socket, @MessageBody() data: any) {
        client.emit('pong', data);
    }
}
