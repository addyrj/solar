const db = require("../../DB/config");
const isEmpty = require("lodash.isempty");
const { Validator } = require("../Helper/Validator");

const solarcharger = db.solarCharger;
const bfootdevlocdetails = db.newdevicelocationdetails;

const { Op } = require("sequelize");

const createSolarCharger = async (req, res) => {
  try {
    console.log('Received payload:', JSON.stringify(req.body, null, 2));
    
    const { UID, data = [] } = req.body;

    if (!UID || !Array.isArray(data) || data.length === 0) {
      return res.status(400).json({
        status: 400,
        message: "UID and data array are required",
      });
    }

    const roundToSecond = (date) =>
      new Date(Math.floor(new Date(date).getTime() / 1000) * 1000);

    const dataArray = data.map((item) => {
      console.log('Processing item:', JSON.stringify(item, null, 2));
      return {
        Location: UID,
        UID,
        PvVolt: item.PvVolt ? parseFloat(item.PvVolt) : null,
        PvCur: item.PvCur ? parseFloat(item.PvCur) : null,
        BatVoltage: item.BatVoltage ? parseFloat(item.BatVoltage) : null,
        BatCurrent: item.BatCurrent ? parseFloat(item.BatCurrent) : null,
        LoadVoltage: item.LoadVoltage ? parseFloat(item.LoadVoltage) : null,
        LoadCurrent: item.LoadCurrent ? parseFloat(item.LoadCurrent) : null,
        BatKWh: item.BatKWh ? parseFloat(item.BatKWh) : null,
        PVKWh: item.PVKWh ? parseFloat(item.PVKWh) : null,
        Temperature: item.Temperature ? parseFloat(item.Temperature) : null,
        RecordTime: roundToSecond(item.RecordTime),
        Time: new Date(),
        IP: item.IP || req.ip || "Not Set",
      };
    });

    console.log('Data to be inserted:', JSON.stringify(dataArray, null, 2));

    // Extract RecordTimes
    const recordTimesToCheck = dataArray.map((d) => d.RecordTime);

    // Fetch existing records with same UID and RecordTime
    const existingRecords = await solarcharger.findAll({
      where: {
        UID,
        RecordTime: {
          [Op.in]: recordTimesToCheck,
        },
      },
      attributes: ["RecordTime"],
    });

    const existingTimes = new Set(
      existingRecords.map((r) => roundToSecond(r.RecordTime).toISOString())
    );

    // Filter out already existing records
    const filteredDataArray = dataArray.filter(
      (d) => !existingTimes.has(roundToSecond(d.RecordTime).toISOString())
    );

    if (filteredDataArray.length === 0) {
      return res.status(200).json({
        status: 200,
        message: "No new records to insert. All entries already exist.",
        inserted: 0,
        data: [],
      });
    }

    const insertedData = await solarcharger.bulkCreate(filteredDataArray, {
      returning: true,
    });

    return res.status(200).json({
      status: 200,
      message: "Solar charger data inserted successfully",
      inserted: insertedData.length,
      data: insertedData,
    });
  } catch (error) {
    console.error("Error inserting solar charger data:", error);
    res.status(500).json({
      status: 500,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getAllSolarCharger = async (req, res, next) => {
    try {
        // Fetch all records without filtering for unique locations
        const allChargerData = await solarcharger.findAll({
            order: [['ID', 'DESC']] // Optional: order by ID descending
        });

        if (allChargerData.length !== 0) {
            res.status(200).json({
                status: 200,
                message: 'Solar charger data fetched successfully',
                count: allChargerData.length,
                info: allChargerData.map(item => ({
                    ID: item.ID,
                    Location: item.Location,
                    UID: item.UID,
                    BatVoltage: item.BatVoltage,
                    BatCurrent: item.BatCurrent,
                    PvVolt: item.PvVolt,
                    PvCur: item.PvCur,
                    LoadVoltage: item.LoadVoltage,
                    LoadCurrent: item.LoadCurrent,
                    BatKWh: item.BatKWh,
                    PVKWh: item.PVKWh,
                    Temperature: item.Temperature,
                    Time: item.Time,
                    RecordTime: item.RecordTime,
                    IP: item.IP
                }))
            });
        } else {
            return res.status(404).json({
                status: 404,
                message: 'No solar charger data found'
            });
        }
    } catch (error) {
        console.error("Error fetching solar charger data:", error);
        return res.status(500).json({
            status: 500,
            error: true,
            message: error.message || 'Internal Server Error'
        });
    }
};




const getSolarChargerById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const chargerData = await solarcharger.findOne({ where: { ID: id } });

        if (!chargerData) {
            return res.status(404).json({
                status: 404,
                message: "Device not found",
            });
        }

        res.status(200).json({
            status: 200,
            message: "Solar charger data fetched successfully",
            data: {
                ID: chargerData.ID,
                UID: chargerData.UID,
                Location: chargerData.Location,
                PvVolt: chargerData.PvVolt,
                PvCur: chargerData.PvCur,
                BatVoltage: chargerData.BatVoltage,
                BatCurrent: chargerData.BatCurrent,
                LoadVoltage: chargerData.LoadVoltage,
                LoadCurrent: chargerData.LoadCurrent,
                BatKWh: chargerData.BatKWh,
                PVKWh: chargerData.PVKWh,
                Temperature: chargerData.Temperature,
                Time: chargerData.Time,
                RecordTime: chargerData.RecordTime,
                IP: chargerData.IP
            }
        });
    } catch (error) {
        console.error("Error fetching solar charger by ID:", error);
        res.status(500).json({
            status: 500,
            message: error.message || "Internal Server Error",
        });
    }
};



module.exports = { createSolarCharger, getAllSolarCharger,getSolarChargerById }