import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIPResponse from "../utils/openai.js";

const router = express.Router();

//test
router.post("/test", async (req, res) => {
  try {
    const thread = new Thread({
      threadId: "xyz",
      title: "Testing things out twice",
    });
    await thread.save();
    res.status(201).json({ message: "Thread created successfully", thread });
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Failed to save in DB" });
  }
});

//get all threads
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    res.json(threads);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Failed the get operation" });
  }
});

//singular thread
router.get("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId });
    if (!thread) {
      res.status(404).json({ message: "thread not found" });
    }
    res.json(thread.messages);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "failed to get 1 thread",
    });
  }
});

//deleting thread
router.delete("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const deletedThread = await Thread.findOneAndDelete({ threadId });
    if (!deletedThread) {
      res.status(404).json({ error: "thread not found" });
    }
    res.status(200).json({ message: "Thread deleted " });
    console.log(deletedThread);
  } catch (e) {
    console.log("error in deleting thread");
    res.status(500).json({ message: "could not delete" });
  }
});

//chat thread

router.post("/chat", async (req, res) => {
  let { threadId, message } = req.body;
  console.log("BODY RECEIVED:", req.body);

  if (!threadId || !message) {
    return res.status(404).json({ error: "Missing required fields" });
  }

  try {
    let thread = await Thread.findOne({ threadId });
    if (!thread) {
      //create new thread
      thread = new Thread({
        threadId,
        title: message,
        messages: [{ role: "user", content: message }],
      });
    } else {
      thread.messages.push({ role: "user", content: message });
    }
    const assistanReply = await getOpenAIPResponse(message);

    thread.messages.push({ role: "assistant", content: assistanReply });
    thread.updatedAt = new Date();
    await thread.save();
    res.json({ reply: assistanReply });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "something went wrong" });
  }
});
export default router;
