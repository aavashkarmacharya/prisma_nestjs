import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { CatagoryModule } from './catagory/catagory.module';
import { AuthenticationModule } from './authentication/authentication.module';
import { AuthenticationController } from './authentication/authentication.controller';

@Module({
  imports: [PrismaModule, UserModule, CatagoryModule, AuthenticationModule],
  controllers: [AppController, AuthenticationController],
  providers: [AppService],
})
export class AppModule {}
