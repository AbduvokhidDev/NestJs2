import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from "bcrypt";
import { DatabaseService } from '../../config/database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';


@Injectable()
export class AuthService {
  constructor(private readonly prisma: DatabaseService) { }
  async login(data: LoginDto) {
    const { email, password } = data
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("you must  register now")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)
      if (!isValid)
        throw new NotFoundException("you must register")
      return user
    } else {
      throw new NotFoundException('cant connect to google !?')
    }
  }
  async register(data: RegisterDto) {
    const { email, password, name } = data
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (user) throw new ConflictException("user not found")
    if (!password)
      throw new NotFoundException("send your password")
    let hash = await bcrypt.hash(password, 10)
    await this.prisma.user.create({
      data: { name, email, password: hash }
    })
    return { success: true, message: "yaratildi" }

  }
}

