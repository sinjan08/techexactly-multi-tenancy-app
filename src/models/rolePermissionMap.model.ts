import { Document, Schema, Types, model } from "mongoose";

export interface IRolePermissionMap extends Document {
  roleId: Types.ObjectId;
  permissionId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const rolePermissionMapSchema = new Schema<IRolePermissionMap>(
  {
    roleId: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
      index: true
    },

    permissionId: {
      type: Schema.Types.ObjectId,
      ref: "Permission",
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

rolePermissionMapSchema.index(
  { roleId: 1, permissionId: 1 },
  { unique: true }
);

export const RolePermissionMap = model<IRolePermissionMap>(
  "RolePermissionMap",
  rolePermissionMapSchema
);
