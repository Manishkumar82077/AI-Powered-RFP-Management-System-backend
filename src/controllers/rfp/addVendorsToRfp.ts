import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const addVendorsToRfp = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { vendorIds } = req.body;

    if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
      return res.status(400).json({ error: "vendorIds must be a non-empty array" });
    }

    const db = getDB();
    const rfpsCollection = db.collection("rfps");

    const vendorObjectIds = vendorIds.map((vendorId) => new ObjectId(vendorId));

    const result = await rfpsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $addToSet: { vendorIds: { $each: vendorObjectIds } } },
      { returnDocument: "after" }
    );

    if (!result.value) {
      return res.status(404).json({ error: "RFP not found" });
    }

    return res.status(200).json({
      success: true,
      rfp: result.value,
    });
  } catch (error) {
    console.error("🔥 Error adding vendors to RFP:", error);
    return res.status(500).json({ error: "Failed to add vendors to RFP" });
  }
};

export default addVendorsToRfp;
