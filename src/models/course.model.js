// course.model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");

const Course = sequelize.define("Course", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  createdBy: DataTypes.INTEGER,
});

module.exports = Course;