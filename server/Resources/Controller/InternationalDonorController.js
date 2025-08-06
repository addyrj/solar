const db = require("../../DB/config")
const { Validator } = require("../Helper/Validator");

const Donor = db.donorSchema;

const createDonor = async (req, res, next) => {
    try {
        const { country, organisation, contactPerson, mobile, email, address, loginUserName, loginPassword } = req.body;
        const errorResponse = await Validator(req.body);
        if (errorResponse.length !== 0) {
            res.status(300).json({
                status: 300,
                message: errorResponse
            })
        } else {
            const info = {
                Country: country,
                Organisation: organisation,
                Contact: contactPerson,
                Mobile: mobile,
                Email: email,
                Address: address,
                Login: loginUserName,
                Pwd: loginPassword
            }

            await Donor.create(info)
                .then((result) => {
                    res.status(200).json({
                        status: 200,
                        message: "Donor is created successfull",
                        info: result
                    })
                })
                .catch((error) => {
                    res.status(300).json({
                        status: 300,
                        message: "Failed! Donor is not created",
                        info: error
                    })
                })
        }
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: error.message || error
        });
        next();
    }
}
const getAllDonor = async (req, res, next) => {
    try {
        const checkDonor = await Donor.findAll();
        if (checkDonor.length !== 0) {
            res.status(200).json({
                status: 200,
                message: 'Internation Donor data fetch succesfully',
                count: checkDonor.length,
                info: checkDonor
            })
        } else {
            return res.status(400).json({
                status: 400,
                message: 'Failed! Internation Donor not found'
            })
        }
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: error.message || error
        })
    }
    next();
}


module.exports = { getAllDonor, createDonor }