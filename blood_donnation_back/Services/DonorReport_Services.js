const DonorReport = require('../models/DonorReport_model');

const getAllDonorReports = async function (req, res) {
    try {
        const reports = await DonorReport.findAll();
        return res.json(reports);
    } catch (error) {
        console.error('Error fetching donor reports: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donor reports' });
    }
};

const getDonorReportById = async function (req, res) {
    const { reportID } = req.params; // Get reportID from URL parameters
    try {
        const report = await DonorReport.findByPk(reportID);
        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }
        return res.json(report);
    } catch (error) {
        console.error('Error fetching donor report: ' + error.message);
        return res.status(500).json({ error: 'Error fetching donor report' });
    }
};

const createDonorReport = async function (req, res) {
    const reportData = req.body; // Get report data from the request body
    try {
        const newReport = await DonorReport.create(reportData);
        return res.status(201).json(newReport);
    } catch (error) {
        console.error('Error creating donor report: ' + error.message);
        return res.status(500).json({ error: 'Error creating donor report' });
    }
};

const updateDonorReport = async function (req, res) {
    const { reportID } = req.params; // Get reportID from URL parameters
    const reportData = req.body; // Get updated report data from the request body
    try {
        const report = await DonorReport.findByPk(reportID);
        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }
        const updatedReport = await report.update(reportData);
        return res.json(updatedReport);
    } catch (error) {
        console.error('Error updating donor report: ' + error.message);
        return res.status(500).json({ error: 'Error updating donor report' });
    }
};

const deleteDonorReport = async function (req, res) {
    const { reportID } = req.params; // Get reportID from URL parameters
    try {
        const report = await DonorReport.findByPk(reportID);
        if (!report) {
            return res.status(404).json({ error: 'Report not found' });
        }
        await report.destroy();
        return res.json({ message: 'Report deleted successfully' });
    } catch (error) {
        console.error('Error deleting donor report: ' + error.message);
        return res.status(500).json({ error: 'Error deleting donor report' });
    }
};

module.exports = {
    getAllDonorReports,
    getDonorReportById,
    createDonorReport,
    updateDonorReport,
    deleteDonorReport,
};
