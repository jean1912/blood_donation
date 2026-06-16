const Donation = require('../models/DonationList_model');  
const { Op } = require('sequelize');

const getAllDonations = async function (req, res) {
    try {
        const donations = await Donation.findAll({
            include: [
                { model: Donor, required: true }, 
                { model: Hospital, required: true } 
            ]
        });
        return res.json(donations);
    } catch (error) {
        console.error('Error fetching donations: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donations' });
    }
};

const getDonationById = async function (req, res) {
    const { donationID } = req.params; // Get donationID from URL parameters
    try {
        const donation = await Donation.findByPk(donationID, {
            include: [
                { model: Donor, required: true },
                { model: Hospital, required: true }
            ]
        });
        if (!donation) {
            return res.status(404).json({ error: 'Donation not found' });
        }
        return res.json(donation);
    } catch (error) {
        console.error('Error fetching donation: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donation' });
    }
};

const createDonation = async function (req, res) {
    const donationData = req.body; // Get donation data from the request body
    try {
        const newDonation = await Donation.create(donationData);
        return res.status(201).json(newDonation);
    } catch (error) {
        console.error('Error creating donation: ' + error.message);
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({
                error: 'Validation error',
                details: error.errors.map(err => err.message).join(', ')
            });
        }
        return res.status(500).json({ error: 'Error creating donation' });
    }
};

const updateDonation = async function (req, res) {
    const { donationID } = req.params; // Get donationID from URL parameters
    const donationData = req.body; // Get updated donation data from the request body
    try {
        const donation = await Donation.findByPk(donationID);
        if (!donation) {
            return res.status(404).json({ error: 'Donation not found' });
        }
        const updatedDonation = await donation.update(donationData);
        return res.json(updatedDonation);
    } catch (error) {
        console.error('Error updating donation: ' + error.message);
        return res.status(500).json({ error: 'Error updating donation' });
    }
};

const deleteDonation = async function (req, res) {
    const { donationID } = req.params; // Get donationID from URL parameters
    try {
        const donation = await Donation.findByPk(donationID);
        if (!donation) {
            return res.status(404).json({ error: 'Donation not found' });
        }
        await donation.destroy();
        return res.json({ message: 'Donation deleted successfully' });
    } catch (error) {
        console.error('Error deleting donation: ' + error.message);
        return res.status(500).json({ error: 'Error deleting donation' });
    }
};

const getDonationsByDonorId = async function (req, res) {
    const { donorID } = req.params; // Get donorID from URL parameters
    try {
        const donations = await Donation.findAll({
            where: { donor_id: donorID },
            include: [
                { model: Hospital, required: true }
            ]
        });
        return res.json(donations);
    } catch (error) {
        console.error('Error fetching donations by donor ID: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donations by donor ID' });
    }
};


module.exports = {
    getAllDonations,
    getDonationById,
    createDonation,
    updateDonation,
    deleteDonation,
    getDonationsByDonorId,
};
