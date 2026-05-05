const Student = require('../models/Student');

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('enrolledCourses').select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enrolledCourses').select('-password');
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create student
exports.createStudent = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, dateOfBirth, gender, address } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !dateOfBirth || !gender) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Check if email exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Generate registration number
    const registrationNumber = 'REG' + Date.now();

    // Create new student
    const student = new Student({
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      registrationNumber
    });

    // Save student
    await student.save();
    res.status(201).json({ message: 'Student created successfully', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  try {
    const { firstName, lastName, phone, address, dateOfBirth, gender, status, gpa } = req.body;

    // Build update object with provided fields
    const updateData = {};
    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (phone) updateData.phone = phone;
    if (dateOfBirth) updateData.dateOfBirth = dateOfBirth;
    if (gender) updateData.gender = gender;
    if (address) updateData.address = address;
    if (status) updateData.status = status;
    if (gpa) updateData.gpa = gpa;

    // Update student
    const student = await Student.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).populate('enrolledCourses');

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search students
exports.searchStudents = async (req, res) => {
  try {
    const { query } = req.query;

    // Validate query
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    // Search in firstName, lastName, email, registrationNumber
    const students = await Student.find({
      $or: [
        { firstName: { $regex: query, $options: 'i' } },
        { lastName: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { registrationNumber: { $regex: query, $options: 'i' } }
      ]
    }).select('-password');

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student statistics
exports.getStudentStats = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enrolledCourses');

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Calculate stats
    const totalCourses = student.enrolledCourses.length;
    const totalCredits = student.enrolledCourses.reduce((sum, course) => sum + course.credits, 0);

    const stats = {
      totalCourses,
      totalCredits,
      gpa: student.gpa,
      status: student.status,
      enrollmentDate: student.enrollmentDate
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrollment history
exports.getEnrollmentHistory = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate({
      path: 'enrolledCourses',
      select: 'courseCode courseName credits semester'
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Format response
    const enrollmentHistory = {
      studentId: student._id,
      studentName: `${student.firstName} ${student.lastName}`,
      enrollmentDate: student.enrollmentDate,
      enrolledCourses: student.enrolledCourses
    };

    res.json(enrollmentHistory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};