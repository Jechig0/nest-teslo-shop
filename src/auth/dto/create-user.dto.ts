import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator"

export class CreateUserDto {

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

    @ApiProperty({
        description: 'The full name of the user',
        example: 'John Doe',
    })
    @IsString()
    @MinLength(1)
    fullName!: string;
}
