const BASE_URL = "http://localhost:5000/api"; // Change to your EC2 or deployed backend URL

export const fetchCars = async () => {
  const res = await fetch(`${BASE_URL}/cars`);
  return await res.json();
};

export const rentCar = async (carId) => {
  const res = await fetch(`${BASE_URL}/rent/${carId}`, { method: "POST" });
  return await res.json();
};

export const returnCar = async (carId) => {
  const res = await fetch(`${BASE_URL}/return/${carId}`, { method: "POST" });
  return await res.json();
};
