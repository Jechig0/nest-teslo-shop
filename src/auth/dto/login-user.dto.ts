import { IsString, IsEmail, MinLength, MaxLength, Matches } from "class-validator";
import { ApiProperty } from "node_modules/@nestjs/swagger/dist/decorators/api-property.decorator";

export class LoginUserDto {

        @ApiProperty({
            description: 'The email of the user',
            example: 'user@example.com',
        })
        @IsString()
        @IsEmail()
        email!: string;
        
        @ApiProperty({
            description: 'The password of the user',
            example: 'Password123',
        })
        @IsString()
        @MinLength(6)
        @MaxLength(50)
        @Matches(/(?:(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).*)/, {
            message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
        })
        password!: string;
}
