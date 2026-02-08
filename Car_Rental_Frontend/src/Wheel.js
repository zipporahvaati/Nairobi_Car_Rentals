import React from "react";
import { motion } from "framer-motion";

function Wheel() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <motion.div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "radial-gradient(circle, #555 0%, #222 100%)",
          display: "inline-block",
          border: "5px solid #888",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />
      <h2 style={{ marginTop: "20px", color: "#333" }}>Spinning Car Wheel</h2>
    </div>
  );
}

export default Wheel;
