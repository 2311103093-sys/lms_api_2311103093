require("dotenv").config();

const app = require("./src/app");
const sequelize = require("./src/config/database.config");

// MODEL
const User = require("./src/models/user.model");
const Course = require("./src/models/course.model");
require("./src/models/module.model");
require("./src/models/assignment.model");
require("./src/models/submission.model");
require("./src/models/quiz.model");
require("./src/models/question.model");
require("./src/models/quizResult.model");
require("./src/models/category.model");
require("./src/models/progress.model");

const Enrollment = require("./src/models/enrollment.model");

const PORT = process.env.PORT || 3000;

/*
|--------------------------------------------------------------------------
| ENROLLMENT RELATION
|--------------------------------------------------------------------------
*/

User.belongsToMany(Course, {
  through: Enrollment,
});

Course.belongsToMany(User, {
  through: Enrollment,
});

/*
|--------------------------------------------------------------------------
| START SERVER
|--------------------------------------------------------------------------
*/

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database berhasil disinkronisasi");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });