"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDB = exports.connectDB = void 0;
const mongodb_1 = require("mongodb");
let db;
const connectDB = async () => {
    try {
        const client = new mongodb_1.MongoClient(process.env.MONGO_URI);
        await client.connect();
        console.log("✅ Connected to MongoDB Atlas");
        db = client.db(); // default database from connection string
        return db;
    }
    catch (error) {
        console.error("❌ MongoDB connection failed:", error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
const getDB = () => db;
exports.getDB = getDB;
