const Donor = require('../models/Donor_model');

const getAllDonors = async function (req, res) {
    try {
        const donors = await Donor.findAll();
        return res.json(donors);
    } catch (error) {
        console.error('Error fetching donors: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donors' });
    }
};

const getDonorById = async function (req, res) {
    const { donorID } = req.params; // Get donorID from URL parameters
    try {
        const donor = await Donor.findByPk(donorID);
        if (!donor) {
            return res.status(404).json({ error: 'Donor not found' });
        }
        return res.json(donor);
    } catch (error) {
        console.error('Error fetching donor: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donor' });
    }
};

const createDonor = async function (req, res) {
    const donorData = req.body; // Get donor data from the request body
    try {
        const newDonor = await Donor.create(donorData);
        return res.status(201).json(newDonor);
    } catch (error) {
        console.error('Error creating donor: ' + error.message);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                error: 'Validation error',
                details: error.errors.map(err => err.message).join(', ')
            });
        }
        return res.status(500).json({ error: 'Error creating donor' });
    }
};

const updateDonor = async function (req, res) {
    const { donorID } = req.params; // Get donorID from URL parameters
    const donorData = req.body; // Get updated donor data from the request body
    try {
        const donor = await Donor.findByPk(donorID);
        if (!donor) {
            return res.status(404).json({ error: 'Donor not found' });
        }
        const updatedDonor = await donor.update(donorData);
        return res.json(updatedDonor);
    } catch (error) {
        console.error('Error updating donor: ' + error.message);
        return res.status(500).json({ error: 'Error updating donor' });
    }
};

const deleteDonor = async function (req, res) {
    const { donorID } = req.params; // Get donorID from URL parameters
    try {
        const donor = await Donor.findByPk(donorID);
        if (!donor) {
            return res.status(404).json({ error: 'Donor not found' });
        }
        await donor.destroy();
        return res.json({ message: 'Donor deleted successfully' });
    } catch (error) {
        console.error('Error deleting donor: ' + error.message);
        return res.status(500).json({ error: 'Error deleting donor' });
    }
};

module.exports = {
    getAllDonors,
    getDonorById,
    createDonor,
    updateDonor,
    deleteDonor,
};
