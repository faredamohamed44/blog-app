import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';

import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';


@Controller('groups')
export class GroupsController {

  constructor(
    private readonly groupsService: GroupsService,
  ) {}


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin','superAdmin')
  @Post()
  create(
    @Body() body: CreateGroupDto,
  ) {
    return this.groupsService.create(body);
  }


  @Get()
  findAll() {
    return this.groupsService.findAll();
  }


  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.groupsService.findById(id);
  }


  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.groupsService.update(id, body);
  }


  @Delete(':id')
  delete(
    @Param('id') id: string,
  ) {
    return this.groupsService.delete(id);
  }



  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin','superAdmin')
  @Post(':groupId/members/:userId')
  addMember(
    @Param('groupId') groupId: string,
    @Param('userId') userId: string,
    @Req() req,
  ) {

    return this.groupsService.addMember(
      groupId,
      userId,
      req.user,
    );

  }



  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin','superAdmin')
  @Delete(':groupId/members/:userId')
  removeMember(
    @Param('groupId') groupId: string,
    @Param('userId') userId: string,
  ) {

    return this.groupsService.removeMember(
      groupId,
      userId,
    );

  }

}