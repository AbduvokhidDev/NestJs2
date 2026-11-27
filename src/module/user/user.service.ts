import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto.js';

@Injectable()
export class UserService {
  constructor() { }
  getUser() {
    return "users"
  }
  getone() {
    return "one user"
  }
  postUser(data: CreateUserDto) {
    console.log(data)
    return "post"
  }
  deleteUser() {
    return "DELETE"
  }

}
