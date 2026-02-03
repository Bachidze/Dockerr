import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(@InjectModel("post") private PostModel:Model<Post>){}
  create(data) {
    return this.PostModel.create(data)
  }

  findAll() {
    return this.PostModel.find().lean()
  }

  findOne(id: any) {
    return this.PostModel.findById(id).lean()
  }

  update(id: string, data) {
    return this.PostModel.findByIdAndUpdate(id,data,{new:true}).lean()
  }

}
