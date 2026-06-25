import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProductImage } from "./product-image.entity";
import { User } from "src/auth/entities/user.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({ name: 'products'})
export class Product {

    @ApiProperty({
        example: 'b3c9f8e0-1a2b-4c3d-9e0f-1a2b3c4d5e6f',
        description: 'Product ID',
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiProperty({
        example: 'Product Title',
        description: 'Product title',
        uniqueItems: true
    })
    @Column('text', {
        unique: true
    })
    title!: string
    ;
    @ApiProperty({
        example: 0,
        description: 'Product price'
    })
    @Column('float', {
        default: 0
    })
    price!: number;

    @ApiProperty({
        example: 'Product description',
        description: 'Product description',
        nullable: true
    })
    @Column('text', {
        nullable: true
    })
    description?: string;

    @ApiProperty({
        example: 'product-title',
        description: 'Product slug',
        uniqueItems: true
    })
    @Column({
        type: 'text',
        unique: true,
    })
    slug!: string;

    @ApiProperty({
        example: 0,
        description: 'Product stock'
    })
    @Column('int', {
        default: 0
    })
    stock!: number;

    @ApiProperty({
        example: ['S', 'M', 'L'],
        description: 'Available sizes for the product'
    })
    @Column('text', {
        array: true
    })
    sizes?: string[];

    @ApiProperty({
        example: 'unisex',
        description: 'Product gender'
    })
    @Column('text')
    gender?: string

    @ApiProperty({
        example: ['tag1', 'tag2'],
        description: 'Product tags'
    })
    @Column('text', {
        array: true,
        default: []
    })
    tags?: string[];

    @ApiProperty({
        example: ['image1.jpg', 'image2.jpg'],
        description: 'Product images'
    })
    @OneToMany(() => ProductImage, (productImage) => productImage.product, { cascade: true, eager:true })
    images?: ProductImage[];

    @ManyToOne(() => User, (user) => user.products, { eager: true })
    user?: User;

    @BeforeInsert()
    checkSlugInsert() {
        if (!this.slug) {
            this.slug = this.title
        }
        this.slug = this.slug
            .toLowerCase()
            .replaceAll(/ /g, '_')
            .replaceAll(/'/g, '');
    }

    @BeforeUpdate()
    checkSlugUpdate() {
        this.slug = this.title
            .toLowerCase()
            .replaceAll(/ /g, '_')
            .replaceAll(/'/g, '');
    }
}
