const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User_model');
const authHandler = require('../Auth/authHandler');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const secretKey = process.env.AUTH_KEY;




router.get('/', (req, res) => {
  res.render('signupViews/signup', { error: null, infoMessage: null });
});

router.post('/', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = await User.findOne({ where: { Email: email } });
    if (existingUser) {
      return res.status(400).render('signupViews/signup', { error: 'User with this email already exists' });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);


    const newUser = await User.create({
      Username: username,
      Email: email,
      Password: hashedPassword,
      UserType: 'Moviegoer',
      isVerified: false,
    });


    res.status(201).render('signupViews/signup', { error: null, message: 'User registered successfully. Please check your email for verification.' });
  } catch (error) {
    console.error('Error registering user: ' + error.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;