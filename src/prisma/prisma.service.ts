import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
    if (this.$connect != null) {
      console.log('connected to database!');
    } else {
      console.log('error connecting to database!');
    }
  }
}
