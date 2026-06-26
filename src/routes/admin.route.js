const router = require("express").Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const admin = require("../controllers/admin.controller");

router.get("/dashboard", auth, role(["admin"]), admin.dashboard);

// USER
router.get("/users", auth, role(["admin"]), admin.getAllUsers);
router.delete("/users/:id", auth, role(["admin"]), admin.deleteUser);

// COURSE
router.post("/course", auth, role(["admin"]), admin.createCourse);
router.get("/course", auth, role(["admin"]), admin.getAllCourses);
router.delete("/course/:id", auth, role(["admin"]), admin.deleteCourse);

// CATEGORY
router.post("/category", auth, role(["admin"]), admin.createCategory);
router.get("/category", auth, role(["admin"]), admin.getCategories);
router.delete("/category/:id", auth, role(["admin"]), admin.deleteCategory);

module.exports = router;