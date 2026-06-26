const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");
const User = require("./user.model");

User.hasMany(Submission);

Submission.belongsTo(User);

const Submission = sequelize.define("Submission", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  fileUrl: DataTypes.STRING,
  score: { type: DataTypes.INTEGER, allowNull: true }, // Ditambahkan allowNull agar default-nya null sebelum dinilai
});

module.exports = Submission;