const { Model, DataTypes } = require('sequelize');
const sequelize = require('../Database/DbHandler');

class User extends Model {}

User.init({
    user_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    user_full_name: {
        type: DataTypes.STRING(150),
        allowNull: false,
    },
    user_email: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    user_phone: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    user_pass: {
        type: DataTypes.STRING(30),
        allowNull: false,
    },
    user_role: {
        type: DataTypes.ENUM('Manager', 'Hospital Employee'),
        allowNull: false,
    }
}, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: false,
});

module.exports = User;
