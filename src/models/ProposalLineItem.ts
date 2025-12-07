export interface ProposalLineItem {
  id: string;
  proposalId: string;
  rfpLineItemId?: string;
  vendorProductName?: string;
  quantity?: number;
  unitPrice?: number;
  matchConfidence?: number;
  notes?: string;
}
