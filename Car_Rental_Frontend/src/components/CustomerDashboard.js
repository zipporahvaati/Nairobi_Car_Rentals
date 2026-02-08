import React, { useEffect, useState } from "react";

const BASE_URL = "http://localhost:5000/api"; // Change to your backend URL

function CustomerDashboard({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [cars, setCars] = useState([]);

  const loadData = async () => {
    const
