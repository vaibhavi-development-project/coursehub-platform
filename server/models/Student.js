const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const StudentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  phone: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  registrationNumber: { type: String, unique: true },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  enrollmentDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['Active', 'Inactive', 'Graduated'], default: 'Active' },
  gpa: { type: Number, default: 0 }
}, { timestamps: true });

// Hash password
StudentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcryptjs.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('Student', StudentSchema);