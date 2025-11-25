const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const dataPath = path.join(__dirname, "..", "data", "notes.json");
const publicPath = path.join(__dirname, "..", "public");

app.use(express.json());
app.use(express.static(publicPath));

app.get("/notes", (req, res) => {
  try {
    const raw = fs.readFileSync(dataPath, "utf8");
    const notes = JSON.parse(raw);
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Unable to read notes" });
  }
});

app.post("/add", (req, res) => {
  const text = req.body?.text;
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text is required" });
  }
  try {
    const raw = fs.readFileSync(dataPath, "utf8");
    const notes = JSON.parse(raw);
    const entry = { id: Date.now(), text: text.trim(), createdAt: new Date().toISOString() };
    notes.push(entry);
    fs.writeFileSync(dataPath, JSON.stringify(notes, null, 2));
    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: "Unable to save note" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
