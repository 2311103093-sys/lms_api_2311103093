const User = require("../models/user.model");
const Course = require("../models/course.model");
const Assignment = require("../models/assignment.model");
const Submission = require("../models/submission.model");

// =====================
// USER MANAGEMENT
// =====================

//GET DASHBOARD
exports.dashboard = async (req, res) => {
  try {

    const totalUsers = await User.count();
    const totalCourses = await Course.count();
    const totalAssignments = await Assignment.count();
    const totalSubmissions = await Submission.count();

    res.json({
      totalUsers,
      totalCourses,
      totalAssignments,
      totalSubmissions
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ["password"] },
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

    await user.destroy();

    res.json({ message: "User berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// COURSE MANAGEMENT
// =====================

// CREATE COURSE (ADMIN VERSION)
exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      ...req.body,
      createdBy: req.user.id,
    });

    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL COURSES
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: ["Category"],
    });

    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE COURSE
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) return res.status(404).json({ message: "Course tidak ditemukan" });

    await course.destroy();

    res.json({ message: "Course berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// CATEGORY MANAGEMENT
// =====================

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET CATEGORY
exports.getCategories = async (req, res) => {
  try {
    const data = await Category.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE CATEGORY
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ message: "Category tidak ditemukan" });

    await category.destroy();

    res.json({ message: "Category berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};