const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Import Model Langsung di Router Biar Gak Muter Lewat Controller
const Submission = require("../models/submission.model");
const QuizResult = require("../models/quizResult.model");
const dosen = require("../controllers/dosen.controller");

// =====================
// POST ROUTES (Fungsi bawaan asli controller dosen kamu)
// =====================
router.post("/course", auth, role(["dosen"]), dosen.createCourse);
router.post("/category", auth, role(["dosen"]), dosen.createCategory);
router.post("/module", auth, role(["dosen"]), dosen.createModule);
router.post("/assignment", auth, role(["dosen"]), dosen.createAssignment);
router.post("/quiz", auth, role(["dosen"]), dosen.createQuiz);
router.post("/question", auth, role(["dosen"]), dosen.createQuestion);

// =====================
// 1. QUIZ RESULT (PUT) - INLINE BYPASS
// =====================
router.put("/quiz-result/:id", auth, role(["dosen"]), async (req, res) => {
  try {
    const result = await QuizResult.findByPk(req.params.id);
    if (!result) return res.status(404).json({ message: "Quiz result tidak ditemukan" });

    result.score = req.body.score;
    await result.save();

    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// =====================
// 2. NILAI TUGAS / SUBMISSION (PUT) - INLINE BYPASS (BARIS 45)
// =====================
router.put("/submission/grade/:id", auth, role(["dosen"]), async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id);
    if (!submission) return res.status(404).json({ message: "Submission tidak ditemukan" });

    submission.score = req.body.score;
    await submission.save();

    return res.json(submission);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;