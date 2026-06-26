const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./lms.db",
  logging: false,
});

module.exports = sequelize;