import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserPostDto } from './dto/user-post.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(@Body() payload: UserPostDto): Promise<void> {
    await this.usersService.createUser(payload);
  }
}
