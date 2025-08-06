const db = require("../../DB/config");
const isEmpty = require("lodash.isempty");
const { Validator } = require("../Helper/Validator");

const UserDevice = db.userDevice;

const createAdmininstartor = async (req, res, next) => {
    try {
        const { uid, userId, addTime, rights } = req.body;
        const errorResponse = await Validator(req.body);
        if (errorResponse.length !== 0) {
            return res.status(300).json({
                status: 300,
                message: errorResponse,
            });
        } else {
            const info = {
                UID: uid,
                UserID: userId,
                AddTime: addTime,
                Rights: rights,
            };

            await UserDevice.create(info)
                .then((result) => {
                    return res.status(200).json({
                        status: 200,
                        message: "User Device is created successfull",
                        info: result
                    })
                })
                .catch((error) => {
                    return res.status(300).json({
                        status: 300,
                        message: "Failed! User Device is not created",
                        info: result
                    })
                });
        }
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: error.message || error,
        });
    }
};

const getAdministrator = async (req, res, next) => {
    try {
        const checkUserDevice = await UserDevice.findAll();
        if (checkUserDevice.length !== 0) {
            res.status(200).json({
                status: 200,
                message: "User Device data fetch succesfully",
                count: checkUserDevice.length,
                info: checkUserDevice,
            });
        } else {
            return res.status(400).json({
                status: 400,
                message: "Failed! User Device not found",
            });
        }
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: error.message || error,
        });
    }
    next();
};

module.exports = { getAdministrator, createAdmininstartor };
