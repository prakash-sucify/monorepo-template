import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Notification Service!");
});

const PORT = 4003;
app.listen(PORT, () => {
  console.log(`Notification Service running on http://localhost:${PORT}`);
});