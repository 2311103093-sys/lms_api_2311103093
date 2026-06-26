const { DataTypes } = require("sequelize");
const sequelize = require("../config/database.config");

const Quiz = sequelize.define("Quiz", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: DataTypes.STRING,
});

// BERSIH, RELASI SUDAH DIHANDLE OLEH SERVER.JS

module.exports = Quiz;