import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";

const getAllRfps = async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const rfpsCollection = db.collection("rfps");
    const rfps = await rfpsCollection.find({}).toArray();

    return res.status(200).json({
      success: true,
      rfps,
    });
  } catch (error) {
    console.error("🔥 Error fetching RFPs:", error);
    return res.status(500).json({ error: "Failed to fetch RFPs" });
  }
};

export default getAllRfps;
