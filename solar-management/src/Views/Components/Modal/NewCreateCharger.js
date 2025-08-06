
import React, { useState } from 'react'
import axios from "axios"
import { useDispatch } from 'react-redux'
import { changeApistate, setLoader } from '../../../Database/Action/ConstantAction';
import { postHeaderWithToken } from '../../../Database/Utils';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const CreateNewCharger = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [chargerInfo, setChargerInfo] = useState({
        UID: "",
        Country: "",
        State: "",
        District: "",
        Block: "",
        VillageName: "",
        NameOfBeneficiary: "",
        BeneficiaryPno: "",
        Location: "",
        SolarEngineerName: "",
        SolarEngineerPno: "",
        GCName: "",
        GCPhoneNumber: ""
    });

    const handleChange = (e) => {
        setChargerInfo({ ...chargerInfo, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        // Basic validation - expand as needed
        if (!chargerInfo.UID) {
            toast.error("UID is required");
            return false;
        }
        if (!chargerInfo.Country) {
            toast.error("Country is required");
            return false;
        }
        // Add more validations as needed
        return true;
    };

    const createChargerController = async () => {
        if (!validateForm()) return;

        try {
            const token = await postHeaderWithToken();
            dispatch(setLoader(true));

            const response = await axios.post(
                process.env.REACT_APP_BASE_URL + "createNewDevice", // Changed endpoint
                chargerInfo, // Send as JSON instead of FormData
                token
            );

            if (response.data.status === 200) {
                toast.success(response.data.message);
                dispatch(changeApistate());
                // Close modal or redirect
            }
        } catch (error) {
            console.error("Error creating device:", error);
            if (error?.response?.data?.status === 302) {
                navigate("/");
                window.location.reload(false);
            }
            toast.error(error?.response?.data?.message || "Failed to create device");
        } finally {
            dispatch(setLoader(false));
        }
    };

    return (
        <div className="box">
            <div className="box-header with-border">
                <h4 className="box-title">Create New Charger Controller</h4>
            </div>
            <div className="box-body">
                {/* Required fields marked with asterisk */}
                <div className="form-group">
                    <label className="form-label">UID *</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-id-card"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="UID" 
                            value={chargerInfo.UID} 
                            onChange={handleChange} 
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Country *</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-flag"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="Country" 
                            value={chargerInfo.Country} 
                            onChange={handleChange} 
                            required
                        />
                    </div>
                </div>

                {/* Other fields - similar pattern */}
                <div className="form-group">
                    <label className="form-label">State</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-globe"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="State" 
                            value={chargerInfo.State} 
                            onChange={handleChange} 
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">District</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-map-location-dot"></i>
                        </span>
                        <input type="text" className="form-control" name="District" value={chargerInfo.District} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Block</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-map"></i>
                        </span>
                        <input type="text" className="form-control" name="Block" value={chargerInfo.Block} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Village Name</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-location-dot"></i>
                        </span>
                        <input type="text" className="form-control" name="VillageName" value={chargerInfo.VillageName} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Beneficiary Name</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-user"></i>
                        </span>
                        <input type="text" className="form-control" name="NameOfBeneficiary" value={chargerInfo.NameOfBeneficiary} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Beneficiary Phone</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-phone"></i>
                        </span>
                        <input type="text" className="form-control" name="BeneficiaryPno" value={chargerInfo.BeneficiaryPno} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Location Coordinates</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-location-crosshairs"></i>
                        </span>
                        <input type="text" className="form-control" name="Location" value={chargerInfo.Location} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Solar Engineer Name</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-user-gear"></i>
                        </span>
                        <input type="text" className="form-control" name="SolarEngineerName" value={chargerInfo.SolarEngineerName} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Solar Engineer Phone</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-phone"></i>
                        </span>
                        <input type="text" className="form-control" name="SolarEngineerPno" value={chargerInfo.SolarEngineerPno} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">GC Name</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-user-tie"></i>
                        </span>
                        <input type="text" className="form-control" name="GCName" value={chargerInfo.GCName} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">GC Phone Number</label>
                    <div className="input-group mb-3">
                        <span className="input-group-text">
                            <i className="fa-solid fa-phone"></i>
                        </span>
                        <input type="text" className="form-control" name="GCPhoneNumber" value={chargerInfo.GCPhoneNumber} onChange={handleChange} />
                    </div>
                </div>
            </div>
            <div className="box-footer" style={{ float: "right", width: 'auto' }}>
                <button type="button" className="btn btn-primary-light me-1" data-bs-dismiss="modal">
                    <i className="ti-trash" /> Cancel
                </button>
                <button type="submit" className="btn btn-primary" data-bs-dismiss="modal" onClick={createChargerController}>
                    <i className="ti-save-alt" /> Save
                </button>
            </div>
        </div>
    )
}

export default CreateNewCharger


// ---------------------------------------for uplod in excle file bulk then 
// import React, { useState } from 'react';
// import axios from "axios";
// import { useDispatch } from 'react-redux';
// import { changeApistate, setLoader } from '../../../Database/Action/ConstantAction';
// import { postHeaderWithToken } from '../../../Database/Utils';
// import { useNavigate } from 'react-router-dom';
// import toast from 'react-hot-toast';

// const CreateNewCharger = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const [chargerInfo, setChargerInfo] = useState({
//         UID: "",
//         Country: "",
//         State: "",
//         District: "",
//         Block: "",
//         VillageName: "",
//         NameOfBeneficiary: "",
//         BeneficiaryPno: "",
//         Location: "",
//         SolarEngineerName: "",
//         SolarEngineerPno: "",
//         GCName: "",
//         GCPhoneNumber: ""
//     });
//     const [selectedFile, setSelectedFile] = useState(null);

//     const handleChange = (e) => {
//         setChargerInfo({ ...chargerInfo, [e.target.name]: e.target.value });
//     };

//     const handleFileChange = (e) => {
//         setSelectedFile(e.target.files[0]);
//     };

//     const validateForm = () => {
//         if (!chargerInfo.UID) {
//             toast.error("UID is required");
//             return false;
//         }
//         if (!chargerInfo.Country) {
//             toast.error("Country is required");
//             return false;
//         }
//         return true;
//     };

//     const createChargerController = async () => {
//         if (!validateForm()) return;

//         try {
//             const token = await postHeaderWithToken();
//             dispatch(setLoader(true));

//             const response = await axios.post(
//                 process.env.REACT_APP_BASE_URL + "createNewDevice",
//                 chargerInfo,
//                 token
//             );

//             if (response.data.status === 200) {
//                 toast.success(response.data.message);
//                 dispatch(changeApistate());
//                 setChargerInfo({
//                     UID: "",
//                     Country: "",
//                     State: "",
//                     District: "",
//                     Block: "",
//                     VillageName: "",
//                     NameOfBeneficiary: "",
//                     BeneficiaryPno: "",
//                     Location: "",
//                     SolarEngineerName: "",
//                     SolarEngineerPno: "",
//                     GCName: "",
//                     GCPhoneNumber: ""
//                 });
//             }
//         } catch (error) {
//             console.error("Error creating device:", error);
//             if (error?.response?.data?.status === 302) {
//                 navigate("/");
//                 window.location.reload(false);
//             }
//             toast.error(error?.response?.data?.message || "Failed to create device");
//         } finally {
//             dispatch(setLoader(false));
//         }
//     };

//     const uploadExcelFile = async () => {
//         if (!selectedFile) {
//             toast.error("Please select an Excel file first");
//             return;
//         }

//         try {
//             dispatch(setLoader(true));
//             const token = await postHeaderWithToken();
            
//             const formData = new FormData();
//             formData.append("excelFile", selectedFile);

//             const response = await axios.post(
//              process.env.REACT_APP_BASE_URL + "createNewDevice", // Changed endpoint
//                 formData,
//                 {
//                     headers: {
//                         ...token.headers,
//                         'Content-Type': 'multipart/form-data'
//                     }
//                 }
//             );

//             if (response.data.status === 200) {
//                 toast.success(response.data.message);
//                 dispatch(changeApistate());
//                 setSelectedFile(null);
//                 // Clear file input
//                 document.getElementById("excelUpload").value = "";
//             }
//         } catch (error) {
//             console.error("Error uploading Excel file:", error);
//             if (error?.response?.data?.status === 302) {
//                 navigate("/");
//                 window.location.reload(false);
//             }
//             toast.error(error?.response?.data?.message || "Failed to upload Excel file");
//         } finally {
//             dispatch(setLoader(false));
//         }
//     };

//     return (
//         <div className="box">
//             <div className="box-header with-border">
//                 <h4 className="box-title">Create New Charger Controller</h4>
//             </div>
//             <div className="box-body">
//                 {/* Excel Upload Section */}
//                 <div className="form-group mb-4">
//                     <label className="form-label">Bulk Upload via Excel</label>
//                     <div className="input-group">
//                         <input 
//                             id="excelUpload"
//                             type="file" 
//                             className="form-control" 
//                             accept=".xlsx, .xls" 
//                             onChange={handleFileChange}
//                         />
//                         <button 
//                             className="btn btn-primary" 
//                             onClick={uploadExcelFile}
//                             disabled={!selectedFile}
//                         >
//                             Upload Excel File
//                         </button>
//                     </div>
//                     <small className="text-muted">
//                         Excel format should include: UID, VillageName, Block, District, State, 
//                         NameOfBeneficiary, BeneficiaryPno, Location, SolarEngineerName, 
//                         SolarEngineerPno, GC Name, GCPhoneNumber, Country
//                     </small>
//                 </div>

//                 <div className="form-group">
//                     <label className="form-label">UID *</label>
//                     <div className="input-group mb-3">
//                         <span className="input-group-text">
//                             <i className="fa-solid fa-id-card"></i>
//                         </span>
//                         <input 
//                             type="text" 
//                             className="form-control" 
//                             name="UID" 
//                             value={chargerInfo.UID} 
//                             onChange={handleChange} 
//                             required
//                         />
//                     </div>
//                 </div>


//             </div>
//             <div className="box-footer" style={{ float: "right", width: 'auto' }}>
//                 <button type="button" className="btn btn-primary-light me-1" data-bs-dismiss="modal">
//                     <i className="ti-trash" /> Cancel
//                 </button>
//                 <button 
//                     type="submit" 
//                     className="btn btn-primary" 
//                     onClick={createChargerController}
//                     disabled={!chargerInfo.UID || !chargerInfo.Country}
//                 >
//                     <i className="ti-save-alt" /> Save
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default CreateNewCharger;