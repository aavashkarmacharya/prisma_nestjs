import { Body, Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';

@Controller('authentication')
export class AuthenticationController {
  constructor(private readonly authservice: AuthenticationService) {}
  @Get('getuserbyid/:id')
  async getuserbyid(@Param('id', ParseIntPipe) id: number) {
    return await this.authservice.getuserbyid(id);
  }
}
