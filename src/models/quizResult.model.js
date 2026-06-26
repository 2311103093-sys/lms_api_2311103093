const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");

const QuizResult = sequelize.define("QuizResult", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  score: DataTypes.INTEGER,
});

module.exports = QuizResult;