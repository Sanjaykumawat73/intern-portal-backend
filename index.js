const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get("/api/intern", (req, res) => {
  res.json({
    name: "Sanjay Prajapat",
    referralCode: "sanjay2025",
    donations: 4500
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Sanjay Prajapat", donations: 4500 },
    { name: "Anjali Mehta", donations: 3200 },
    { name: "Raj Singh", donations: 2800 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
