import React, { useEffect, useState } from "react";

const BASE_URL = "http://localhost:5000/api"; // Change to your backend URL

function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [newCar, setNewCar] = useState({ make: "", model: "", color: "" });

  const loadCars = async () => {
    const res = await fetch(`${BASE_URL}/cars`);
    const data = await res.json();
    setCars(data);
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    const res = await fetch(`${BASE_URL}/admin/add_car`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCar),
    });
    if (res.ok) {
      setNewCar({ make: "", model: "", color: "" });
      loadCars();
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <form onSubmit={handleAddCar}>
        <input
          type="text"
          placeholder="Make"
          value={newCar.make}
          onChange={(e) => setNewCar({ ...newCar, make: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Model"
          value={newCar.model}
          onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Color"
          value={newCar.color}
          onChange={(e) => setNewCar({ ...newCar, color: e.target.value })}
          required
        />
        <button type="submit">Add Car</button>
      </form>

      <h3>All Cars:</h3>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            {car.make} {car.model} ({car.color}) -{" "}
            {car.available ? "Available" : "Rented"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
