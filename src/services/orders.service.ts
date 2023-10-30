import {
	Inject,
	Injectable,
	NotFoundException,
	Scope,
	ForbiddenException
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderDto, OrderItemDto, OrderMain } from 'src/entities/order.entity';
import { IRequest } from 'src/interfaces';
import { Repository } from 'typeorm';
import { OrderItemsService } from './order-items.service';


@Injectable({ scope: Scope.REQUEST })
export class OrdersService {
  constructor(
    @InjectRepository(OrderMain) private orderRepository: Repository<OrderMain>,
		@Inject(REQUEST) private readonly request: IRequest,
		private orderItemsService: OrderItemsService
  ) {}

	async list(): Promise<OrderMain[]> {
		return await this.orderRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				items: true
			},
			
		});
	}

	async single(id: number): Promise<OrderMain> {
		return await this.orderRepository.findOne({
			where: {
				id,
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				items: true
			}
		})
	}

	async create(body: OrderDto): Promise<OrderMain> {
		return await this.orderRepository.save({
			...this.calcOrderAmount(body),
			organization: this.request.user.organization,
		});
	}

	async update(id, body: OrderDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderRepository.update(id, this.calcOrderAmount(body));
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderRepository.delete(id);
	}

	async addOrderItem(orderId: number, body: OrderItemDto) {
		const order = await this.single(orderId);

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		const orderItem = await this.orderItemsService.create(body);
		order.items = [...order.items, orderItem];
		return this.orderRepository.save(this.calcOrderAmount(order));
  }

	async removeOrderItem(orderId: number, orderItemId: number) {
    	const order = await this.single(orderId);
		const item = await this.orderItemsService.single(orderItemId);

		if (!order) {
			throw new NotFoundException('Order not found');
		}

		if (!item) {
			throw new NotFoundException('Order Item not found');
		}

		if (order.items.find(i => i.id == orderItemId) === undefined) {
			throw new ForbiddenException("Order Item not found in the section")
		}

		order.items = order.items.filter(i => i.id !== item.id)
    	return this.orderRepository.save(this.calcOrderAmount(order));
	}

	calcOrderAmount(item: OrderDto): OrderDto {
		const items = item.items.map((item) => this.orderItemsService.calcOrderItem(item))
		item.total = items.reduce((n, {total}) => n + total, 0)
		return item;
	}
}