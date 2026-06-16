const express = require('express');
const router = express.Router();
const {
    getAllDonors,
    getDonorById,
    createDonor,
    updateDonor,
    deleteDonor,
} = require('../Services/Donor_Services'); 

const { validateDonorCreation } = require('../Validators/Donor_Validator');
const { verifyToken } = require('../Auth/authHandler');
require('dotenv').config();

if (process.env.P_STATUS !== 'Testing') {
    router.use(verifyToken);
}

router.get('/', getAllDonors);

router.get('/:donorID', getDonorById);

router.post('/create', validateDonorCreation, createDonor);

router.put('/:donorID', validateDonorCreation, updateDonor);

router.delete('/:donorID', deleteDonor);

// router.use(errorHandler);

module.exports = router;
