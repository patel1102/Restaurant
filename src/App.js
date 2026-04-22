import React, { useState } from "react";
import "./RestaurantForm.css";

const RestaurantRegistrationForm = () => {
  const [formData, setFormData] = useState({
    restaurantName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    cuisineType: "",
    openingHours: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Restaurant Registered:", formData);
    alert("Restaurant Registered Successfully!");
  };

  return (
    <div className="form-container">
      <h2>EVARA Restaurant Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Restaurant Name</label>
        <input
          type="text"
          name="restaurantName"
          value={formData.restaurantName}
          onChange={handleChange}
          placeholder="Enter Restaurant Name"
          required
        />

        <label>Owner Name</label>
        <input
          type="text"
          name="ownerName"
          value={formData.ownerName}
          onChange={handleChange}
          placeholder="Enter Your Name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Your Email ID"
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter Your Phone Number"
          required
        />

        <label>Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter Your Address"
          required
        />

        <label>Cuisine Type</label>
        <input
          type="text"
          name="cuisineType"
          value={formData.cuisineType}
          onChange={handleChange}
          placeholder="Enter Cuisine Type"
          required
        />

        <label>Opening Hours</label>
        <input
          type="time"
          name="openingHours"
          value={formData.openingHours}
          onChange={handleChange}
          placeholder="Opening Hours"
          required
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RestaurantRegistrationForm;
