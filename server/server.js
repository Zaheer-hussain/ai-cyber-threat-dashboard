const express = require("express");
const cors = require("cors");

const threatRoutes = require("./routes/threatRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/threat", threatRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("AI Cyber Threat Detection Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});