import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { itemsOutput } from './items.dto';

@Injectable()
export class ItemsService {
  constructor(private readonly prismaService: PrismaService) {}
  async CreateItems(Dto: Prisma.itemsCreateInput): Promise<itemsOutput> {
    return await this.prismaService.items.create({
      data: Dto,
      include: {
        catagory: true,
        PurchasedBy: true,
      },
    });
  }
}
