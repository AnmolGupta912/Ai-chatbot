import express from "express";
import {getGroqChatCompletion} from "./groq.mjs";
import cors from "cors"

const app = express();

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;  
  try {
    const chatCompletion = await getGroqChatCompletion(prompt);
    console.log(chatCompletion.choices[0]?.message);
    res.json(chatCompletion.choices[0]?.message);
  } catch (error) {
    console.error("Error fetching chat completion:", error);
    res.status(500).json({ error: "Failed to fetch chat completion" });
  }
})

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
})