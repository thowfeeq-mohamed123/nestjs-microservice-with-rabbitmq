import { PrismaService } from '@app/database';
import { BadRequestException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserPostDto } from './dto/user-post.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(payload: UserPostDto): Promise<void> {
    const user = await this.prismaService.user.findFirst({
      where: { email: payload.email },
    });

    if (user) {
      throw new BadRequestException('Email already exists');
    }
    const password = await bcrypt.hash(payload.password, 10);
    payload.password = password;
    await this.prismaService.user.create({ data: payload });
    return;
  }
}
