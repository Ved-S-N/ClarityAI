import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected with database");
  } catch (E) {
    console.log(E);
  }
};

app.use("/api", chatRoutes);
// app.post("/test", async (req, res)

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
  connectDB();
});
