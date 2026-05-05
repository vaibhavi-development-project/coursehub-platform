const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  courseCode: { type: String, required: true, unique: true },
  courseName: { type: String, required: true },
  description: { type: String },
  credits: { type: Number, min: 1, max: 4 },
  instructor: { type: String, required: true },
  semester: { type: String },
  capacity: { type: Number },
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  schedule: {
    days: [String],
    startTime: String,
    endTime: String,
    room: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);