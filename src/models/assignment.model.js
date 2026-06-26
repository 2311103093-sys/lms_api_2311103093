const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");
const Course = require("./course.model");

const Assignment = sequelize.define("Assignment", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
});

Course.hasMany(Assignment);
Assignment.belongsTo(Course);

module.exports = Assignment;