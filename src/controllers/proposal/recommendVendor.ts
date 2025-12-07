import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const recommendVendor = async (req: Request, res: Response) => {
  try {
    const { rfpId } = req.params;
    const db = getDB();
    const proposalsCollection = db.collection("proposals");

    const proposals = await proposalsCollection.find({ 
      rfpId: new ObjectId(rfpId),
      aiScore: { $exists: true } // Only consider proposals that have been scored
    }).toArray();

    if (proposals.length === 0) {
      return res.status(404).json({ error: "No scored proposals found for this RFP." });
    }

    // Recommendation Logic: prioritize higher score, then lower price.
    // This is a simple example. More complex logic could be used here.
    const bestProposal = proposals.sort((a, b) => {
      if (a.aiScore !== b.aiScore) {
        return b.aiScore - a.aiScore; // Higher score is better
      }
      return a.totalPrice - b.totalPrice; // Lower price is better
    })[0];

    const vendorsCollection = db.collection("vendors");
    const recommendedVendor = await vendorsCollection.findOne({ _id: new ObjectId(bestProposal.vendorId) });

    return res.status(200).json({
      success: true,
      recommendation: {
        vendor: recommendedVendor,
        proposal: bestProposal,
        reason: `Recommended based on the highest AI score (${bestProposal.aiScore}) and a competitive price.`,
      }
    });

  } catch (error) {
    console.error("🔥 Error recommending vendor:", error);
    return res.status(500).json({ error: "Failed to recommend vendor" });
  }
};

export default recommendVendor;
