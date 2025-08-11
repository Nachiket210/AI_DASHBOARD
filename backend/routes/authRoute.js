// // const express=require('express')
// // const projectControllers=require("../controllers/projectControllers.js")
// // const { authMiddleware, requireRole } = require('../middleware/auth.js');
// // const app=express()
// // app.post('/projects', authMiddleware, requireRole('admin'), projectControllers.createProject);
// // app.get('/projects', authMiddleware, projectControllers.listProjects);

// // routes/auth.js (example using express + bcrypt + user model)
// const express = require('express');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const router = express.Router();
// const User = require('../models/User'); // adapt path

// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;
//   if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

//     // sign token - include minimal claims
//     const payload = {
//       id: user._id,
//       role: user.role,
//       email: user.email,
//     };

//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

//     // Option 1: return token in body
//     res.json({ token, user: payload });

//     // Option 2: set as httpOnly cookie (safer for some frontends)
//     // res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
//     // res.json({ user: payload });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");

router.post("/login", login);

module.exports = router;
