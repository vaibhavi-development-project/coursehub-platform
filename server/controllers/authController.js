const Student = require('../models/Student');
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');

// ============================================
// STUDENT FUNCTIONS
// ============================================

exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, dateOfBirth, gender } = req.body;

    if (!firstName || !lastName || !email || !password || !phone || !dateOfBirth || !gender) {
      return res.status(400).json({ error: 'All fields required' });
    }

    let student = await Student.findOne({ email });
    if (student) {
      return res.status(400).json({ error: 'Student already exists' });
    }

    student = new Student({
      firstName,
      lastName,
      email,
      password,
      phone,
      dateOfBirth,
      gender,
      registrationNumber: 'REG' + Date.now()
    });

    await student.save();

    const token = jwt.sign({ studentId: student._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      token,
      student: {
        _id: student._id,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const student = await Student.findOne({ email }).select('+password');
    if (!student) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcryptjs.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ studentId: student._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({
      success: true,
      message: 'Student logged in',
      token,
      student: {
        _id: student._id,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    const student = await Student.findById(req.studentId).populate('enrolledCourses');
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.logout = async (req, res) => {
  try {
    res.json({ success: true, message: 'Logged out' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ error: 'Both passwords required' });
    }

    const student = await Student.findById(req.studentId).select('+password');
    
    const isMatch = await bcryptjs.compare(oldPassword, student.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Current password incorrect' });
    }

    student.password = newPassword;
    await student.save();

    res.json({ success: true, message: 'Password changed' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ============================================
// ADMIN FUNCTIONS
// ============================================

exports.registerAdmin = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    if (username.length < 4) {
      return res.status(400).json({ error: 'Username min 4 characters' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password min 6 characters' });
    }

    let admin = await Admin.findOne({ username: username.toLowerCase() });
    if (admin) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    admin = new Admin({
      username: username.toLowerCase(),
      password,
      email: email || null
    });

    await admin.save();

    const token = jwt.sign(
      { adminId: admin._id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Admin registered',
      token,
      admin: {
        _id: admin._id,
        username: admin.username,
        email: admin.email
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const admin = await Admin.findOne({ username: username.toLowerCase() }).select('+password');
    
    if (!admin) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcryptjs.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { adminId: admin._id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Admin logged in',
      token,
      admin: {
        _id: admin._id,
        username: admin.username,
        email: admin.email,
        permissions: admin.permissions
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAdminDashboard = async (req, res) => {
  try {
    const Student = require('../models/Student');
    const Course = require('../models/Course');

    const totalStudents = await Student.countDocuments();
    const totalCourses = await Course.countDocuments();
    
    const courses = await Course.find();
    const totalEnrollments = courses.reduce((sum, course) => {
      return sum + (course.enrolledStudents?.length || 0);
    }, 0);

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const activeStudents = await Student.countDocuments({
      updatedAt: { $gte: sevenDaysAgo }
    });

    const topCourses = courses
      .map(course => ({
        courseCode: course.courseCode,
        courseName: course.courseName,
        enrolled: course.enrolledStudents?.length || 0,
        capacity: course.capacity,
        percentage: Math.round(((course.enrolledStudents?.length || 0) / course.capacity) * 100)
      }))
      .sort((a, b) => b.enrolled - a.enrolled)
      .slice(0, 5);

    const recentStudents = await Student.find()
      .select('firstName lastName email registrationNumber createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalCourses,
        totalEnrollments,
        activeStudents
      },
      topCourses,
      recentStudents
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCurrentAdmin = async (req, res) => {
  try {
    const admin = await Admin.findById(req.adminId).select('-password');
    res.json({ success: true, admin });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find().select('-password');
    res.json({ success: true, admins });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};