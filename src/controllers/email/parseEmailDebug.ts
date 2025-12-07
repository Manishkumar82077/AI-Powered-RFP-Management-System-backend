import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";
import { AIService } from "../../services/ai.service";

const parseEmailDebug = async (req: Request, res: Response) => {
  try {
    const { emailText, rfpId, vendorId } = req.body;

    if (!emailText || !rfpId || !vendorId) {
      return res.status(400).json({ error: "emailText, rfpId, and vendorId are required" });
    }

    const db = getDB();

    // Verify RFP and Vendor exist
    const rfp = await db.collection("rfps").findOne({ _id: new ObjectId(rfpId) });
    if (!rfp) return res.status(404).json({ error: "RFP not found" });
    const vendor = await db.collection("vendors").findOne({ _id: new ObjectId(vendorId) });
    if (!vendor) return res.status(404).json({ error: "Vendor not found" });

    // Use AI Service to parse the unstructured email text
    const extracted = await AIService.parseEmailForProposal(emailText);

    // Create the proposal in the database
    const proposalsCollection = db.collection("proposals");
    const newProposal = {
      rfpId: new ObjectId(rfpId),
      vendorId: new ObjectId(vendorId),
      totalPrice: extracted.totalPrice,
      deliveryDays: extracted.deliveryDays,
      paymentTerms: extracted.paymentTerms,
      warranty: extracted.warranty,
      createdAt: new Date(),
      aiScore: null,
      aiSummary: "Awaiting AI analysis.",
    };

    const insertedProposal = await proposalsCollection.insertOne(newProposal);

    return res.status(201).json({
      success: true,
      message: "Successfully parsed email and created proposal.",
      proposalId: insertedProposal.insertedId,
      parsedData: extracted,
    });

  } catch (error) {
    console.error("🔥 Error in email parsing debug:", error);
    return res.status(500).json({ error: "Failed to parse email and create proposal." });
  }
};

export default parseEmailDebug;
