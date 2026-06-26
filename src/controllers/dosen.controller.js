const Course = require("../models/course.model");
const Module = require("../models/module.model");
const Assignment = require("../models/assignment.model");
const Quiz = require("../models/quiz.model");
const Question = require("../models/question.model");
const Submission = require("../models/submission.model");
const QuizResult = require("../models/quizResult.model");
const Category = require("../models/category.model");

// COURSE
exports.createCourse = async (req, res) => {
  try {
    const data = await Course.create({
      ...req.body,
      createdBy: req.user.id,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const data = await Category.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// MODULE
exports.createModule = async (req, res) => {
  try {
    const data = await Module.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ASSIGNMENT
exports.createAssignment = async (req, res) => {
  try {
    const data = await Assignment.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// QUIZ
exports.createQuiz = async (req, res) => {
  try {
    const data = await Quiz.create({
      title: req.body.title,
      CourseId: req.body.courseId,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// QUESTION
exports.createQuestion = async (req, res) => {
  try {

    const quiz = await Quiz.findByPk(req.body.QuizId);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz tidak ditemukan"
      });
    }

    const data = await Question.create({
      question: req.body.question,
      optionA: req.body.optionA,
      optionB: req.body.optionB,
      optionC: req.body.optionC,
      optionD: req.body.optionD,
      answer: req.body.answer,
      QuizId: req.body.QuizId
    });

    res.json(data);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

// NILAI TUGAS (PUT)
exports.gradeSubmission = async (req, res) => {
  try {
    const submission = await Submission.findByPk(req.params.id);
    if (!submission) return res.status(404).json({ message: "Submission tidak ditemukan" });

    submission.score = req.body.score;
    await submission.save();

    res.json({ message: "Nilai tugas berhasil diperbarui!", data: submission });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// NILAI QUIZ (PUT)
exports.updateQuizResult = async (req, res) => {
  try {
    const result = await QuizResult.findByPk(req.params.id);
    if (!result) return res.status(404).json({ message: "Quiz result tidak ditemukan" });

    result.score = req.body.score;
    await result.save();

    res.json({ message: "Nilai kuis berhasil diperbarui!", data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};