const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const Course = require('../models/Course');
const Student = require('../models/Student');

router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/', adminAuth, async (req, res) => {
  try {
    const { courseCode, courseName, description, credits, instructor, semester, capacity, schedule } = req.body;
    
    let course = await Course.findOne({ courseCode });
    if (course) return res.status(400).json({ error: 'Course already exists' });
    
    course = new Course({
      courseCode,
      courseName,
      description,
      credits,
      instructor,
      semester,
      capacity,
      schedule
    });
    
    await course.save();
    res.status(201).json({ success: true, course });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/:courseId/enroll', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    const student = await Student.findById(req.studentId);
    
    if (course.enrolledStudents.includes(req.studentId)) {
      return res.status(400).json({ error: 'Already enrolled' });
    }
    
    course.enrolledStudents.push(req.studentId);
    student.enrolledCourses.push(course._id);
    
    await course.save();
    await student.save();
    
    res.json({ success: true, message: 'Enrolled successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:courseId', adminAuth, async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.courseId);
    res.json({ success: true, message: 'Course deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;