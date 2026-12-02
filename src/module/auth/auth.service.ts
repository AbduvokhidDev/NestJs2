import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from "bcrypt";
import { DatabaseService } from '../../config/database/database.service.js';
import { JwtService } from '../../config/jwt/jwt.service.js';
import { UserRole } from '../../config/types/userRole.type.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';



@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: DatabaseService,
    private readonly jwt: JwtService) { }

  async login(data: LoginDto) {
    const { email, password } = data
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new NotFoundException("you must  register now")

    if (user.password) {
      const isValid = await bcrypt.compare(password, user.password)
      if (!isValid)
        throw new NotFoundException("you must register")
      const token = this.jwt.generateToken({ id: user.id, name: user.name, role: user.role as UserRole })
      console.log(token)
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
    const user2 = await this.prisma.user.create({
      data: { name, email, password: hash }
    })

    const token = this.jwt.generateToken({ id: user2.id, name: user2.name, role: user2.role as UserRole })

    return { success: true, message: "yaratildi", token }

  }
}

