import React, { useEffect, useState } from "react";
import "../../Style/datatables_custom.css";
import { initDatatable } from "../../JavaScript/Datatables";
import "datatables.net-buttons";
import JSZip from "jszip";
import "datatables.net-buttons/js/buttons.colVis";
import "datatables.net-buttons/js/buttons.html5";
import "datatables.net-buttons/js/buttons.print";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { changeCreateModalStata, changeModalState, disableFilterCondition, disableSortCondition } from "../../Database/Action/ConstantAction";
import { getInternationPartner } from "../../Database/Action/DashboardAction";
import NoData from "../Components/NoData";
import "datatables.net-responsive";
import { filterCondition, sortinCondition } from "../Constant/FilterConditionList";
import { useNavigate } from "react-router-dom";

const InternationalPartner = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const internationalPartnerData = useSelector(
    (state) => state.DashboardReducer.internationalPartner
  );
  const mainInternationalPartner = useSelector(
    (state) => state.DashboardReducer.mainInternationalPartner
  );
  const columnId = useSelector((state) => state.DashboardReducer.columnId);
  const conditionId = useSelector((state) => state.DashboardReducer.conditionId);
  const sortColumnId = useSelector((state) => state.DashboardReducer.sortColumnId);
  const sortConditionId = useSelector((state) => state.DashboardReducer.sortConditionId);

  const [internationalPartner, setInternationalPartner] = useState([]);

  const openModal = (title, column, data) => {
    dispatch(
      changeModalState({
        openState: true,
        content: title,
        dataColumn: column,
        data: data,
        screenName: "InternationalPartner"
      })
    );
  };

  const getConditionName = filterCondition.filter((item) => { return item.id === conditionId });
  const getSortConditionName = sortinCondition.filter((item) => { return item.id === sortConditionId });



  useEffect(() => {
    dispatch(getInternationPartner({ navigate: navigate }));
  }, [dispatch]);

  useEffect(() => {
    if (internationalPartner.length !== 0) {
      window.JSZip = JSZip;
      initDatatable();
    }
  }, [internationalPartner]);

  useEffect(() => {
    setInternationalPartner(internationalPartnerData);
  }, [internationalPartnerData]);

  return (
    <Wrapper>
      <div className="content-wrapper">
        <div className="container-full">
          {/* Content Header (Page header) */}
          {/* Main content */}
          <div className="content-header">
            <div className="d-flex align-items-center">
              <div className="me-auto">
                <h3 className="page-title">Data Tables</h3>
                <div className="d-inline-block align-items-center">
                  <nav>
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item">
                        <a href="#">
                          <i className="mdi mdi-home-outline" />
                        </a>
                      </li>
                      <li className="breadcrumb-item" aria-current="page">
                        Tables
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Data Tables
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
                      <h4 className="box-title">International Partner</h4>
                      <div className="float-end">
                        <button
                          className="filterButton"
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#createModal"
                          onClick={() => dispatch(changeCreateModalStata({ openState: "true", screenName: "Partner", actionState: "1" }))}>
                          <i
                            className="fa-solid fa-add"
                            style={{ marginRight: "10px" }}
                          />
                          Create
                        </button>
                        <button
                          className="filterButton"
                          disabled={internationalPartner.length === 0 ? true : false}
                          onClick={() =>
                            openModal(
                              "filterModal",
                              Object.keys(internationalPartner[0]),
                              internationalPartner
                            )
                          }
                        >
                          <i
                            className="fa-solid fa-filter"
                            style={{ marginRight: "10px" }}
                          />
                          Filter
                        </button>
                        <button
                          className="filterButton"
                          disabled={internationalPartner.length === 0 ? true : false}
                          onClick={() =>
                            openModal(
                              "sortModal",
                              Object.keys(internationalPartner[0]),
                              internationalPartner
                            )
                          }
                        >
                          <i
                            className="fa-solid fa-sort"
                            style={{ marginRight: "10px" }}
                          />
                          Sort
                        </button>
                        {/* <button
                          className="filterButton"
                          disabled={internationalPartner.length === 0 ? true : false}
                          onClick={() =>
                            openModal(
                              "settingModal",
                              Object.keys(internationalPartner[0]),
                              internationalPartner
                            )
                          }
                        >
                          <i
                            className="fa-solid fa-spin fa-gear"
                            style={{ marginRight: "10px" }}
                          />
                          Setting
                        </button> */}
                      </div>
                    </div>
                  </div>
                  {/* /.box-header */}
                  {/* filter condition layout */}

                  <div className={columnId == "" ? "d-none" : "filterApplyCondition"}>
                    <i className="fa-solid fa-filter" />
                    <p style={{ fontSize: "14px", fontWeight: "medium", marginTop: "14px", marginLeft: "15px" }}>{columnId + "    " + getConditionName[0]?.title}</p>

                    <div style={{ marginLeft: "auto" }}>
                      <i className="fa-solid fa-ban" style={{ cursor: "pointer" }} onClick={() => dispatch(disableFilterCondition({ mainData: mainInternationalPartner, activity: "InternationalPartner" }))} />
                    </div>
                  </div>

                  {/* filter sort layout */}

                  <div className={sortColumnId == "" ? "d-none" : "filterApplyCondition"}>
                    <i className="fa-solid fa-filter" />
                    <p style={{ fontSize: "14px", fontWeight: "medium", marginTop: "14px", marginLeft: "15px" }}>{sortColumnId + "    " + getSortConditionName[0]?.title}</p>

                    <div style={{ marginLeft: "auto" }}>
                      <i className="fa-solid fa-ban" style={{ cursor: "pointer" }} onClick={() => dispatch(disableSortCondition({ mainSortData: mainInternationalPartner, sortActivity: "InternationalPartner" }))} />
                    </div>
                  </div>


                  <div className="box-body">
                    <div className="">
                      <div id="toolbar"></div>
                      <table
                        id="example-datatables"
                        className="table text-fade table-bordered table-hover margin-top-10 w-p100"
                        style={{ width: "100%" }}
                      >
                        <thead>
                          <tr className="text-dark">
                            <th>ID</th>
                            <th>Country</th>
                            <th>Organisation</th>
                            <th>Contact Person</th>
                            <th>Email</th>
                            <th>Device</th>
                            <th>UserName</th>
                            <th>Password</th>
                            <th>BaseLine Plan Date</th>
                            <th>BaseLine Compilation Date</th>
                            <th>Monitor Plan Date</th>
                            <th>Monitor Completion Date</th>
                            <th>Evaluation Plan Date</th>
                            <th>Evaluation Completion Date</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        {internationalPartner.length === 0 ? <tbody>
                          <tr>
                            <td colSpan={15}>
                              <NoData />
                            </td>
                          </tr>
                        </tbody> :
                          <tbody>
                            {internationalPartner.map((item) => {
                              return (
                              <tr key={item.ID}>
                                  <td className="text-dark" style={{ fontSize: '16px' }}>
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value={item.ID}
                                      id={item.ID}
                                    />
                                    {item.ID}
                                  </td>
                                  <td>{item.Country}</td>
                                  <td>{item.GPOrganisation}</td>
                                  <td>{item.Contact}</td>
                                  <td>{item.Email}</td>
                                  <td>{item.Device}</td>
                                  <td>{item.Login || "Null"}</td>
                                  <td>{item.Pwd || "NULL"}</td>
                                  <td>{item.BaselinePlanDate}</td>
                                  <td>{item.BaselineCmpltDate}</td>
                                  <td>{item.MonitorPlanDate}</td>
                                  <td>{item.MonitorCmpltDate}</td>
                                  <td>{item.EvalPlanDate}</td>
                                  <td>{item.EvalCmpltDate}</td>

                                  <td>
                                    <i className="fa-solid fa-eye iconStyle" />
                                    <i className="fa-solid fa-trash iconStyle" />
                                    <i className="fa-solid fa-pen-to-square iconStyle" />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>}
                      </table>
                    </div>
                  </div>
                  {/* /.box-body */}
                </div>
              </div>
            </div>
          </section>
          {/* /.content */}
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
    left : 0px;
  }
  .iconStyle{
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
`;

export default InternationalPartner;
