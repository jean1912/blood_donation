console.log("MYSQL SERVER RUNNING");
const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./Database/DbHandler');

const userRoutes = require('./Routes/Users_Route');
const donorRoutes = require('./Routes/Donor_Routes');
const donationListRoutes = require('./Routes/DonationList_Routes');
const donorReportRoutes = require('./Routes/DonorReport_Routes');
const hospitalRoutes = require('./Routes/Hospital_Routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/donations', donationListRoutes);
app.use('/api/reports', donorReportRoutes);
app.use('/api/hospitals', hospitalRoutes);

// Test MySQL Database Connection
app.get('/test-db', async (req, res) => {
    try {
        await sequelize.authenticate();

        res.status(200).json({
            success: true,
            message: 'MySQL connected successfully'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'MySQL connection failed',
            error: error.message
        });

    }
});

// Sync Sequelize Models and Start Server
sequelize.sync()
    .then(() => {

        console.log('Sequelize models synchronized with the database');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    })
    .catch((error) => {

        console.error('Database connection error:', error);

    });