import { Repository } from 'typeorm';
import { Menu } from 'src/entities/menu.entity';
export declare class MenusService {
    private menuRepository;
    constructor(menuRepository: Repository<Menu>);
}
