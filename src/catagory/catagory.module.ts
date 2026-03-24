import { Module } from '@nestjs/common';
import { CatagoryService } from './catagory.service';
import { CatagoryController } from './catagory.controller';

@Module({
  providers: [CatagoryService],
  controllers: [CatagoryController],
})
export class CatagoryModule {}
