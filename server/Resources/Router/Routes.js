const uploadFiles = require("../Middleware/uploadfiles.js");

const express = require("express");
const { getAllSolarCharger, createSolarCharger,getSolarChargerById } = require("../Controller/ChargerController.js");
const {
    createNewDevice,
    getAllNewDevices,
    getNewDeviceById,
    updateNewDevice,
    deleteNewDevice
} = require("../Controller/NewDeviceController.js");
const { getAllLocalDevice, createLocalDevice, updateLocalDevice, deleteLocalDevice, getLocalDeviceById } = require("../Controller/BFootDeviceController.js");
const { eventHandler } = require("../Helper/Event.js");
const { getAllPartner, createPartner } = require("../Controller/InternatinalPartnerController.js");
const { getAllDonor, createDonor } = require("../Controller/InternationalDonorController.js");
const { getMobileDevice, createMobileDevice } = require("../Controller/MobileDeviceController.js");
const { getAdministrator, createAdmininstartor } = require("../Controller/AdminUserController.js");
const { loginAdmin, adminProfile, rememberMe, checkApi } = require("../Controller/LoginController.js");
const { AdminAuth } = require("../Middleware/Auth.js");

//////   initiate router    
const router = express.Router();


// New Device Routes ✅
router.get("/getNewDeviceList", AdminAuth, uploadFiles.none(), getAllNewDevices);
router.post("/createNewDevice", AdminAuth, uploadFiles.none(), createNewDevice);
router.get("/getNewDevice/:id", AdminAuth, uploadFiles.none(), getNewDeviceById);
router.put("/updateNewDevice/:id", AdminAuth, uploadFiles.none(), updateNewDevice);
router.delete("/deleteNewDevice/:id", AdminAuth, uploadFiles.none(), deleteNewDevice);
//  get solar charger
router.get("/getSolarCharger", AdminAuth, uploadFiles.none(), getAllSolarCharger)
//  create solar charger
router.post("/createSolarCharger", AdminAuth, uploadFiles.none(), createSolarCharger)
//  get solar charger by id 
router.get('/getSolarChargerById/:id',AdminAuth, uploadFiles.none(), getSolarChargerById);

// Update local solar device detail
router.put("/updateLocalDevice/:id", AdminAuth, uploadFiles.none(), updateLocalDevice);

// Delete local solar device detail
router.delete("/deleteLocalDevice/:id", AdminAuth, uploadFiles.none(), deleteLocalDevice);

// Get local solar device by ID
router.get("/getLocalDevice/:id", AdminAuth, uploadFiles.none(), getLocalDeviceById);
//  get local solar device detail
router.get("/getLocalDevDetail", AdminAuth, uploadFiles.none(), getAllLocalDevice)

//  create local solar device detail
router.post("/createLocalDevice", AdminAuth, uploadFiles.none(), createLocalDevice)
// get internation partner
router.get("/getInternationPartner", AdminAuth, uploadFiles.none(), getAllPartner)

//  create internation partner
router.post("/createInternationalPartner", AdminAuth, uploadFiles.none(), createPartner)

// get all donor
router.get("/getInternationDonor", AdminAuth, uploadFiles.none(), getAllDonor)

//  create internation donor
router.post("/createInternationalDonor", AdminAuth, uploadFiles.none(), createDonor)



//  get mobileDevice
router.get("/getMobileDevice", AdminAuth, uploadFiles.none(), getMobileDevice)

//  create mobile device
router.post("/createMobileDevice", AdminAuth, uploadFiles.none(), createMobileDevice)

//  get mobileDevice
router.get("/getUserDevice", AdminAuth, uploadFiles.none(), getAdministrator)

//  create administrator
router.post("/createAdmininstartor", AdminAuth, uploadFiles.none(), createAdmininstartor)

//  login admin
router.post("/loginAdmin", uploadFiles.none(), loginAdmin)

//  admin profile
router.get("/adminProfile", AdminAuth, uploadFiles.none(), adminProfile)

//  admin profile
router.get("/rememberMe", AdminAuth, uploadFiles.none(), rememberMe)

//  server event
router.get("/event/:id/:count", uploadFiles.none(), eventHandler)

//  check api
router.get("/checkApi", uploadFiles.none(), checkApi)

//////   get image router
router.use('/images', express.static(process.cwd() + '/files'))

module.exports = router