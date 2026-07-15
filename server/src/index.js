import cors from "cors";
import "dotenv/config";
import express from "express";
import { createChatReply } from "./routes/chat.js";
import { getHealthPayload } from "./routes/health.js";

const app = express();
const port = Number(process.env.PORT || 5000);
const corsOrigin = process.env.CORS_ORIGIN || "http://127.0.0.1:5173";

app.use(
  cors({
    origin: corsOrigin === "*" ? true : corsOrigin
  })
);
app.use(express.json());

app.get("/api/health", (request, response) => {
  response.status(200).json(getHealthPayload());
});

app.post("/api/chat", (request, response) => {
  response.status(200).json(createChatReply(request.body?.message));
});

app.listen(port, () => {
  console.log(`VS AGRI TECH API running on http://127.0.0.1:${port}`);
});
