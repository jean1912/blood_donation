const { Model, DataTypes } = require('sequelize');
const sequelize = require('../Database/DbHandler');

class Donation extends Model {}

Donation.init({
    donation_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    donor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'donor',
            key: 'donor_id',
        },
    },
    donation_quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'hospital',
            key: 'hospital_id',
        },
    },
    donation_time: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    sequelize,
    modelName: 'Donation',
    tableName: 'donation_list',
    timestamps: false,
});

Donation.associate = function(models) {
    Donation.belongsTo(models.Donor, { foreignKey: 'donor_id' });
    Donation.belongsTo(models.Hospital, { foreignKey: 'hospital_id' });
};

module.exports = Donation;
