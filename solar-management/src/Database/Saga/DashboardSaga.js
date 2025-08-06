/* eslint-disable require-yield */
import { put, takeEvery,call } from "redux-saga/effects";
import toast from "react-hot-toast";
import axios from "axios";
import {
     GET_NEW_DEVICE_LIST,
    SET_NEW_DEVICE_LIST,
    CREATE_NEW_DEVICE,
    GET_INTERNATIONAL_DONOR,
    GET_INTERNATIONAL_PARTNER,
    GET_MOBILE_DEVICE,
    GET_SOLAR_CHARGER,
    GET_SOLAR_LOCAL_DEVICE,
    GET_USER_DEVICE,
    SET_INTERNATIONAL_DONOR,
    SET_INTERNATIONAL_PARTNER,
    SET_MOBILE_DEVICE,
    SET_SOLAR_CHARGER,
    SET_SOLAR_LOCAL_DEVICE,
    SET_SOLAR_LOCAL_DEVICE_FILTER_COLUMN,
    SET_USER_DEVICE,
     UPLOAD_SOLAR_DATA,
    UPLOAD_SOLAR_DATA_SUCCESS,
    UPLOAD_SOLAR_DATA_FAIL,
    UPDATE_NEW_DEVICE,
    DELETE_NEW_DEVICE


} from "../Constant/DashboardConstant";
import { SET_LOADER } from "../Constant/constant";
import { getHeaderWithToken } from "../Utils";


function* uploadSolarDataSaga(action) {
  try {
    yield put({ type: SET_LOADER, payload: true });
    const token = getHeaderWithToken();
    
    // Using call effect properly
    const response = yield call(
      axios.post, 
      process.env.REACT_APP_BASE_URL + "/createSolarCharger",
      action.payload,
      token
    );
    
    if (response.data.status === 200) {
      yield put({ type: SET_LOADER, payload: false });
      yield put({ 
        type: UPLOAD_SOLAR_DATA_SUCCESS,
        payload: response.data
      });
      // Refresh the device list
      yield put({ 
        type: GET_SOLAR_LOCAL_DEVICE,
        data: { navigate: action.payload.navigate }
      });
      toast.success(`Successfully uploaded ${response.data.inserted} records`);
    } else {
      throw new Error(response.data.message || "Upload failed");
    }
  } catch (error) {
    yield put({ type: SET_LOADER, payload: false });
    yield put({
      type: UPLOAD_SOLAR_DATA_FAIL,
      payload: error.message
    });
    
    console.error("Upload error:", error);
    if (error?.response?.data?.status === 302) {
      action.payload.navigate("/");
      window.location.reload(false);
    }
    toast.error(error?.response?.data?.message || error.message);
  }
}
// Add these saga functions
function* getNewDeviceListSaga(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getNewDeviceList",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_NEW_DEVICE_LIST, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }
        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}

function* createNewDeviceSaga(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.post(
            process.env.REACT_APP_BASE_URL + "/createNewDevice",
            action.data.payload,
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            toast.success(response.data.message || "Device created successfully");
            // Optionally refresh the device list after creation
            yield put({ type: GET_NEW_DEVICE_LIST, data: action.data });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }
        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}
function* updateNewDeviceSaga(action) {
  try {
    const { id, data, navigate } = action.payload;
    const token = getHeaderWithToken();
    yield put({ type: SET_LOADER, payload: true });
    
    const response = yield call(
      axios.put,
      `${process.env.REACT_APP_BASE_URL}updateNewDevice/${id}`,
      data,
      token
    );
    
    if (response.data.status === 200) {
      yield put({ type: SET_LOADER, payload: false });
      toast.success(response.data.message || "Device updated successfully");
      // Refresh the device list
      yield put({ type: GET_NEW_DEVICE_LIST, data: { navigate } });
    }
  } catch (error) {
    yield put({ type: SET_LOADER, payload: false });
    console.error("Update error:", error);
    if (error?.response?.data?.status === 302) {
    //   navigate("/");
      window.location.reload(false);
    }
    toast.error(error?.response?.data?.message || error.message);
  }
}

