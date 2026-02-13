import { Document, Schema, model } from "mongoose";

export interface IPermission extends Document {
  name: string;
  code: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const permissionSchema = new Schema<IPermission>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    description: {
      type: String
    }
  },
  { timestamps: true }
);

permissionSchema.index({ code: 1 });

export const Permission = model<IPermission>(
  "Permission",
  permissionSchema
);
