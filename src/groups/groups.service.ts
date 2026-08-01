import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
} from 'mongoose';

import { Group } from './schemas/group.schema';


@Injectable()
export class GroupsService {


  constructor(
    @InjectModel(Group.name)
    private readonly groupModel: Model<Group>,
  ) {}



  async canUserPost(
    groupId: string,
    userId: string,
    role: string,
  ) {

    if(role === 'superAdmin'){
      return true;
    }


    const group =
      await this.groupModel.findById(groupId);


    if(!group){
      return false;
    }


    const isAdmin =
      group.admins.some(
        id => id.toString() === userId
      );


    if(isAdmin){
      return true;
    }


    const isMember =
      group.members.some(
        id => id.toString() === userId
      );


    return isMember;

  }





  async addMember(
    groupId: string,
    userId: string,
    user:any,
  ){

    const group =
      await this.groupModel.findById(groupId);


    if(!group){
      throw new NotFoundException(
        'Group not found'
      );
    }


    if(
      user.role !== 'admin' &&
      user.role !== 'superAdmin'
    ){

      throw new ForbiddenException(
        'Only admins can add members'
      );

    }



    const exists =
      group.members.some(
        id => id.toString() === userId
      );


    if(!exists){

      group.members.push(
        new Types.ObjectId(userId)
      );

    }


    return group.save();

  }





  async removeMember(
    groupId:string,
    userId:string,
  ){

    const group =
      await this.groupModel.findById(groupId);


    if(!group){

      throw new NotFoundException(
        'Group not found'
      );

    }


    group.members =
      group.members.filter(
        id => id.toString() !== userId
      );


    return group.save();

  }




  create(data:any){

    return this.groupModel.create(data);

  }



  findAll(){

    return this.groupModel
      .find()
      .populate('admins')
      .populate('members');

  }



  findById(id:string){

    return this.groupModel
      .findById(id)
      .populate('admins')
      .populate('members');

  }



  update(
    id:string,
    data:any,
  ){

    return this.groupModel.findByIdAndUpdate(
      id,
      data,
      {
        new:true,
      },
    );

  }



  delete(id:string){

    return this.groupModel.findByIdAndDelete(id);

  }

}