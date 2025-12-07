import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const getVendorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const vendorsCollection = db.collection("vendors");

    const vendor = await vendorsCollection.findOne({ _id: new ObjectId(id) });

    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    return res.status(200).json({
      success: true,
      vendor,
    });
  } catch (error) {
    console.error("🔥 Error fetching vendor by ID:", error);
    return res.status(500).json({ error: "Failed to fetch vendor" });
  }
};

export default getVendorById;
