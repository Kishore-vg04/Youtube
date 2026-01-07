import React from "react";
import { CategoryItems } from "../static/data";

function Categorybar({ active, setActive }) {
  return (
    <div
      className="d-flex align-items-center"
      style={{
        position: "fixed",
        top: "56px",
        left: "240px",
        right: 0,
        backgroundColor: "#0F0F0F",
        borderBottom: "1px solid #303030",
        overflowX: "auto",
        whiteSpace: "nowrap",
        padding: "10px 12px",
        zIndex: 1000,
        scrollbarWidth: "none",
      }}
    >
      {CategoryItems.map((item, index) => (
        <button
          key={index}
          onClick={() => setActive(item)}
          style={{
            border: "none",
            borderRadius: "10px",
            padding: "8px 14px",
            marginRight: "15px",
            backgroundColor: item === active ? "#ffffff" : "#272727",
            color: item === active ? "#000000" : "#ffffff",
            fontWeight: 500,
            fontSize: "0.7rem",
            cursor: "pointer",
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Categorybar;
