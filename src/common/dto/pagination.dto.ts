import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    @IsOptional()
    @IsPositive()
    @Type(() => Number)
    @Min(1, { message: 'Limit must be greater than 0' })
    limit?: number;

    @IsOptional()
    @Type(() => Number)
    @Min(0, { message: 'Offset must be greater than or equal to 0' })
    offset?: number;
}