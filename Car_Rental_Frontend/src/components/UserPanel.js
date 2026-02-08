// src/components/UserPanel.js
import React from "react";
import { FaUserPlus, FaSignInAlt } from "react-icons/fa";
import '../styles/UserPanel.css';


const UserPanel = () => {
  return (
    <div className="user-panel">
      <h3>Welcome!</h3>
      <div className="user-buttons">
        <button className="user-btn signup">
          <FaUserPlus size={20} style={{ marginRight: "8px" }} />
          New User / Sign Up
        </button>
        <button className="user-btn login">
          <FaSignInAlt size={20} style={{ marginRight: "8px" }} />
          Existing User / Login
        </button>
      </div>
    </div>
  );
};

export default UserPanel;
