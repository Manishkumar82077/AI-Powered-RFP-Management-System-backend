import { ProposalLineItem } from "./ProposalLineItem";

export interface Proposal {
  id: string;
  rfpId: string;
  vendorId: string;
  totalPrice?: number;
  deliveryDays?: number;
  paymentTerms?: string;
  warranty?: string;
  rawEmailId?: string;
  aiScore?: number;
  aiSummary?: string;
  createdAt: string;
  lineItems: ProposalLineItem[];
}

export type CreateProposalInput = Omit<
  Proposal,
  "id" | "createdAt" | "lineItems"
>;
