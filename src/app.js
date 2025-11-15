// src/app.js
const express = require("express");
const bodyParser = require("body-parser");
const db = require("./models");

const app = express();
app.use(bodyParser.json());

// ensure DB tables exist
async function initDb() {
  await db.sequelize.sync({ force: false });
}
initDb().catch(console.error);

// mount routers
const authRouter = require("./routes/auth");
const sweetsRouter = require("./routes/sweets");
app.use("/api/auth", authRouter);
app.use("/api/sweets", sweetsRouter);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log("Server running on port", port));
}

module.exports = app;
