const Hospital = require('../models/Hospital_model');

const getAllHospitals = async function (req, res) {
    try {
        const hospitals = await Hospital.findAll();
        return res.json(hospitals);
    } catch (error) {
        console.error('Error fetching hospitals: ' + error.message);
        return res.status(500).json({ error: 'Error fetching hospitals' });
    }
};

const getHospitalById = async function (req, res) {
    const { hospitalID } = req.params; // Get hospitalID from URL parameters
    try {
        const hospital = await Hospital.findByPk(hospitalID);
        if (!hospital) {
            return res.status(404).json({ error: 'Hospital not found' });
        }
        return res.json(hospital);
    } catch (error) {
        console.error('Error fetching hospital: ' + error.message);
        return res.status(500).json({ error: 'Error fetching hospital' });
    }
};

const createHospital = async function (req, res) {
    const hospitalData = req.body; // Get hospital data from the request body
    try {
        const newHospital = await Hospital.create(hospitalData);
        return res.status(201).json(newHospital);
    } catch (error) {
        console.error('Error creating hospital: ' + error.message);
        return res.status(500).json({ error: 'Error creating hospital' });
    }
};

const updateHospital = async function (req, res) {
    const { hospitalID } = req.params; // Get hospitalID from URL parameters
    const hospitalData = req.body; // Get updated hospital data from the request body
    try {
        const hospital = await Hospital.findByPk(hospitalID);
        if (!hospital) {
            return res.status(404).json({ error: 'Hospital not found' });
        }
        const updatedHospital = await hospital.update(hospitalData);
        return res.json(updatedHospital);
    } catch (error) {
        console.error('Error updating hospital: ' + error.message);
        return res.status(500).json({ error: 'Error updating hospital' });
    }
};

const deleteHospital = async function (req, res) {
    const { hospitalID } = req.params; // Get hospitalID from URL parameters
    try {
        const hospital = await Hospital.findByPk(hospitalID);
        if (!hospital) {
            return res.status(404).json({ error: 'Hospital not found' });
        }
        await hospital.destroy();
        return res.json({ message: 'Hospital deleted successfully' });
    } catch (error) {
        console.error('Error deleting hospital: ' + error.message);
        return res.status(500).json({ error: 'Error deleting hospital' });
    }
};

module.exports = {
    getAllHospitals,
    getHospitalById,
    createHospital,
    updateHospital,
    deleteHospital,
};
