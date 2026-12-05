import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}
  async login(dto: any) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user || user.password !== dto.password) throw new UnauthorizedException('Invalid login');
    return { access_token: this.jwt.sign({ sub: user.id, email: user.email, role: user.role }), user: { id: user.id, name: user.name, role: user.role } };
  }
  async register(dto: any) {
    const user = await this.prisma.user.create({ data: { name: dto.name, email: dto.email, password: dto.password, role: 'PATRON' } });
    return { access_token: this.jwt.sign({ sub: user.id, email: user.email, role: user.role }), user };
  }
}