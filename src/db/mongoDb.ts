import { MongoClient, Db } from "mongodb";

let db: Db;

export const connectDB = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI as string);

    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    db = client.db(); // default database from connection string

    return db;
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
};

export const getDB = () => db;
