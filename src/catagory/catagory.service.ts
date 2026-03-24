import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import catagoryOutput from './catagory.dto';

@Injectable()
export class CatagoryService {
  constructor(private readonly PrismaService: PrismaService) {}
  async CreateCatagory(
    dto: Prisma.catagoryCreateInput,
  ): Promise<catagoryOutput> {
    return await this.PrismaService.catagory.create({
      data: dto,
      include: {
        items: true,
      },
    });
  }
}
