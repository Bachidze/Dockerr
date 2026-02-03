import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectModel("user") private UsersModel:Model<User>){}
  create(createUserDto: CreateUserDto) {
    return this.UsersModel.create(createUserDto)
  }

  findAll() {
    return this.UsersModel.find()
  }

  findOne(id: string) {
    return this.UsersModel.findById(id)
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
