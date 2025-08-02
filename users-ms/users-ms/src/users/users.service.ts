import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  create(createUserDto: CreateUserDto) {
    return { success: true, message: 'User created', data: createUserDto };
  }

  findAll() {
    return { success: true, message: 'All users retrieved', data: [] };
  }

  findOne(id: number) {
    return { success: true, message: `User ${id} retrieved`, data: { id } };
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return { success: true, message: `User ${id} updated`, data: { id, ...updateUserDto } };
  }

  remove(id: number) {
    return { success: true, message: `User ${id} deleted` };
  }
}
