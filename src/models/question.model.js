const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");
const Quiz = require("./quiz.model");

const Question = sequelize.define("Question", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  question: DataTypes.TEXT,
  optionA: DataTypes.STRING,
  optionB: DataTypes.STRING,
  optionC: DataTypes.STRING,
  optionD: DataTypes.STRING,
  answer: DataTypes.STRING,
});

Quiz.hasMany(Question, {
  foreignKey: "QuizId",
  as: "Questions",
});

Question.belongsTo(Quiz, {
  foreignKey: "QuizId",
});

module.exports = Question;