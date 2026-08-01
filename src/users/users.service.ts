import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { User } from './schemas/user.schema';
import { ImageKitService } from '../imagekit/imagekit.service';


@Injectable()
export class UsersService {

  constructor(

    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    private readonly imageKitService: ImageKitService,

  ) {}



  create(data: any) {
    return this.userModel.create(data);
  }



  findAll() {
    return this.userModel.find();
  }



  findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }



  findById(id: string) {
    return this.userModel.findById(id);
  }



  update(
    id: string,
    data: any,
  ) {
    return this.userModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      },
    );
  }



  delete(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }



  async uploadProfileImage(
  userId: string,
  file: any,
) {

  const result: any =
    await this.imageKitService.uploadFile(
      file,
      'users/profile',
    );


  return this.userModel.findByIdAndUpdate(
    userId,
    {
      profileImage: result.url,
    },
    {
      new: true,
    },
  );

}
  }

