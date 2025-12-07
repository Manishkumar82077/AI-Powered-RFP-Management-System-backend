import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";
import { UpdateVendorInput } from "../../models/Vendor";

const updateVendor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData: UpdateVendorInput & { updatedAt?: Date } = {
      ...req.body,
      updatedAt: new Date(),
    };

    const db = getDB();
    const vendorsCollection = db.collection("vendors");

    const result = await vendorsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: "after" }
    );

    if (!result.value) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    return res.status(200).json({
      success: true,
      vendor: result.value,
    });
  } catch (error) {
    console.error("🔥 Error updating vendor:", error);
    return res.status(500).json({ error: "Failed to update vendor" });
  }
};

export default updateVendor;
