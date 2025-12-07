import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";
import { AIService } from "../../services/ai.service";

const scoreProposalWithAI = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const proposalsCollection = db.collection("proposals");
    const rfpsCollection = db.collection("rfps");
    const rfpLineItemsCollection = db.collection("rfpLineItems");

    // 1. Fetch the proposal
    const proposal = await proposalsCollection.findOne({ _id: new ObjectId(id) });
    if (!proposal) {
      return res.status(404).json({ error: "Proposal not found" });
    }

    // 2. Fetch the corresponding RFP and its line items
    const rfp = await rfpsCollection.findOne({ _id: new ObjectId(proposal.rfpId) });
    if (!rfp) {
      return res.status(404).json({ error: "Associated RFP not found" });
    }
    rfp.lineItems = await rfpLineItemsCollection.find({ rfpId: new ObjectId(rfp._id) }).toArray();

    // 3. Call AI Service to score the proposal
    const { aiScore, aiSummary } = await AIService.scoreProposal(rfp, proposal);

    // 4. Update the proposal with the AI score and summary
    const updatedProposal = await proposalsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { aiScore, aiSummary } },
      { returnDocument: "after" }
    );

    return res.status(200).json({
      success: true,
      message: "Proposal scored successfully.",
      proposal: updatedProposal.value,
    });

  } catch (error) {
    console.error("🔥 Error scoring proposal with AI:", error);
    return res.status(500).json({ error: "Failed to score proposal" });
  }
};

export default scoreProposalWithAI;
