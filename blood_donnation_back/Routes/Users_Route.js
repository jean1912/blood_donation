const express = require('express');
const router = express.Router();
const User = require('../models/User_model');
const { validateUserCreation } = require('../Validators/Users_Validators');
const {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} = require('../Services/Users_Services');
const errorHandler = require('../Controllers/ErrorHandler');

const { verifyToken } = require('../Auth/authHandler');
require('dotenv').config();

if (process.env.P_STATUS !== 'Testing') {
    router.use(verifyToken);
}

router.get('/', getAllUsers);

router.get('/donor/:userID', getUserById);

router.post('/donor/create', validateUserCreation, createUser);

router.put('/donor/:userID', validateUserCreation, updateUser);

router.delete('/donor/:userID', deleteUser);

router.use(errorHandler);

module.exports = router;
