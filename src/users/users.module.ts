import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { ImageKitModule } from '../imagekit/imagekit.module';

import {
  User,
  UserSchema,
} from './schemas/user.schema';


@Module({

imports:[
  ImageKitModule,

  MongooseModule.forFeature([
    {
      name: User.name,
      schema: UserSchema,
    },
  ]),
],
controllers:[
  UsersController
],


providers:[
  UsersService
],


exports:[
  UsersService


  
]



})
export class UsersModule {}