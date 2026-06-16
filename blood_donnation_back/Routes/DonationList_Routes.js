const express = require('express');
const router = express.Router();
const {
    getAllDonations,
    getDonationById,
    createDonation,
    updateDonation,
    deleteDonation,
} = require('../Services/DonationList_Services');

const { validateDonationListCreation } = require('../Validators/DonationList_Validators');
const { verifyToken } = require('../Auth/authHandler');
const errorHandler = require('../Controllers/ErrorHandler');
require('dotenv').config();

if (process.env.P_STATUS !== 'Testing') {
    router.use(verifyToken);
}

router.get('/', getAllDonations);

router.get('/:donationID', getDonationById);

router.post('/create', validateDonationListCreation, createDonation);

router.put('/:donationID', validateDonationListCreation, updateDonation);

router.delete('/:donationID', deleteDonation);

router.use(errorHandler);

module.exports = router;
