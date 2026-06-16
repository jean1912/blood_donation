const express = require('express');
const router = express.Router();
const {
    getAllHospitals,
    getHospitalById,
    createHospital,
    updateHospital,
    deleteHospital,
} = require('../Services/Hospitals_Services');

const { validateHospitalCreation } = require('../Validators/Hospital_Validator');
const { verifyToken } = require('../Auth/authHandler');
require('dotenv').config();

if (process.env.P_STATUS !== 'Testing') {
    router.use(verifyToken);
}

router.get('/', getAllHospitals);

router.get('/:hospitalID', getHospitalById);

router.post('/create', validateHospitalCreation, createHospital);

router.put('/:hospitalID', validateHospitalCreation, updateHospital);

router.delete('/:hospitalID', deleteHospital);


module.exports = router;
