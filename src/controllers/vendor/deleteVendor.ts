import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";

const deleteVendor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const vendorsCollection = db.collection("vendors");

    const result = await vendorsCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Vendor deleted successfully",
    });
  } catch (error) {
    console.error("🔥 Error deleting vendor:", error);
    return res.status(500).json({ error: "Failed to delete vendor" });
  }
};

export default deleteVendor;
