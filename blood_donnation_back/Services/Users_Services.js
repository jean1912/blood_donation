const User = require('../models/User_model');
const bcrypt = require('bcryptjs');
const saltRounds = 10;

// Get all users
const getAllUsers = async function (req, res, next) {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error('Error fetching users: ' + error.message);
        next(error);
    }
};

const getUserById = async function (req, res, next) {
    const userID = req.params.userID;

    try {
        const user = await User.findByPk(userID);
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    } catch (error) {
        console.error('Error fetching user: ' + error.message);
        next(error);
    }
};

const createUser = async function (req, res, next) {

    const {
        user_full_name,
        user_email,
        user_phone,
        user_pass,
        user_role
    } = req.body;

    try {

        const hashedPassword = await bcrypt.hash(user_pass, saltRounds);

        const user = await User.create({
            user_full_name,
            user_email,
            user_phone,
            user_pass: hashedPassword,
            user_role
        });

        res.status(201).json({
            message: 'User created successfully',
            user
        });

    } catch (error) {

        console.error('Error creating user: ' + error.message);
        next(error);

    }
};

const updateUser = async function (req, res, next) {
    const userID = req.params.userID;
    const { Username, Email, Password, UserType, isVerified } = req.body;

    try {
        const user = await User.findByPk(userID);
        if (user) {
            if (Password) {
                const hashedPassword = await bcrypt.hash(Password, saltRounds);
                await user.update({ Username, Email, Password: hashedPassword, UserType, isVerified });
            } else {
                await user.update({ Username, Email, UserType, isVerified });
            }
            res.status(200).json({ message: 'User updated successfully', user });
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    } catch (error) {
        console.error('Error updating user: ' + error.message);
        next(error);
    }
};

const deleteUser = async function (req, res, next) {
    const userID = req.params.userID;

    try {
        const user = await User.findByPk(userID);
        if (user) {
            await user.destroy();
            res.status(204).json({ message: 'User deleted successfully' });
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    } catch (error) {
        console.error('Error deleting user: ' + error.message);
        next(error);
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};
