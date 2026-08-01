import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type GroupDocument = HydratedDocument<Group>;

@Schema({
  timestamps: true,
})
export class Group {

  @Prop({
    required: true,
    unique: true,
  })
  name!: string;

  @Prop({
    type: [{
      type: Types.ObjectId,
      ref: 'User',
    }],
    default: [],
  })
  admins!: Types.ObjectId[];

  @Prop({
    type: [{
      type: Types.ObjectId,
      ref: 'User',
    }],
    default: [],
  })
  members!: Types.ObjectId[];

  @Prop({
    default: true,
  })
  allowPosts!: boolean;
}

export const GroupSchema =
SchemaFactory.createForClass(Group);