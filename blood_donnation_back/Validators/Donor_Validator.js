const { body } = require('express-validator');

const validateDonorCreation = [
    body('donor_full_name')
        .notEmpty().withMessage('Full name is required.')
        .isString().withMessage('Full name must be a string.'),
    body('donor_id_type')
        .optional()
        .isIn(['Passport', 'National Id', 'Driver Licence']).withMessage('Invalid ID type.'),
    body('donor_id_info')
        .notEmpty().withMessage('ID information is required.'),
    body('donor_email')
        .optional()
        .isEmail().withMessage('Invalid email format.'),
    body('donor_phone')
        .optional()
        .isNumeric().withMessage('Phone number must be numeric.'),
    body('donor_dob')
        .notEmpty().withMessage('Date of birth is required.')
        .isDate().withMessage('Must be a valid date.'),
    body('donor_blood_type')
        .notEmpty().withMessage('Blood type is required.')
        .isString().withMessage('Blood type must be a string.'),
];

module.exports = { validateDonorCreation };
