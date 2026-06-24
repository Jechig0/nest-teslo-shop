import { IsString, IsEmail, MinLength, MaxLength, Matches } from "class-validator";

export class LoginUserDto {

        @IsString()
        @IsEmail()
        email!: string;
        
        @IsString()
        @MinLength(6)
        @MaxLength(50)
        @Matches(/(?:(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).*)/, {
            message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
        })
        password!: string;
}
