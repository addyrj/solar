import isEmpty from "lodash.isempty";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setLoader } from "../../Database/Action/ConstantAction";
import { postHeaderWithoutToken } from "../../Database/Utils";
import Cookies from "universal-cookie";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const [loaginInfo, setLoginInfo] = useState({
    userName: "",
    password: "",
    rememberMe: false,
  });
  const loginUser = () => {
    console.log(loaginInfo)
    if (isEmpty(loaginInfo.userName)) {
      toast.error("Fialed! Please Enter  UserName");
    } else if (isEmpty(loaginInfo.password)) {
      toast.error("Fialed! Please Enter  Password");
    } else {
      dispatch(setLoader(true));
      let formData = new FormData();
      formData.append("userId", loaginInfo.userName);
      formData.append("pass", loaginInfo.password);
      axios
        .post(
          process.env.REACT_APP_BASE_URL + "loginAdmin",
          formData,
          postHeaderWithoutToken
        )
        .then((res) => {
          dispatch(setLoader(false));
          const remeberMe = {
            rememberToken: res?.data?.token,
            checkState: loaginInfo.rememberMe
          }
          cookies.set("adminToken", res?.data?.token, { path: "/" });
          cookies.set("rememberMe", JSON.stringify(remeberMe), { path: "/" });
          navigate("/dashboard");
          window.location.reload(false);
          toast.success(res.data.message);
        })
        .catch((error) => {
          dispatch(setLoader(false));
          console.log("error is     ", error);
          toast.error(error?.response?.data?.message || error.message);
        });
    }
  };

  const callRememberMe = () => {
    const rememberMe = cookies.get("rememberMe");
    const config = {
      headers: {
        Accept: "*/*",
        Authorization: rememberMe.rememberToken,

      }
    }
    axios
      .get(
        process.env.REACT_APP_BASE_URL + "rememberMe",
        config
      )
      .then((res) => {
        if (res.data.status === 200) {
          dispatch(setLoader(false));
          const info = res?.data?.info;
          setLoginInfo({ ...loaginInfo, userName: info.username, password: info.password, rememberMe: true })
        }
      })
      .catch((error) => {
        dispatch(setLoader(false));
        cookies.remove("rememberMe");
        setLoginInfo({ ...loaginInfo, userName: "", password: "", rememberMe: false })
        toast.error("Failed! Session has been expired");
        console.log("error is     ", error);
      });
  }

  useEffect(() => {
    const rememberMe = cookies.get("rememberMe");
    console.log("remeber me token      ", rememberMe)
    if (rememberMe !== undefined) {
      if (rememberMe?.checkState === true) {
        callRememberMe()
      }
    }
  }, [])
  return (
    <Wrapper>
      <div
        className="hold-transition dark-skin theme-primary bg-img mainLayout"
        data-overlay="4"
      >
        <div className="container h-p100">
          <div className="row align-items-center justify-content-md-center h-p100">
            <div className="col-12">
              <div className="row justify-content-center g-0">
                <div className="col-lg-5 col-md-5 col-12">
                  <div className="bg-gray-800 rounded10 shadow-lg">
                    <div className="content-top-agile p-20 pb-0">
                      <h2 className="fw-600" style={{ color: "#F26B0F" }}>
                        Let's Get Started
                      </h2>
                      <p className="mb-0 text-fade">
                        Sign in to continue to Solar Admin.
                      </p>
                    </div>
                    <div className="p-40">
                      <form action="#">
                        <div className="form-group">
                          <div className="input-group mb-3">
                            <span className="input-group-text">
                              <i className="text-fade ti-user" />
                            </span>
                            <input
                              type="text"
                              className="form-control ps-15 "
                              placeholder="Username"
                              style={{ padding: "10px" }}
                              value={loaginInfo.userName}
                              onChange={(e) =>
                                setLoginInfo({
                                  ...loaginInfo,
                                  userName: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <div
                          className="form-group"
                          style={{ marginTop: "20px" }}
                        >
                          <div className="input-group mb-3">
                            <span className="input-group-text">
                              <i className="text-fade ti-lock" />
                            </span>
                            <input
                              type="password"
                              className="form-control ps-15"
                              placeholder="Password"
                              style={{ padding: "10px" }}
                              value={loaginInfo.password}
                              onChange={(e) =>
                                setLoginInfo({
                                  ...loaginInfo,
                                  password: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-6">
                            <div className="checkbox">
                              <input
                                type="checkbox"
                                id="basic_checkbox_1"
                                value={loaginInfo.rememberMe}
                                checked={loaginInfo.rememberMe}
                                onChange={(e) =>
                                  setLoginInfo({
                                    ...loaginInfo,
                                    rememberMe:
                                      loaginInfo.rememberMe === true
                                        ? false
                                        : true,
                                  })
                                }
                              />
                              <label htmlFor="basic_checkbox_1">
                                Remember Me
                              </label>
                            </div>
                          </div>
                          {/* /.col */}
                          <div className="col-6"></div>
                          {/* /.col */}
                          <div className="col-12 text-center">
                            <button
                              type="button"
                              className="btn btn-primary w-p100 mt-10"
                              onClick={() => loginUser()}
                            >
                              SIGN IN
                            </button>
                          </div>
                          {/* /.col */}
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vendor JS */}
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .mainLayout {
    height: 100vh;
    background-image: url("src/images/auth-bg/bg-16.jpg");
  }
`;

export default Register;
