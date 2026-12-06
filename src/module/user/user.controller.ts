import { Controller, Delete, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../common/auth.guard.js';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {
  }
  @UseGuards(AuthGuard)
  @Get("users")
  getallUsers() {
    return this.service.getUser()
  }
  @UseGuards(AuthGuard)
  @Get("one/:id")
  getOne(): string {
    return this.service.getone()
  }
  @UseGuards(AuthGuard)
  @Delete("delete/:id")
  deleteUser(): string {
    return this.service.deleteUser()
  }


}
