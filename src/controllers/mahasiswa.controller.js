const Course = require("../models/course.model");
const Submission = require("../models/submission.model");
const Quiz = require("../models/quiz.model");
const Question = require("../models/question.model");
const QuizResult = require("../models/quizResult.model");
const Progress = require("../models/progress.model");
const Assignment = require("../models/assignment.model"); 
const Enrollment = require("../models/enrollment.model");

// =====================
// COURSE LIST
// =====================
exports.getCourses = async (req, res) => {
  try {
    const data = await Course.findAll({
      include: ["Category"],
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// AMBIL QUIZ + SOAL (Tanpa Bocor Kunci Jawaban)
// =====================
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByPk(req.params.id, {
      include: [
        {
          association: "Questions",
          attributes: { 
            exclude: ["answer"] 
          }
        }
      ]
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz tidak ditemukan" });
    }

    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// SUBMIT ASSIGNMENT (Anti-Error Foreign Key)
// =====================
exports.submitAssignment = async (req, res) => {
  try {
    const targetAssignmentId = req.body.assignmentId || req.body.AssignmentId;

    if (!targetAssignmentId) {
      return res.status(400).json({ message: "Properti assignmentId wajib diisi!" });
    }

    const data = await Submission.create({
      fileUrl: req.body.fileUrl,
      AssignmentId: targetAssignmentId,
      UserId: req.user.id,
    });

    res.json({
      message: "Tugas berhasil dikirim",
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// SUBMIT QUIZ (AUTO HITUNG SCORE & AUTO UPDATE PROGRESS)
// =====================
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const userId = req.user.id;

    const questions = await Question.findAll({
      where: { QuizId: quizId },
    });

    if (!questions.length) {
      return res.status(404).json({ message: "Soal tidak ditemukan" });
    }

    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;
      }
    });

    const result = await QuizResult.create({
      QuizId: quizId,
      UserId: userId,
      score,
    });

    const quizData = await Quiz.findByPk(quizId);
    
    if (quizData && quizData.CourseId) {
      const existingProgress = await Progress.findOne({
        where: { UserId: userId, CourseId: quizData.CourseId }
      });

      if (!existingProgress) {
        await Progress.create({
          percentage: 100,
          UserId: userId,
          CourseId: quizData.CourseId
        });
      } else {
        existingProgress.percentage = 100;
        await existingProgress.save();
      }
    }

    res.json({
      message: "Quiz berhasil disubmit dan progress diperbarui!",
      score,
      result,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================
// PROGRESS MAHASISWA + INCLUDE NILAI (TUGAS & KUIS)
// =====================
exports.getMyProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Ambil data progress kelas bawaan aslimu
    const progressData = await Progress.findAll({
      where: { UserId: userId },
      include: [{ model: Course, attributes: ["title"] }] // Menampilkan nama kelasnya sekalian
    });

    // 2. Ambil semua data nilai tugas (Submissions)
    const dataTugas = await Submission.findAll({
      where: { UserId: userId },
      include: [{ model: Assignment, attributes: ["title"] }]
    });

    // 3. Ambil semua data nilai kuis (QuizResults)
    const dataKuis = await QuizResult.findAll({
      where: { UserId: userId },
      include: [{ model: Quiz, attributes: ["title"] }]
    });

    // 4. Rapikan format nilai tugas untuk disisipkan
    const rekapTugas = dataTugas.map(t => ({
      namaTugas: t.Assignment ? t.Assignment.title : "Tugas",
      score: t.score !== null ? t.score : "Belum Dinilai Dosen"
    }));

    // 5. Rapikan format nilai kuis untuk disisipkan
    const rekapKuis = dataKuis.map(k => ({
      namaKuis: k.Quiz ? k.Quiz.title : "Kuis",
      score: k.score
    }));

    // 6. Satukan semua data dan kirim sebagai respon progress utama!
    res.json({
      message: "Berhasil mengambil progress belajar dan rekap nilai kamu.",
      progressKelas: progressData, // Data dari tabel Progress asli kamu
      rekapNilai: {
        tugas: rekapTugas, // Data nilai tugas otomatis masuk sini
        kuis: rekapKuis    // Data nilai kuis otomatis masuk sini
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.body.courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course tidak ditemukan",
      });
    }

    const data = await Enrollment.create({
      UserId: req.user.id,
      CourseId: req.body.courseId,
    });

    res.json({
      message: "Berhasil enroll",
      data,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

exports.myCourses = async (req, res) => {
  try {
    const data = await Enrollment.findAll({
      where: {
        UserId: req.user.id,
      },
      include: [Course],
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};