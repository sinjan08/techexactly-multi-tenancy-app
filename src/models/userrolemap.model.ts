import { Document, Schema, Types, model } from "mongoose";

export interface IUserRoleMap extends Document {
  tenantId: Types.ObjectId;
  userId: Types.ObjectId;
  roleId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const userRoleMapSchema = new Schema<IUserRoleMap>(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    roleId: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

userRoleMapSchema.index(
  { tenantId: 1, userId: 1, roleId: 1 },
  { unique: true }
);

export const UserRoleMap = model<IUserRoleMap>(
  "UserRoleMap",
  userRoleMapSchema
);
