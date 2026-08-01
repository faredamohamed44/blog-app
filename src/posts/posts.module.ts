import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

import { Post, PostSchema } from './schemas/post.schema';

import { GroupsModule } from '../groups/groups.module';
import { ImageKitModule } from '../imagekit/imagekit.module';


@Module({

  imports: [
  ImageKitModule,

  MongooseModule.forFeature([
    {
      name: Post.name,
      schema: PostSchema,
    },
  ]),

    GroupsModule,
  ],


  controllers: [
    PostsController,
  ],


  providers: [
    PostsService,
  ],


  exports:[
    PostsService,
  ],

})
export class PostsModule {}