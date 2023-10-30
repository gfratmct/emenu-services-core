import {
	Inject,
	Injectable,
	NotFoundException,
	Scope
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderItem, OrderItemDto } from 'src/entities/order.entity';
import { IRequest } from 'src/interfaces';
import { Repository } from 'typeorm';


@Injectable({ scope: Scope.REQUEST })
export class OrderItemsService {
  constructor(
    @InjectRepository(OrderItem) private orderItemRepository: Repository<OrderItem>,
		@Inject(REQUEST) private readonly request: IRequest,
  ) {}

	async list(): Promise<OrderItem[]> {
		return await this.orderItemRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				products: true,
				orders: true
			}
		});
	}

	async single(id: number): Promise<OrderItem> {
		return await this.orderItemRepository.findOne({
			where: {
				id,
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				products: true,
				orders: true
			}
		})
	}

	async create(body: OrderItemDto): Promise<OrderItem> {
		const data = this.calcOrderItem(body);
		return await this.orderItemRepository.save({
			...data,
			organization: this.request.user.organization,
		});
	}

	async update(id, body: OrderItemDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');

		const data = this.calcOrderItem(body);
		return await this.orderItemRepository.update(id, data);
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderItemRepository.delete(id);
	}

	calcOrderItem(item: OrderItemDto): OrderItemDto {
		let totalAmountProducts = item.products.reduce((n, {price}) => n + price, 0)
		let amountOrderItem = item.quantity * totalAmountProducts;
		let fee = amountOrderItem * item.fee / 100;
		let discount = amountOrderItem * item.discount / 100;
		
		item.amount = amountOrderItem;
		item.total = item.amount + fee - discount;

		return item;
	}
}