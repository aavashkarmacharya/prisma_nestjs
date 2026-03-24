import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { user } from '@prisma/client';

@Injectable()
export class AuthenticationService {
  constructor(private readonly prismaService: PrismaService) {}
  async getuserbyid(id: number): Promise<user | null> {
    const user = await this.prismaService.user.findUnique({
      where: {
        id: id,
      },
    });
    if (!user) {
      console.log('no user with this id exits!!');
      return null;
    }
    return user;
  }
}
