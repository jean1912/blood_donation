const express = require('express');
const router = express.Router();
const {
    getAllDonorReports,
    getDonorReportById,
    createDonorReport,
    updateDonorReport,
    deleteDonorReport,
} = require('../Services/DonorReport_Services'); 

const { validateDonorReportCreation } = require('../Validators/DonorReport_Validator'); 
const { verifyToken } = require('../Auth/authHandler');
require('dotenv').config();

if (process.env.P_STATUS !== 'Testing') {
    router.use(verifyToken);
}

router.get('/', getAllDonorReports);

router.get('/:reportID', getDonorReportById);

router.post('/create', validateDonorReportCreation, createDonorReport);

router.put('/:reportID', validateDonorReportCreation, updateDonorReport);

router.delete('/:reportID', deleteDonorReport);


module.exports = router;
