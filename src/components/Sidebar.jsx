import React, { useState } from "react";
import { SideBarItems } from "../static/data";
import "../index.css";

function Sidebar() {
  const [active, setActive] = useState("Home");
  const renderSection = (title, items) => (
    <div className="mb-3" style={{ cursor: "default" }}>
      {title && (
        <p
          className="text-uppercase fw-semibold mt-3 mb-2"
          style={{
            fontSize: "0.75rem",
            color: "#aaa",
            letterSpacing: "0.5px",
            paddingLeft: "12px",
          }}
        >
          {title}
        </p>
      )}
      {items.map((item, index) => (
        <div
          key={index}
          className={`d-flex align-items-center rounded-2 px-3 py-2 mb-1 ${
            item.name === active ? "bg-yt-light-black" : ""
          }`}
          onClick={() => setActive(item.name)}
          style={{
            transition: "background-color 0.2s ease",
            cursor: "pointer",
          }}
        >
          <span className="me-3" style={{ color: "white" }}>
            {item.icon}
          </span>
          <p
            className="m-0"
            style={{
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "white",
            }}
          >
            {item.name}
          </p>
        </div>
      ))}
    </div>
  );
  
  return (
    <div
      className="yt-scrollbar"
      style={{
        width: "240px",
        backgroundColor: "#0F0F0F",
        height: "calc(100vh - 56px)",
        marginTop: "56px",
        color: "white",
        overflowY: "auto",
        padding: "12px 5px",
        position:'fixed',
        top:'0',
      }}
    >
      {renderSection("", SideBarItems.Top)}
      <hr style={{ borderColor: "#303030", margin: "8px 0"}} />
      {renderSection("", SideBarItems.Middle)}
      <hr style={{ borderColor: "#303030", margin: "8px 0" }} />
      {renderSection("Explore", SideBarItems.Explore)}
      
    </div>
  );
};

export default Sidebar;
