import express from "express";

const app = express();
const PORT = 4000;

app.get("/", (_req, res) => {
  res.send("API DCF_III running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});