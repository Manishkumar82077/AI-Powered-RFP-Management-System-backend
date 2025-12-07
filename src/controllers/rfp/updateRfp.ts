import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const updateRfp = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const db = getDB();
    const rfpsCollection = db.collection("rfps");

    const result = await rfpsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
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
    console.error("🔥 Error updating RFP:", error);
    return res.status(500).json({ error: "Failed to update RFP" });
  }
};

export default updateRfp;
