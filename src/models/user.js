// src/models/user.js
const { DataTypes } = require("sequelize");
const bcrypt = require("bcryptjs");

module.exports = (sequelize) => {
  const User = sequelize.define("User", {
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, defaultValue: "user", allowNull: false }
  }, {
    tableName: "users",
    timestamps: true
  });

  User.prototype.verifyPassword = function(password) {
    return bcrypt.compareSync(password, this.passwordHash);
  };

  return User;
};
