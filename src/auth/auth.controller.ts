import { Controller, Post, Body, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginUserDto } from './dto';
import { ValidRoles } from './interfaces';
import { Auth, GetUser } from './decorators';
import { User } from './entities/user.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @Post('login')
  loginUser(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @Get('check-status')
  checkAuthStatus(@GetUser() user: User) {
    return this.authService.checkAuthStatus(user);
  }

  @Get('private')
  @Auth()
  testingPrivateRoute() {
    return {
      ok: true,
      message: 'Hola mundo private'
    }
  }

  @Get('private2')
  @Auth(ValidRoles.admin, ValidRoles.superUser)
  privateRoute2( @GetUser() user: User ) {
    return {
      ok: true,
      user
    }
  }
}