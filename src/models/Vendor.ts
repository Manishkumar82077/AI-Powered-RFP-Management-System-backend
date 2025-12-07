import { ObjectId } from "mongodb";

export interface Vendor {
  _id: ObjectId;
  orgName: string;
  contactName?: string;
  email: string;
  phone?: string;
  address?: string;
  category?: string;
  website?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export type CreateVendorInput = Omit<Vendor, "_id" | "createdAt" | "updatedAt">;

export type UpdateVendorInput = Partial<CreateVendorInput>;
