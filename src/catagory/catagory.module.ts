import { Module } from '@nestjs/common';
import { CatagoryService } from './catagory.service';
import { CatagoryController } from './catagory.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [CatagoryService, PrismaService],
  controllers: [CatagoryController],
})
export class CatagoryModule {}
