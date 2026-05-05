const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, minlength: 4 },
  password: { type: String, required: true, select: false, minlength: 6 },
  email: { type: String, lowercase: true },
  permissions: {
    canCreateCourses: { type: Boolean, default: true },
    canDeleteCourses: { type: Boolean, default: true },
    canManageStudents: { type: Boolean, default: true },
    canViewReports: { type: Boolean, default: true }
  }
}, { timestamps: true });

// Hash password
AdminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcryptjs.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('Admin', AdminSchema);