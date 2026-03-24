import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly PrismaService: PrismaService) {}
  registeruser(RegisterUserDto: Prisma.userCreateInput) {
    return this.PrismaService.user.create({
      data: RegisterUserDto,
      include: {
        items: true,
      },
    });
  }
  updateuser(UpdateUserDto: Prisma.userCreateInput, id: number) {
    return this.PrismaService.user.update({
      where: {
        id: id,
      },
      data: UpdateUserDto,
    });
  }
}