function* deleteNewDeviceSaga(action) {
  try {
    const { id, navigate } = action.payload;
    const token = getHeaderWithToken();
    yield put({ type: SET_LOADER, payload: true });
    
    const response = yield call(
      axios.delete,
      `${process.env.REACT_APP_BASE_URL}deleteNewDevice/${id}`,
      token
    );
    
    if (response.data.status === 200) {
      yield put({ type: SET_LOADER, payload: false });
      toast.success(response.data.message || "Device deleted successfully");
      // Refresh the device list
      yield put({ type: GET_NEW_DEVICE_LIST, data: { navigate } });
    }
  } catch (error) {
    yield put({ type: SET_LOADER, payload: false });
    console.error("Delete error:", error);
    if (error?.response?.data?.status === 302) {
    //   navigate("/");
      window.location.reload(false);
    }
    toast.error(error?.response?.data?.message || error.message);
  }
}



function* getSolarCharger(action) {
    const token = getHeaderWithToken();
    try {
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getSolarCharger",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_SOLAR_CHARGER, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }
        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}

function* getPartner(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getInternationPartner",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_INTERNATIONAL_PARTNER, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }

        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}


function* getDonor(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getInternationDonor",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_INTERNATIONAL_DONOR, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }

        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}

function* getMobileDevice(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getMobileDevice",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_MOBILE_DEVICE, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }

        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}

function* getUserDevice(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getUserDevice",
            token
        );
        if (response.data.status === 200) {
            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_USER_DEVICE, payload: response.data.info });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }

        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}


function* getSolarLocalDevice(action) {
    try {
        const token = getHeaderWithToken();
        yield put({ type: SET_LOADER, payload: true });
        let response = yield axios.get(
            process.env.REACT_APP_BASE_URL + "/getLocalDevDetail",
            token
        );
        const sourceArray = response.data.info;
        let slectedCountry,
            slectedProviece,
            slectedDistrict,
            slectedVillage = [];
        if (response.data.status === 200) {
            if (sourceArray.length !== 0) {
                slectedCountry = yield sourceArray.map((currELem) => {
                    return currELem.Country;
                });
                slectedProviece = yield sourceArray.map((currELem) => {
                    return currELem.Province;
                });
                slectedDistrict = yield sourceArray.map((currELem) => {
                    return currELem.District;
                });
                slectedVillage = yield sourceArray.map((currELem) => {
                    return currELem.Village;
                });
            }
            const uniqCountry = [...new Set(slectedCountry)];
            const uniqProvience = [...new Set(slectedProviece)];
            const uniqDist = [...new Set(slectedDistrict)];
            const uniqVillage = [...new Set(slectedVillage)];

            yield put({ type: SET_LOADER, payload: false });
            yield put({ type: SET_SOLAR_LOCAL_DEVICE, payload: response.data.info });
            yield put({
                type: SET_SOLAR_LOCAL_DEVICE_FILTER_COLUMN,
                payload: {
                    countryColumn: uniqCountry,
                    provienceColumn: uniqProvience,
                    districtColumn: uniqDist,
                    villageColumn: uniqVillage,
                },
            });
        }
    } catch (error) {
        yield put({ type: SET_LOADER, payload: false });
        console.log("error is   ", error);
        if (error?.response?.data?.status === 302) {
            toast.error(error?.response?.data?.message || error.message);
            action.data.navigate("/")
            window.location.reload(false)
        }

        if (error?.response?.data?.status !== 400) {
            toast.error(error?.response?.data?.message || error.message);
        }
    }
}

function* DashboardSaga() {
    yield takeEvery(GET_SOLAR_CHARGER, getSolarCharger);
    yield takeEvery(GET_SOLAR_LOCAL_DEVICE, getSolarLocalDevice);
    yield takeEvery(GET_INTERNATIONAL_PARTNER, getPartner);
    yield takeEvery(GET_INTERNATIONAL_DONOR, getDonor);
    yield takeEvery(GET_MOBILE_DEVICE, getMobileDevice);
    yield takeEvery(GET_USER_DEVICE, getUserDevice);
    yield takeEvery(GET_NEW_DEVICE_LIST, getNewDeviceListSaga);
    yield takeEvery(CREATE_NEW_DEVICE, createNewDeviceSaga);
         yield takeEvery(UPLOAD_SOLAR_DATA, uploadSolarDataSaga);
           yield takeEvery(UPDATE_NEW_DEVICE, updateNewDeviceSaga);
  yield takeEvery(DELETE_NEW_DEVICE, deleteNewDeviceSaga);
}

export default DashboardSaga;
