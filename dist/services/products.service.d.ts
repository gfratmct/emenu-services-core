import { Repository } from 'typeorm';
import { Product } from 'src/entities/product.entity';
export declare class ProductsService {
    private productRepository;
    constructor(productRepository: Repository<Product>);
}
