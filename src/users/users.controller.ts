import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Request,
} from '@nestjs/common';

import {
  FileInterceptor,
} from '@nestjs/platform-express';


import { UsersService } from './users.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';


@Controller('users')
export class UsersController {

  constructor(
    private readonly usersService: UsersService,
  ) {}



  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superAdmin')
  @Get()
  findAll() {
    return this.usersService.findAll();
  }



  @Post()
  create(
    @Body() body: any,
  ) {
    return this.usersService.create(body);
  }



  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.usersService.findById(id);
  }



  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.usersService.update(id, body);
  }



  @Delete(':id')
  delete(
    @Param('id') id: string,
  ) {
    return this.usersService.delete(id);
  }




  // Upload User Profile Image

  @UseGuards(JwtAuthGuard)

  @Patch('profile-image')

  @UseInterceptors(
    FileInterceptor('image')
  )

  uploadProfileImage(
    @UploadedFile() file,
    @Request() req,
  ) {

    return this.usersService.uploadProfileImage(
      req.user.userId,
      file,
    );

  }

}