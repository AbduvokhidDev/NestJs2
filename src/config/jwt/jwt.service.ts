import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestjsJwtService } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwt.type.js';

@Injectable()
export class JwtService {
  constructor(private readonly jwt: NestjsJwtService) { }
  generateToken(data: JwtPayload): string {
    return this.jwt.sign(data)
  }
  verifyToken(token: string): JwtPayload {
    try {
      return this.jwt.verify(token)
    } catch (error) {
      console.log(error)
      throw new UnauthorizedException("token notogri yoki vati tugagan ")
    }
  }
}


