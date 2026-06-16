const { Model, DataTypes } = require('sequelize');
const sequelize = require('../Database/DbHandler');

class Donor extends Model {}

Donor.init({
    donor_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    donor_full_name: {
        type: DataTypes.STRING(150),
        allowNull: false,
    },
    donor_id_type: {
        type: DataTypes.ENUM('Passport', 'National Id', 'Driver Liscence'),
        allowNull: true,
    },
    donor_id_info: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    donor_email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
            isEmail: true,
        },
    },
    donor_phone: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    donor_dob: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    donor_blood_type: {
        type: DataTypes.STRING(3),
        allowNull: false,
    },
}, {
    sequelize,
    modelName: 'Donor',
    tableName: 'donor',
    timestamps: false,
});

module.exports = Donor;
