import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const getProposalsByRfp = async (req: Request, res: Response) => {
  try {
    const { rfpId } = req.params;
    const db = getDB();
    const proposalsCollection = db.collection("proposals");
    const proposalLineItemsCollection = db.collection("proposalLineItems");

    const proposals = await proposalsCollection.find({ rfpId: new ObjectId(rfpId) }).toArray();

    for (const proposal of proposals) {
      const lineItems = await proposalLineItemsCollection.find({ proposalId: new ObjectId(proposal._id) }).toArray();
      proposal.lineItems = lineItems;
    }

    return res.status(200).json({
      success: true,
      proposals,
    });
  } catch (error) {
    console.error("🔥 Error fetching proposals by RFP:", error);
    return res.status(500).json({ error: "Failed to fetch proposals" });
  }
};

export default getProposalsByRfp;
