import { ObjectId } from "mongodb";
import { RfpLineItem } from "./RfpLineItem";

export type RFPStatus = "draft" | "sent" | "evaluating" | "awarded";

export interface RFP {
  _id: ObjectId;
  title: string;
  descriptionRaw: string;
  budget?: number;
  deliveryDeadline?: Date;
  paymentTerms?: string;
  warranty?: string;
  status: RFPStatus;
  createdAt: Date;
  lineItems: RfpLineItem[];
}

export type CreateRFPInput = Omit<RFP, "_id" | "createdAt" | "status" | "lineItems"> & {
  lineItems: Omit<RfpLineItem, "id" | "rfpId">[];
};
