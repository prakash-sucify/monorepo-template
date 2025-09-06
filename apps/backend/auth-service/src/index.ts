import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Auth Service!");
});

const PORT = 4001;
app.listen(PORT, () => {
  console.log(`Auth Service running on http://localhost:${PORT}`);
});