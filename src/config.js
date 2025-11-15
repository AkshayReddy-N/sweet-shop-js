// src/config.js
module.exports = {
  jwtSecret: process.env.JWT_SECRET || "please_change_this_secret",
  dbStorage: process.env.DB_STORAGE || "./database.sqlite"
};
