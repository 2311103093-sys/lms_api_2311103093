// category.model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");

const Category = sequelize.define("Category", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: DataTypes.STRING,
});

const Course = require("./course.model");
Category.hasMany(Course, { foreignKey: "CategoryId" });
Course.belongsTo(Category, { foreignKey: "CategoryId" });

module.exports = Category;