module.exports = (sequelize, DataTypes) => {
    const BFootDonorSchema = sequelize.define("bfootdonor", {
        ID: {
            primaryKey: true,
            autoIncrement: true,
            type: DataTypes.INTEGER,
            unique: true,
            allowNull: false,
        },
        Country: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Organisation: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Contact: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Mobile: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Email: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Login: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        Pwd: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    },
        { tableName: 'bfootdonor' }
    );
    return BFootDonorSchema;
};
