import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto.js';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {
  }
  @Get("users")
  getallUsers(): string {
    return this.service.getUser()
  }
  @Get("one/:id")
  getOne(): string {
    return this.service.getone()
  }
  @Post("post")
  postUser(@Body() body: CreateUserDto): string {
    return this.service.postUser(body)
  }
  @Delete("delete/:id")
  deleteUser(): string {
    return this.service.deleteUser()
  }


}
