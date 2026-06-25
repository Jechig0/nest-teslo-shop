import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    @ApiProperty({
        description: 'Number of items to return',
        required: false,
        example: 10,
    })
    @IsOptional()
    @IsPositive()
    @Type(() => Number)
    @Min(1, { message: 'Limit must be greater than 0' })
    limit?: number;

    @ApiProperty({
        description: 'Number of items to skip',
        required: false,
        example: 0,
    })
    @IsOptional()
    @Type(() => Number)
    @Min(0, { message: 'Offset must be greater than or equal to 0' })
    offset?: number;
}