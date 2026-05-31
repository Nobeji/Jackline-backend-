const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const healthRouter = require("./routes/health");
const aboutRouter = require("./routes/about");
const projectsRouter = require("./routes/projects");
const contactRouter = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || "*";

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

app.get("/", (req, res) => {
  const html = fs
    .readFileSync(path.join(publicDir, "index.html"), "utf-8")
    .replace("__NODE_VERSION__", process.version)
    .replace("__ENVIRONMENT__", process.env.NODE_ENV || "development");
  res.type("html").send(html);
});

app.use("/api/health", healthRouter);
app.use("/api/about", aboutRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/contact", contactRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
