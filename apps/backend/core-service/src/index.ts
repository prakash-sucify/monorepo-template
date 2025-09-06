import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Core Service!");
});

  const PORT = 4002;
app.listen(PORT, () => {
  console.log(`Core Service running on http://localhost:${PORT}`);
});