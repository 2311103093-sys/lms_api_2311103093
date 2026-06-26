const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");
const Course = require("./course.model");

const Module = sequelize.define("Module", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
});

// relasi: 1 course punya banyak module
Course.hasMany(Module);
Module.belongsTo(Course);

module.exports = Module;