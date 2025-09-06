import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Payment Service!");
});

const PORT = 4004;
app.listen(PORT, () => {
  console.log(`Payment Service running on http://localhost:${PORT}`);
});