import React from "react";
import CarList from "./components/CarList";
import PaymentMethods from "./components/PaymentMethods";
import UserPanel from "./components/UserPanel"; // import new user panel

function App() {
  return (
    <div className="App" style={{ fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50", marginTop: "20px" }}>
        🚗 Nairobi Car Hire System
      </h1>

      <div style={{ padding: "20px" }}>
        <CarList />
      </div>

      <PaymentMethods />

      {/* Fancy right-hand user panel */}
      <UserPanel />
    </div>
  );
}

export default App;
