import express from "express";
import cors from "cors";
import axios from "axios";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/jobs", (req, res) => {
  const { taskName, payload, priority } = req.body;
  db.run(
    `INSERT INTO jobs (taskName,payload,priority,status) VALUES (?,?,?,'pending')`,
    [taskName, JSON.stringify(payload), priority],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

app.get("/jobs", (req, res) => {
  db.all("SELECT * FROM jobs", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/jobs/:id", (req, res) => {
  db.get("SELECT * FROM jobs WHERE id=?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json(err);
    res.json(row);
  });
});

app.post("/run-job/:id", (req, res) => {
  const id = req.params.id;
  db.run("UPDATE jobs SET status='running' WHERE id=?", [id]);

  setTimeout(async () => {
    db.get("SELECT * FROM jobs WHERE id=?", [id], async (err, job) => {
      db.run("UPDATE jobs SET status='completed' WHERE id=?", [id]);

      const webhookURL = "https://webhook.site/62804cb5-5f7b-441a-aaee-d100845d728d";

      try {
        const resp = await axios.post(webhookURL, {
          jobId: job.id,
          taskName: job.taskName,
          priority: job.priority,
          payload: JSON.parse(job.payload),
          completedAt: new Date()
        });
        console.log("Webhook sent:", resp.status);
      } catch (e) {
        console.log("Webhook failed:", e.message);
      }
    });
  }, 3000);

  res.json({ message: "Job started" });
});

app.listen(5000, () => {
  console.log("Backend running on 5000");
});
