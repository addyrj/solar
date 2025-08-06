import React from "react";
import { loactionList } from "../Constant/MainFile";
import Location from "../Components/Location";

const Dashboard = () => {
  return (
    <div className="content-wrapper">
      <div className="container-full">
        {/* Content Header (Page header) */}
        {/* Main content */}
        <section className="content">
          <div className="col-12 mb-20">
            <div className="row">
              <div className="col-sm-3">
                <div className="content-header">
                  <div className="d-flex align-items-center">
                    <div className="me-auto">
                      <div className="d-inline-block align-items-center">
                        <nav>
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                              <a href="#">
                                <i className="mdi mdi-home-outline" />
                              </a>
                            </li>
                            <li className="breadcrumb-item" aria-current="page">
                              Dashboard
                            </li>
                            <li
                              className="breadcrumb-item active"
                              aria-current="page"
                            >
                              Locations
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
              <div className="col-sm-3"></div>
              <div className="col-sm-3"></div>
              <div className="col-sm-3">
                <div className="search-bx mx-5">
                  <form>
                    <div className="input-group" style={{ backgroundColor: '#0E0E23' }}>
                      <input type="search" className="form-control" placeholder="Search Here..." style={{ width: '100px', height: '3rem' }} />
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="row row-cols-1 row-cols-lg-5 g-4" style={{ marginTop: '30px' }}>
              {loactionList.map((item, index) => {
                return (<Location key={index} {...item} />)
              })}
            </div>
          </div>
        </section>
        {/* /.content */}
      </div>
    </div>
  );
};

export default Dashboard;
