import express from "express";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let breachedEmails = {};

const loadData = async () => {
  try {
    const data = await fs.readFile("./src/api/data.json", "utf-8");
    breachedEmails = JSON.parse(data);
    console.log("Breach data loaded successfully");
  } catch (err) {
    console.error("Error loading data.json:", err.message);
  }
};

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

app.post("/check-email", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  if (breachedEmails[email]) {
    return res.json({
      breached: true,
      breaches: breachedEmails[email],
    });
  } else {
    return res.json({
      breached: false,
      breaches: [],
    });
  }
});

app.listen(PORT, async () => {
  await loadData();
  console.log(`Server running at http://localhost:${PORT}`);
});
