import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product, ProductImage } from './entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [
    TypeOrmModule.forFeature([Product, ProductImage]), // Import the Product entity for TypeORM
    AuthModule, // Import the AuthModule for authentication
  ],
  exports: [ProductsService, TypeOrmModule] // Export the ProductsService and TypeOrmModule for use in other modules
})
export class ProductsModule {}
