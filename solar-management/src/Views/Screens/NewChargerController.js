import React, { useEffect, useRef, useState } from "react";
import "../../Style/datatables_custom.css";
import { initDatatable } from "../../JavaScript/Datatables";
import "datatables.net-buttons";
import JSZip from "jszip";
import "datatables.net-buttons/js/buttons.colVis";
import "datatables.net-buttons/js/buttons.html5";
import "datatables.net-buttons/js/buttons.print";
import "datatables.net-responsive";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { changeApistate, changeCreateModalStata, changeModalState, disableFilterCondition, disableSortCondition } from "../../Database/Action/ConstantAction";
import { getNewDeviceList } from "../../Database/Action/DashboardAction";
import NoData from "../Components/NoData";
import { filterCondition, sortinCondition } from "../Constant/FilterConditionList";
import { useNavigate } from "react-router-dom";
import { deleteNewDevice, updateNewDevice } from "../../Database/Action/DashboardAction";

const NewChargerController = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const createRef = useRef(null);

  // Changed from localDeviceDetail to newDeviceList
  const newDeviceList = useSelector((state) => state.DashboardReducer.newDeviceList);
  const mainNewDeviceList = useSelector((state) => state.DashboardReducer.mainNewDeviceList);
  const apistate = useSelector((state) => state.ConstantReducer.apistate);

  const columnId = useSelector((state) => state.DashboardReducer.columnId);
  const conditionId = useSelector((state) => state.DashboardReducer.conditionId);
  const sortColumnId = useSelector((state) => state.DashboardReducer.sortColumnId);
  const sortConditionId = useSelector((state) => state.DashboardReducer.sortConditionId);

  const [devices, setDevices] = useState([]);
  const tableRef = useRef(null);

  const openModal = (title, column, data) => {
    dispatch(
      changeModalState({
        openState: true,
        content: title,
        dataColumn: column,
        data: data,
        screenName: "NewChargerController",
      })
    );
  };

  const getConditionName = filterCondition.filter((item) => { return item.id === conditionId });
  const getSortConditionName = sortinCondition.filter((item) => { return item.id === sortConditionId });

  useEffect(() => {
    dispatch(changeApistate())
  }, [])

  // In your component, add these handler functions
  const handleDelete = (id) => {
    console.log('Delete clicked for ID:', id); // Add this line
    if (window.confirm("Are you sure you want to delete this device?")) {
      console.log('Dispatching delete action'); // Add this line
      dispatch(deleteNewDevice(id, navigate));
    }
  };

  const handleEdit = (device) => {
    dispatch(
      changeCreateModalStata({
        openState: "true",
        screenName: "NewChargerController",
        actionState: "2", // 2 for edit mode
        editData: device,
      })
    );
  };

  useEffect(() => {
    dispatch(getNewDeviceList({ navigate: navigate }));
  }, [dispatch, apistate]);

