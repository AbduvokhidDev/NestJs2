import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../config/database/database.service.js';
import { CreateUserDto } from './dto/create.user.dto.js';


@Injectable()
export class UserService {
  constructor(private readonly prisma: DatabaseService) { }
  getUser() {
    const data = this.prisma.user.findMany({})
    return data
  }
  getone() {
    return "one user"
  }
  postUser(data: CreateUserDto) {
    return data

  }
  deleteUser() {
    return "DELETE"
  }

}
