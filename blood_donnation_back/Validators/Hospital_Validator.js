const { body } = require('express-validator');

const validateHospitalCreation = [
    body('hospital_name')
        .notEmpty().withMessage('Hospital name is required.')
        .isString().withMessage('Hospital name must be a string.'),
    body('hospital_address')
        .notEmpty().withMessage('Hospital address is required.')
        .isString().withMessage('Hospital address must be a string.'),
    body('hospital_num')
        .optional()
        .isNumeric().withMessage('Hospital number must be numeric.'),
    body('hospital_email')
        .optional()
        .isEmail().withMessage('Invalid email format.'),
];

module.exports = { validateHospitalCreation };
