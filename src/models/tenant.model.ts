import { Document, Schema, model } from "mongoose";

export interface ITenant extends Document {
  name: string;
  email: string;
  phone?: string;
  logo?: string;

  isActive: boolean;
  isDeleted: boolean;
  deletedAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const tenantSchema = new Schema<ITenant>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },

    phone: {
      type: String,
      sparse: true,
      unique: true
    },

    logo: {
      type: String
    },

    isActive: {
      type: Boolean,
      default: true
    },

    isDeleted: {
      type: Boolean,
      default: false
    },

    deletedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);


tenantSchema.index({ email: 1 });

export const Tenant = model<ITenant>("Tenant", tenantSchema);
