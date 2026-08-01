import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Post } from './schemas/post.schema';
import { GroupsService } from '../groups/groups.service';


@Injectable()
export class PostsService {

  constructor(

    @InjectModel(Post.name)
    private readonly postModel: Model<Post>,

    private readonly groupsService: GroupsService,

  ) {}


  async create(
    data: any,
    user: any,
  ) {

    // لو البوست داخل Group
    if (data.group) {

      const allowed =
        await this.groupsService.canUserPost(
          data.group,
          user.userId,
          user.role,
        );


      if (!allowed) {

        throw new ForbiddenException(
          'You are not allowed to post in this group',
        );

      }
    }


    return this.postModel.create(data);
  }



  findAll() {

    return this.postModel
      .find()
      .populate('author')
      .populate('group');

  }



  findById(id: string) {

    return this.postModel
      .findById(id)
      .populate('author')
      .populate('group');

  }



  async updatePost(
    id: string,
    user: any,
    data: any,
  ) {

    const post =
      await this.postModel.findById(id);


    if (!post) {

      throw new NotFoundException(
        'Post not found',
      );

    }


    if (
      post.author.toString() !== user.userId &&
      user.role !== 'superAdmin'
    ) {

      throw new ForbiddenException(
        'You can only edit your own posts',
      );

    }


    return this.postModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      },
    );

  }



  async deletePost(
    id: string,
    user: any,
  ) {

    const post =
      await this.postModel.findById(id);


    if (!post) {

      throw new NotFoundException(
        'Post not found',
      );

    }


    if (
      post.author.toString() !== user.userId &&
      user.role !== 'superAdmin'
    ) {

      throw new ForbiddenException(
        'You can only delete your own posts',
      );

    }


    return this.postModel.findByIdAndDelete(id);

  }



  // لو محتاجة CRUD عادي
  update(
    id: string,
    data: any,
  ) {

    return this.postModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      },
    );

  }



  delete(id: string) {

    return this.postModel.findByIdAndDelete(id);

  }

}