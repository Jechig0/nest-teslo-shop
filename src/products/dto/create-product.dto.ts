import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

export class CreateProductDto {
    @ApiProperty({
        description: 'The title of the product',
        example: 'Nike Air Max 90',
    })
    @IsString()
    @MinLength(1)
    title!: string;

    @ApiProperty({
        description: 'The price of the product',
        example: 99.99,
    })
    @IsNumber()
    @IsPositive()
    @IsOptional()
    price?: number;

    @ApiProperty({
        description: 'The description of the product',
        example: 'A comfortable and stylish sneaker',
        required: false,
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        description: 'The slug of the product',
        example: 'nike-air-max-90',
        required: false,
    })

    @IsString()
    @IsOptional()
    slug?: string;

    @ApiProperty({
        description: 'The stock of the product',
        example: 10,
        required: false,
    })
    @IsInt()
    @IsPositive()
    @IsOptional()
    stock?: number;

    @ApiProperty({
        description: 'The available sizes of the product',
        example: ['S', 'M', 'L', 'XL'],
    })
    @IsString({ each: true })
    @IsArray()
    sizes!: string[];

    @ApiProperty({
        description: 'The gender category of the product',
        example: 'men',
    })
    @IsIn(['men', 'women', 'unisex', 'kid'])
    gender!: string;

    @ApiProperty({
        description: 'The tags associated with the product',
        example: ['sneaker', 'running', 'sport'],
        required: false,
    })
    @IsString({ each: true })
    @IsArray()
    @IsOptional()
    tags?: string[];

    @ApiProperty({
        description: 'The images of the product',
        example: ['image1.jpg', 'image2.jpg'],
        required: false,
    })
    @IsString({ each: true })
    @IsArray()
    @IsOptional()
    images?: string[];
}