useEffect(() => {
  let dataTable;

  const initializeDataTable = () => {
    if (devices.length > 0) {
      window.JSZip = JSZip;
      
      if ($.fn.DataTable.isDataTable('#example-datatables')) {
        $('#example-datatables').DataTable().destroy(true);
      }
      
      dataTable = initDatatable();
      
      // Edit button handler with robust parsing
      $('#example-datatables').off('click', '.edit-btn').on('click', '.edit-btn', function(e) {
        e.stopPropagation();
        try {
          const rawData = $(this).attr('data-device');
          const decodedData = decodeURIComponent(rawData);
          const device = JSON.parse(decodedData);
          handleEdit(device);
        } catch (error) {
          console.error('Edit error:', error);
        }
      });
      
      // Delete button handler remains the same
      $('#example-datatables').off('click', '.delete-btn').on('click', '.delete-btn', function(e) {
        e.stopPropagation();
        handleDelete($(this).data('id'));
      });
    }
  };

  const initTimer = setTimeout(initializeDataTable, 100);
  
  return () => {
    clearTimeout(initTimer);
    if (dataTable && $.fn.DataTable.isDataTable('#example-datatables')) {
      dataTable.destroy(true);
    }
  };
}, [devices]);

  useEffect(() => {
    setDevices(newDeviceList);
  }, [newDeviceList, apistate, newDeviceList?.length]);

  return (
    <Wrapper>
      <div className="content-wrapper">
        <div className="container-full">
          <div className="content-header">
            <div className="d-flex align-items-center">
              <div className="me-auto">
                <h3 className="page-title">Charge Controller Data</h3>
                <div className="d-inline-block align-items-center">
                  <nav>
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item">
                        <a href="#">
                          <i className="mdi mdi-home-outline" />
                        </a>
                      </li>
                      <li className="breadcrumb-item" aria-current="page">
                        Devices
                      </li>
                      <li className="breadcrumb-item active" aria-current="page">
                        Charge Controller
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>

          <section className="content">
            <div className="row">
              <div className="col-12">
                <div className="box">
                  <div className="row">
                    <div className="box-header with-border">
                      <h4 className="box-title">Charge Controller Devices</h4>
                      <div className="float-end">
                        <button
                          className="filterButton"
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#createModal"
                          onClick={() => dispatch(changeCreateModalStata({ openState: "true", screenName: "NewChargerController", actionState: "1" }))}>
                          <i className="fa-solid fa-add" style={{ marginRight: "10px" }} />
                          Create
                        </button>
                        <button
                          className="filterButton"
                          onClick={() =>
                            devices.length !== 0 && openModal(
                              "filterModal",
                              Object.keys(devices[0]),
                              devices
                            )
                          }
                        >
                          <i className="fa-solid fa-filter" style={{ marginRight: "10px" }} />
                          Filter
                        </button>
                        <button
                          className="filterButton"
                          disabled={devices.length === 0 ? true : false}
                          onClick={() =>
                            devices.length !== 0 && openModal(
                              "sortModal",
                              Object.keys(devices[0]),
                              devices
                            )
                          }
                        >
                          <i className="fa-solid fa-sort" style={{ marginRight: "10px" }} />
                          Sort
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* filter condition layout */}
                  <div className={columnId == "" ? "d-none" : "filterApplyCondition"}>
                    <i className="fa-solid fa-filter" />
                    <p style={{ fontSize: "14px", fontWeight: "medium", marginTop: "14px", marginLeft: "15px" }}>{columnId + "    " + getConditionName[0]?.title}</p>
                    <div style={{ marginLeft: "auto" }}>
                      <i className="fa-solid fa-ban" style={{ cursor: "pointer" }} onClick={() => dispatch(disableFilterCondition({ mainData: mainNewDeviceList, activity: "NewChargerController" }))} />
                    </div>
                  </div>

                  {/* filter sort layout */}
                  <div className={sortColumnId == "" ? "d-none" : "filterApplyCondition"}>
                    <i className="fa-solid fa-filter" />
                    <p style={{ fontSize: "14px", fontWeight: "medium", marginTop: "14px", marginLeft: "15px" }}>{sortColumnId + "    " + getSortConditionName[0]?.title}</p>
                    <div style={{ marginLeft: "auto" }}>
                      <i className="fa-solid fa-ban" style={{ cursor: "pointer" }} onClick={() => dispatch(disableSortCondition({ mainSortData: mainNewDeviceList, sortActivity: "NewChargerController" }))} />
                    </div>
                  </div>

                  <div className="box-body">
                    <div className="">
                      <div id="toolbar"></div>
                      <table
                        id="example-datatables"
                        className="table text-fade table-bordered table-hover margin-top-10 w-p100"
                        style={{ width: "100%" }}
                        key={JSON.stringify(devices)} 
                      >
                        <thead>
                          <tr className="text-dark">
                            <th>UID</th>
                            <th>Country</th>
                            <th>State</th>
                            <th>District</th>
                            <th>Block</th>
                            <th>Village</th>
                            <th>Beneficiary Name</th>
                            <th>Beneficiary Phone</th>
                            <th>Location</th>
                            <th>Solar Engineer</th>
                            <th>Engineer Phone</th>
                            <th>GC Name</th>
                            <th>GC Phone</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        {devices.length === 0 ? (
                          <tbody>
                            <td colSpan={14}>
                              <NoData />
                            </td>
                          </tbody>
                        ) : (
                          <tbody>
                            {devices?.map((item, index) => {
                              return (
                                <tr key={index}>
                                  <td className="text-dark" style={{ fontSize: "16px" }}>
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value={item?.ID}
                                      id={item?.ID}
                                    />
                                    {item?.UID}
                                  </td>
                                  <td>{item?.Country || "NULL"}</td>
                                  <td>{item?.State || "NULL"}</td>
                                  <td>{item?.District || "NULL"}</td>
                                  <td>{item?.Block || "NULL"}</td>
                                  <td>{item?.VillageName || "NULL"}</td>
                                  <td>{item?.NameOfBeneficiary || "NULL"}</td>
                                  <td>{item?.BeneficiaryPno || "NULL"}</td>
                                  <td>{item?.Location || "NULL"}</td>
                                  <td>{item?.SolarEngineerName || "NULL"}</td>
                                  <td>{item?.SolarEngineerPno || "NULL"}</td>
                                  <td>{item?.GCName || "NULL"}</td>
                                  <td>{item?.GCPhoneNumber || "NULL"}</td>
                                  <td style={{ position: 'relative', }}>
                                    <button
                                      className="delete-btn"
                                      data-id={item?.ID}
                                      style={{
                                        background: 'red',
                                        color: 'white',
                                        border: 'none',
                                        padding: '8px 12px',
                                        borderRadius: '4px',
                                        marginRight: '8px',
                                        cursor: 'pointer'
                                      }}
                                    >
                                      <i className="fa-solid fa-trash" />
                                    </button>
                                 <button
  className="action-btn edit-btn"
  data-device={encodeURIComponent(JSON.stringify(item))}
  style={{
    background: '#0096c7',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer'
  }}
>
  <i className="fa-solid fa-pen-to-square" />
</button>
                                  </td>

                                </tr>
                              );
                            })}
                          </tbody>
                        )}
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .tableCheckBox {
    border-color: 1px solid white;
  }
  .sorting_1 .dtr-control {
  }
  .filterButton {
    background: ${({ theme }) => theme.colors.themeColor};
    padding: 10px 20px 10px 20px;
    color: white;
    margin: 5px;
    &:hover,
    &:active {
      background-color: transparent;
      border: none;
      color: white;
      cursor: pointer;
      border: 1px solid;
      border-color: ${({ theme }) => theme.colors.themeColor};
      transform: scale(0.96);
    }
  }
  input[type="checkbox"] {
    width: 15px;
    height: 15px;
    opacity: 1 !important;
    margin-right: 12px;
    position: relative !important;
    left: 0px;
  }
  .iconStyle {
    margin-left: 10px;
    cursor: pointer;
  }
  .filterApplyCondition {
    width: 95%;
    height: 40px;
    background: ${({ theme }) => theme.colors.themeColor};
    padding: 5px 20px 0 10px;
    margin: 10px;
    border-radius: 10px;
    align-self: center;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
  }
      .iconButton {
    background: transparent;
    border: none;
    padding: 0;
    margin-left: 10px;
    cursor: pointer;
    
    &:focus {
      outline: none;
    }
  }

`;

export default NewChargerController;