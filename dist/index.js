"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoDb_1 = require("./db/mongoDb");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
(async () => {
    await (0, mongoDb_1.connectDB)(); // connect before routes
    app.get("/api/users", async (req, res) => {
        const db = (0, mongoDb_1.getDB)();
        const users = await db.collection("users").find().toArray();
        res.json(users);
    });
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
})();
