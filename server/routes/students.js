const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const Student = require('../models/Student');

router.get('/', adminAuth, async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.json(students);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:studentId', adminAuth, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.studentId);
    res.json({ success: true, message: 'Student deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;