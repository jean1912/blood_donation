const { body } = require('express-validator');

const validateUserCreation = [
    body('user_full_name')
        .notEmpty().withMessage('Full name is required.')
        .isString().withMessage('Full name must be a string.'),
    body('user_email')
        .optional()
        .isEmail().withMessage('Invalid email format.'),
    body('user_phone')
        .optional()
        .isNumeric().withMessage('Phone number must be numeric.'),
    body('user_pass')
        .notEmpty().withMessage('Password is required.')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
    body('user_role')
        .notEmpty().withMessage('User role is required.')
        .isIn(['Manager', 'Hospital Employee']).withMessage('Invalid user role.'),
];

module.exports = { validateUserCreation };
