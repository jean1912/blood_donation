const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User_model');
const { generateToken, checkRememberMe, generateRefreshToken } = require('../Auth/authHandler');



router.get('/', checkRememberMe, (req, res) => {
  console.log("req.user", req.user);
  if (req.user) {
    const userIdTok = generateToken(req.user.id);
    console.log("userIdTok", userIdTok);
    return res.redirect(`/api/dashboard/user_overview/${userIdTok}`);
  }
  const message = req.query.message || null;
  res.render('loginViews/login', { error: null, infoMessage: message });
});


router.post('/', async (req, res) => {

  const INVALID_CREDENTIALS = 'Invalid email or password';
  const VERIFY_EMAIL = 'Please verify your email';
  const STAFF_LOGIN_UNSUPPORTED = 'Staff login is not supported';
  const STATUS_BAD_REQUEST = 400;


  try {
    const { email, password, 'remember-me': rememberMe } = req.body;
    const user = await User.findOne({ where: { Email: email } });

    if (!user || !(await bcrypt.compare(password, user.Password))) {
      return res.status(STATUS_BAD_REQUEST).render('loginViews/login', { error: INVALID_CREDENTIALS });
    }

    if (!user.IsVerified && user.UserType !== 'Staff') {
      return res.status(STATUS_BAD_REQUEST).render('loginViews/login', { error: VERIFY_EMAIL });
    }

    if (user.UserType === 'Staff') {
      const token = generateToken(user);
      const rToken = generateRefreshToken(user.UserID);

      const cookieOptions = {
        httpOnly: true,
      };

      res.cookie('auth_token', token, cookieOptions);
      res.cookie('refresh_token', rToken, cookieOptions);

      res.status(200).redirect(`dashboard/admin_overview/${token}`);
    }  
   
    const tokenExpiration = rememberMe ? '7d' : '1h';
    const token = generateToken(user, tokenExpiration);

    const cookieOptions = {
      httpOnly: true,
      maxAge: rememberMe ? 604800000 : 3600000
    };
    res.cookie('auth_token', token, cookieOptions);


    res.status(200).redirect(`dashboard/user_overview/${token}`);
  } catch (error) {
    console.error('Error during login: ' + error.message);
    res.status(500).render('loginViews/login', { error: 'Internal Server Error' });
  }
});

module.exports = router;