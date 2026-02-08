import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function CarList() {
  const [cars, setCars] = useState([]);

  // Fetch cars from Flask API
  const fetchCars = () => {
    fetch("http://127.0.0.1:5000/api/cars")
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCars();
  }, []);

  // Rent or Return a car
  const handleAction = (carId, action) => {
    fetch(`http://127.0.0.1:5000/api/${action}/${carId}`, {
      method: "POST",
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          fetchCars(); // Refresh the car list after action
        } else {
          alert(data.message);
        }
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
      {cars.map(car => (
        <motion.div
          key={car.id}
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95, rotate: -2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            border: "1px solid gray",
            padding: "15px",
            borderRadius: "12px",
            width: "220px",
            textAlign: "center",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{car.make} {car.model}</h3>
          <p>Color: {car.color}</p>
          <p style={{ fontWeight: "bold" }}>{car.available ? "Available" : "Rented"}</p>
          
          {car.available ? (
            <button
              onClick={() => handleAction(car.id, "rent")}
              style={{
                marginTop: "10px",
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "#2ecc71",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Rent
            </button>
          ) : (
            <button
              onClick={() => handleAction(car.id, "return")}
              style={{
                marginTop: "10px",
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Return
            </button>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default CarList;
