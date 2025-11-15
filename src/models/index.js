// src/models/index.js
const { Sequelize } = require("sequelize");
const { dbStorage } = require("../config");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: dbStorage,
  logging: false,
});

const User = require("./user")(sequelize);
const Sweet = require("./sweet")(sequelize);

const db = { sequelize, Sequelize, User, Sweet };

module.exports = db;
