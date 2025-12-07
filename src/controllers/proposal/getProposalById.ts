import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const getProposalById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const proposalsCollection = db.collection("proposals");
    const proposalLineItemsCollection = db.collection("proposalLineItems");

    const proposal = await proposalsCollection.findOne({ _id: new ObjectId(id) });

    if (!proposal) {
      return res.status(404).json({ error: "Proposal not found" });
    }

    const lineItems = await proposalLineItemsCollection.find({ proposalId: new ObjectId(proposal._id) }).toArray();
    proposal.lineItems = lineItems;

    return res.status(200).json({
      success: true,
      proposal,
    });
  } catch (error) {
    console.error("🔥 Error fetching proposal by ID:", error);
    return res.status(500).json({ error: "Failed to fetch proposal" });
  }
};

export default getProposalById;
