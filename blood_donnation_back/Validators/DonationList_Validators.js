const { body } = require('express-validator');

const validateDonationListCreation = [
    body('donor_id')
        .notEmpty().withMessage('Donor ID is required.')
        .isNumeric().withMessage('Donor ID must be numeric.'),
    body('donation_quantity')
        .notEmpty().withMessage('Donation quantity is required.')
        .isNumeric().withMessage('Donation quantity must be numeric.'),
    body('hospital_id')
        .notEmpty().withMessage('Hospital ID is required.')
        .isNumeric().withMessage('Hospital ID must be numeric.'),
    body('donation_time')
        .optional()
        .isISO8601().withMessage('Donation time must be a valid date.'),
];

module.exports = { validateDonationListCreation };
