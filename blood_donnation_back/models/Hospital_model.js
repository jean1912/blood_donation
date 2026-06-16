const { Model, DataTypes } = require('sequelize');
const sequelize = require('../Database/DbHandler');

class Hospital extends Model {}

Hospital.init({
    hospital_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    hospital_name: {
        type: DataTypes.STRING(30),
        allowNull: false,
    },
    hospital_address: {
        type: DataTypes.STRING(250),
        allowNull: false,
    },
    hospital_num: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    hospital_email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
            isEmail: true,
        },
    },
}, {
    sequelize,
    modelName: 'Hospital',
    tableName: 'hospital',
    timestamps: false,
});

module.exports = Hospital;
