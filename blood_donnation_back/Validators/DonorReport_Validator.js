const { body } = require('express-validator');

const validateDonorReportCreation = [
    body('donor_id')
        .notEmpty().withMessage('Donor ID is required.')
        .isNumeric().withMessage('Donor ID must be numeric.'),
    body('report_diagnosis')
        .notEmpty().withMessage('Diagnosis is required.')
        .isString().withMessage('Diagnosis must be a string.'),
    body('report_detail')
        .optional()
        .isString().withMessage('Report detail must be a string.'),
];

module.exports = { validateDonorReportCreation };
