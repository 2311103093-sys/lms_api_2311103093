const router = require("express").Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const mhs = require("../controllers/mahasiswa.controller");

// =====================
// COURSE LIST
// =====================
router.get("/course", auth, role(["mahasiswa"]), mhs.getCourses);

// =====================
// AMBIL QUIZ + SOAL
// =====================
router.get("/quiz/:id", auth, role(["mahasiswa"]), mhs.getQuiz);

// =====================
// SUBMIT ASSIGNMENT
// =====================
router.post("/submission", auth, role(["mahasiswa"]), mhs.submitAssignment);

// =====================
// SUBMIT QUIZ
// =====================
router.post("/quiz/submit", auth, role(["mahasiswa"]), mhs.submitQuiz);

// =====================
// PROGRESS
// =====================
router.get("/progress", auth, role(["mahasiswa"]), mhs.getMyProgress);

// =====================
// ENROLL COURSE
// =====================
router.post("/enroll", auth, role(["mahasiswa"]), mhs.enrollCourse);

// =====================
// MY COURSES
// =====================
router.get("/my-courses", auth, role(["mahasiswa"]), mhs.myCourses);

module.exports = router;