const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Course = require('../models/Course');

// GET all students
router.get('/', async (req, res) => {
  try {
    // Populate the enrolledCourses to get full course details instead of just ObjectIds
    const students = await Student.find().populate('enrolledCourses').sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a new student
router.post('/', async (req, res) => {
  const student = new Student({
    name: req.body.name,
    email: req.body.email
  });

  try {
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST enroll a student in a course
router.post('/:id/enroll', async (req, res) => {
  try {
    const { courseId } = req.body;
    
    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Check if already enrolled
    if (student.enrolledCourses.some(id => id.toString() === courseId)) {
      return res.status(400).json({ message: 'Student is already enrolled in this course' });
    }

    student.enrolledCourses.push(courseId);
    await student.save();

    // Return the updated student with populated courses
    const updatedStudent = await Student.findById(req.params.id).populate('enrolledCourses');
    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enrolledCourses');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
