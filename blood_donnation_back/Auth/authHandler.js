const jwt = require('jsonwebtoken');
require('dotenv').config();

const secretKey = process.env.AUTH_KEY;

const generateToken = (user) => {
  const payload = {
    id: user.UserID,
    email: user.Email,
    UserType: user.UserType,
  };

  const token = jwt.sign(payload, secretKey, { expiresIn: '5s' });

  return token;
};

const generateRefreshToken = (UserID) => {
  const payload = {
    user_id: UserID,
  };

  const refreshToken = jwt.sign(payload, secretKey, { expiresIn: '1h' });

  return refreshToken;
}

const generateResetToken = (userId) => {
  const payload = { id: userId };
  const resetToken = jwt.sign(payload, secretKey, { expiresIn: '1h' });
  return resetToken;
};

const isTokenExpired = (token) => {
  try {
    const { exp } = jwt.decode(token);
    if (!exp) {
      return false;
    }
    const currentTime = Date.now().valueOf() / 1000;
    return currentTime > exp;
  } catch (err) {
    console.error('Error decoding token:', err);
    return false;
  }
};

const verifyToken = (req, res, next) => {
  const token = req.cookies.secureAccount || req.headers.authorization;
  console.log("WW11", token);

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized! Token Missing' });
  }

  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    req.user = decoded;
    next();
  });
};

const checkRememberMe = (req, res, next) => {
  const token = req.cookies.secureAccount;
  if (token) {
    try {
      const decoded = jwt.verify(token, secretKey);
      console.log('Decoded token payload:', decoded);
      req.user = decoded;
      next();
    } catch (err) {
      next();
    }
  } else {
    next();
  }
};

const verifyUser = (req, res, next) => {
  const requestedUserId = getUserIdFromToken(req.params.userId || req.params.userID);
  const loggedInUserId = getUserIdFromToken(req.cookies.auth_token || req.cookies.secureAccount);

  console.log('Requested user ID:', requestedUserId);
  console.log('Logged in user ID:', loggedInUserId);

  if (!loggedInUserId || !requestedUserId) {
    return res.status(401).json({ error: 'Unauthorized! Somthing Went wrong' });
  }

  if (requestedUserId.toString() !== loggedInUserId.toString()) {
    return res.status(403).json({ error: 'Access denied. You do not have permission to access this data.' });
  }

  next();
}

const getUserIdFromToken = (token) => {
  try {
    console.log('Token to decode:', token);
    const decoded = jwt.verify(token, secretKey);
    console.log('Decoded token payload:', decoded);
    return decoded.id;
  } catch (err) {
    console.error(err);
    return null;
  }
};

const getUserIdFromRefreshToken = (token) => {
  try {
    console.log('Token to decode:', token);
    const decoded = jwt.verify(token, secretKey);
    console.log('Decoded token payload:', decoded);
    return decoded.user_id;
  } catch (err) {
    console.error(err);
    return null;
  }
};


const getUserTypeFromToken = (token) => {
  try {
    console.log('Token to decode:', token);
    const decoded = jwt.verify(token, secretKey);
    console.log('Decoded token payload:', decoded);
    return decoded.UserType;
  } catch (err) {
    console.error(err);
    return null;
  }

}

const getUserMail = (token) => {
  try {
    const decode = jwt.verify(token, secretKey);
    return decode.Email;
  } catch (err) {
    return null;
  }
}

const verifyIfTokenExpired = (token) => {
  try {
    jwt.verify(token, secretKey);
    return { expired: false };
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return { expired: true };
    } else {
      return { expired: false };
    }
  }
};


module.exports = { generateToken, getUserIdFromRefreshToken, generateResetToken, generateRefreshToken, getUserIdFromToken, verifyToken, checkRememberMe, verifyUser, getUserTypeFromToken, isTokenExpired, getUserMail, verifyIfTokenExpired };