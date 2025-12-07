import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const getRfpById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const rfpsCollection = db.collection("rfps");
    const rfpLineItemsCollection = db.collection("rfpLineItems");

    const rfp = await rfpsCollection.findOne({ _id: new ObjectId(id) });

    if (!rfp) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const lineItems = await rfpLineItemsCollection.find({ rfpId: new ObjectId(rfp._id) }).toArray();
    rfp.lineItems = lineItems;

    return res.status(200).json({
      success: true,
      rfp,
    });
  } catch (error) {
    console.error("🔥 Error fetching RFP by ID:", error);
    return res.status(500).json({ error: "Failed to fetch RFP" });
  }
};

export default getRfpById;
