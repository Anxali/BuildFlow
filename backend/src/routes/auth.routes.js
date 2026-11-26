const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser, getCurrentUser, getAllUsers } = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');


router.post('/register', registerUser);

router.post('/login', loginUser);

router.post('/logout', logoutUser);

router.get('/current', authMiddleware, getCurrentUser);

router.get('/allUsers', authMiddleware, getAllUsers);

module.exports = router;