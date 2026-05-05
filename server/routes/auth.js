const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  register,
  login,
  getCurrentUser,
  logout,
  changePassword
} = require('../controllers/authController');

router.post('/register', register);
// router.post('/register', registerAdmin);
router.post('/login', login);
router.get('/me', auth, getCurrentUser);
router.post('/logout', auth, logout);
router.put('/change-password', auth, changePassword);

module.exports = router;