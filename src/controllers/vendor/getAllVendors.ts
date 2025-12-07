import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";

const getAllVendors = async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const vendorsCollection = db.collection("vendors");
    const vendors = await vendorsCollection.find({}).toArray();

    return res.status(200).json({
      success: true,
      vendors,
    });
  } catch (error) {
    console.error("🔥 Error fetching vendors:", error);
    return res.status(500).json({ error: "Failed to fetch vendors" });
  }
};

export default getAllVendors;
