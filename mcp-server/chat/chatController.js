import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { runAgent } from "./agent.js";

const app = express();
const PORT = 4001; 

app.use(cors());
app.use(bodyParser.json());


app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Falta prompt" });

    const response = await runAgent(prompt);
    res.json({ reply: response });
  } catch (err) {
    console.error("[/chat error]", err);
    res.status(500).json({ error: "Error interno en /chat" });
  }
});

app.listen(PORT, () => console.log(`Chat endpoint running on http://localhost:${PORT}`));
