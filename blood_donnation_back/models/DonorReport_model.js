const { Model, DataTypes } = require('sequelize');
const sequelize = require('../Database/DbHandler');

class DonorReport extends Model {}

DonorReport.init({
    report_id: {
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
    report_diagnosis: {
        type: DataTypes.STRING(30),
        allowNull: false,
    },
    report_detail: {
        type: DataTypes.STRING(250),
        allowNull: true,
    },
}, {
    sequelize,
    modelName: 'DonorReport',
    tableName: 'donor_report',
    timestamps: false,
});

DonorReport.associate = function(models) {
    DonorReport.belongsTo(models.Donor, { foreignKey: 'donor_id' });
};

module.exports = DonorReport;
