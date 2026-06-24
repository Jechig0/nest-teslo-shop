import { Injectable } from '@nestjs/common';
import { ProductsService } from 'src/products/products.service';
import { initialData } from './data/seed-data';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {

  constructor(
    private readonly productsService: ProductsService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  async runSeed() {

    await this.deleteTables();
    const adminUser = await this.insertUsers();
    await this.insertProducts(adminUser);

    return "SEED EXECUTED";
  }

  private async deleteTables() {
    await this.productsService.deleteAllProducts();
  
    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder
      .delete()
      .where({})
      .execute();
  }

  private async insertUsers() {
    const seedUsers = initialData.users;
    const users : User[] = [];

    for (const seedUser of seedUsers) {
      const user = this.userRepository.create({
        ...seedUser,
        password: await bcrypt.hash(seedUser.password, 10)
      });
      users.push(user);
    }

    const dbUsers= await this.userRepository.save(users);

    return dbUsers[0];
  }

  private async insertProducts(adminUser: User){
    await this.productsService.deleteAllProducts();

    const seedProducts = initialData.products;

    const insertPromises = seedProducts.map(product =>
      this.productsService.create(product, adminUser)
    );
    await Promise.all(insertPromises);
    return true;
  }
}
