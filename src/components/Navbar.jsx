import React, { useState, useEffect, useContext } from "react";
import "../index.css";
import { MdMic } from "react-icons/md";
import { HiOutlineBars3, HiMagnifyingGlass } from "react-icons/hi2";
import { BiVideoPlus } from "react-icons/bi";
import { FaRegBell } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/yt-logo-white.png";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { UserContext } from "../UserContext";

function Navbar({ Handlesidebar }) {
  const { user, setUser } = useContext(UserContext);

  // ✅ Load user on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("ytUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, [setUser]);

  // ✅ Google Login success
  const handleLoginSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google User:", decoded);
      setUser(decoded);
      localStorage.setItem("ytUser", JSON.stringify(decoded));
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  };

  // ✅ Logout handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("ytUser");
  };

  return (
    <div
      className="yt-black d-flex align-items-center justify-content-between px-4 fixed-top w-100"
      style={{ height: "56px", color: "white" }}
    >
      {/* Left Section */}
      <div className="d-flex align-items-center w-25">
        <div
          className="t-white mb-2 icon-hover"
          style={{
            cursor: "pointer",
            fontSize: "1.5rem",
            padding: "8px",
            borderRadius: "50%",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#303030")}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
          onClick={Handlesidebar}
        >
          <HiOutlineBars3 />
        </div>

        <div className="ps-2">
          <Link to="/">
            <img src={logo} alt="YouTube Logo" className="w-35" />
          </Link>
        </div>
      </div>

      {/* Center Section */}
      <div
        className="d-flex justify-content-center align-items-center flex-grow-1"
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          width: "40%",
        }}
      >
        <div
          className="w-100 d-flex align-items-center rounded-3"
          style={{
            border: "1px solid #303030",
            backgroundColor: "#121212",
            overflow: "hidden",
          }}
        >
          <input
            type="text"
            placeholder="Search"
            className="w-100 yt-black text-start px-3"
            style={{
              height: "38px",
              color: "whitesmoke",
              fontWeight: "bold",
              border: "none",
              outline: "none",
              background: "transparent",
            }}
          />
          <button
            className="yt-lightblack border-0 d-flex align-items-center justify-content-center"
            style={{
              width: "60px",
              height: "40px",
              border: "1px solid #303030",
              backgroundColor: "#222222",
              cursor: "pointer",
            }}
          >
            <HiMagnifyingGlass size={22} style={{ color: "whitesmoke" }} />
          </button>
        </div>

        <div
          className="yt-light d-flex align-items-center justify-content-center ms-2"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: "#181818",
            cursor: "pointer",
          }}
        >
          <MdMic size={22} style={{ color: "white" }} />
        </div>
      </div>

      {/* Right Section */}
      <div className="d-flex align-items-center justify-content-center">
        <div className="d-flex flex-row align-items-center">
          <div
            className="d-flex align-items-center justify-content-center ms-2 me-3"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#181818",
              cursor: "pointer",
            }}
          >
            <BiVideoPlus size={22} style={{ color: "white" }} />
          </div>

          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#181818",
              cursor: "pointer",
            }}
          >
            <FaRegBell size={20} style={{ color: "white" }} />
          </div>

          {/* ✅ Show Google Login or User */}
          {user ? (
            <div
              className="ms-3"
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
              onClick={handleLogout}
              title={`Logout (${user.name})`}
            >
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "2px solid white",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "#5A189A",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "18px",
                    border: "2px solid white",
                  }}
                >
                  {user.name ? user.name[0].toUpperCase() : "U"}
                </div>
              )}
            </div>
          ) : (
            <div className="ms-3 text-align" style={{ cursor: "pointer" }}>
              <GoogleLogin
                onSuccess={handleLoginSuccess}
                onError={() => console.log("Login Failed")}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
