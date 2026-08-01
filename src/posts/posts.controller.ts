import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  Request,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';

import {
  FilesInterceptor,
} from '@nestjs/platform-express';


import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { ImageKitService } from '../imagekit/imagekit.service';



@Controller('posts')
export class PostsController {


  constructor(
    private readonly postsService: PostsService,
    private readonly imageKitService: ImageKitService,
  ) {}



  @UseGuards(JwtAuthGuard)

  @Post()

  @UseInterceptors(
    FilesInterceptor('images', 5)
  )

  async create(

    @UploadedFiles() files,

    @Body() body: CreatePostDto,

    @Request() req,

  ) {


   let images: string[] = [];


if (files && files.length) {

  const uploadedImages: any[] =
    await Promise.all(

      files.map(file =>
        this.imageKitService.uploadFile(
          file,
          'posts',
        )
      )

    );


  images = uploadedImages.map(
    image => image.url
  );

}

    return this.postsService.create(

      {
        ...body,

        images,

        author: req.user.userId,

      },

      req.user,

    );

  }




  @Get()

  findAll() {

    return this.postsService.findAll();

  }




  @Get(':id')

  findOne(
    @Param('id') id: string,
  ) {

    return this.postsService.findById(id);

  }





  @UseGuards(JwtAuthGuard)

  @Patch(':id')

  update(

    @Param('id') id: string,

    @Body() body: any,

    @Request() req,

  ) {

    return this.postsService.updatePost(
      id,
      req.user,
      body,
    );

  }





  @UseGuards(JwtAuthGuard)

  @Delete(':id')

  delete(

    @Param('id') id: string,

    @Request() req,

  ) {

    return this.postsService.deletePost(
      id,
      req.user,
    );

  }


}