const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const {
  registerAdmin,
  adminLogin,
  getAdminDashboard,
  getCurrentAdmin,
  getAllAdmins
} = require('../controllers/authController');

router.post('/register', registerAdmin);
router.post('/login', adminLogin);
router.get('/dashboard', adminAuth, getAdminDashboard);
router.get('/me', adminAuth, getCurrentAdmin);
router.get('/all', adminAuth, getAllAdmins);

module.exports = router;