import {
  Body,
  Controller,
  Param,
  //ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { Prisma } from '@prisma/client';

@Controller('user')
export class UserController {
  constructor(private readonly userservice: UserService) {}
  @Post('registeruser')
  registeruser(@Body() RegisterUserDto: Prisma.userCreateInput) {
    return this.userservice.registeruser(RegisterUserDto);
  }
  @Patch('updateuser/:id')
  updateuser(
    @Param('id') id: number,
    @Body() UpdateUserDto: Prisma.userCreateInput,
  ) {
    return this.userservice.updateuser(UpdateUserDto, id);
  }
}
