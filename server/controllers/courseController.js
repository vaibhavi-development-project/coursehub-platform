const Course = require('../models/Course');
const Student = require('../models/Student');

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('enrolledStudents', 'firstName lastName email');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get course by ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('enrolledStudents');
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create course
exports.createCourse = async (req, res) => {
  try {
    const { courseCode, courseName, description, credits, instructor, semester, capacity, schedule } = req.body;

    // Validate required fields
    if (!courseCode || !courseName || !credits || !instructor || !semester || !capacity) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Check if course code exists
    const existingCourse = await Course.findOne({ courseCode });
    if (existingCourse) {
      return res.status(400).json({ error: 'Course code already exists' });
    }

    // Create course
    const course = new Course({
      courseCode,
      courseName,
      description,
      credits,
      instructor,
      semester,
      capacity,
      schedule
    });

    // Save course
    await course.save();
    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update course
exports.updateCourse = async (req, res) => {
  try {
    const { courseCode, courseName, description, credits, instructor, semester, capacity, schedule } = req.body;

    // Build update object
    const updateData = {};
    if (courseCode) updateData.courseCode = courseCode;
    if (courseName) updateData.courseName = courseName;
    if (description) updateData.description = description;
    if (credits) updateData.credits = credits;
    if (instructor) updateData.instructor = instructor;
    if (semester) updateData.semester = semester;
    if (capacity) updateData.capacity = capacity;
    if (schedule) updateData.schedule = schedule;

    // Update course
    const course = await Course.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).populate('enrolledStudents');

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json({ message: 'Course updated successfully', course });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete course
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Remove course from all students
    await Student.updateMany(
      { enrolledCourses: req.params.id },
      { $pull: { enrolledCourses: req.params.id } }
    );

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Enroll student in course
exports.enrollStudent = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.userId;

    const course = await Course.findById(courseId);
    const student = await Student.findById(studentId);

    // Validate
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Check capacity
    if (course.enrolledStudents.length >= course.capacity) {
      return res.status(400).json({ error: 'Course is at full capacity' });
    }

    // Check if already enrolled
    if (course.enrolledStudents.includes(studentId)) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }

    // Enroll student
    course.enrolledStudents.push(studentId);
    student.enrolledCourses.push(courseId);

    await course.save();
    await student.save();

    res.json({ message: 'Enrolled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Unenroll student from course
exports.unenrollStudent = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.userId;

    const course = await Course.findById(courseId);
    const student = await Student.findById(studentId);

    // Validate
    if (!course || !student) {
      return res.status(404).json({ error: 'Course or Student not found' });
    }

    // Unenroll student
    course.enrolledStudents = course.enrolledStudents.filter(id => id.toString() !== studentId);
    student.enrolledCourses = student.enrolledCourses.filter(id => id.toString() !== courseId);

    await course.save();
    await student.save();

    res.json({ message: 'Unenrolled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get course statistics
exports.getCourseStats = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('enrolledStudents');

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Calculate stats
    const totalEnrolled = course.enrolledStudents.length;
    const availableSeats = course.capacity - totalEnrolled;
    const enrollmentPercentage = ((totalEnrolled / course.capacity) * 100).toFixed(2);

    const stats = {
      courseName: course.courseName,
      courseCode: course.courseCode,
      totalEnrolled,
      capacity: course.capacity,
      availableSeats,
      enrollmentPercentage: `${enrollmentPercentage}%`,
      instructor: course.instructor,
      semester: course.semester
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get students in course
exports.getCourseStudents = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('enrolledStudents', 'firstName lastName email registrationNumber');

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Format response
    const courseStudents = {
      courseCode: course.courseCode,
      courseName: course.courseName,
      totalEnrolled: course.enrolledStudents.length,
      students: course.enrolledStudents
    };

    res.json(courseStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Search courses
exports.searchCourses = async (req, res) => {
  try {
    const { query } = req.query;

    // Validate query
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    // Search courses
    const courses = await Course.find({
      $or: [
        { courseCode: { $regex: query, $options: 'i' } },
        { courseName: { $regex: query, $options: 'i' } },
        { instructor: { $regex: query, $options: 'i' } }
      ]
    });

    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};