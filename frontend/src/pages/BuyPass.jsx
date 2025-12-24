import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const BuyPass = ({ event }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    passType: "Regular",
    quantity: 1,
  });

  const passPrices = {
    Regular: 500,
    VIP: 1000,
    "Early Bird": 300,
  };

  const navigate = useNavigate();

  const total = formData.quantity * passPrices[formData.passType];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `🎟️ Pass booked successfully!\n\nEvent: ${event.name}\nName: ${formData.name}\nPass Type: ${formData.passType}\nTotal: ₹${total}`
    );
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-center mb-4">Buy Event Pass</h2>

      {/* Event Details */}
      <div className="mb-4 text-sm text-gray-700">
        <h3 className="font-semibold">{event.name}</h3>
        <p>{event.date} | {event.location}</p>
        <p className="text-gray-500">{event.description}</p>
       <p className="text-gray-400 cursor-pointer" onClick={()=>navigate('/eventId')}>get more details...</p>
      </div>

      {/* User Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        <select
          name="passType"
          value={formData.passType}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        >
          {Object.keys(passPrices).map((type) => (
            <option key={type} value={type}>
              {type} – ₹{passPrices[type]}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="quantity"
          min="1"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />

        {/* Summary */}
        <div className="bg-gray-100 rounded-lg p-3">
          <p><strong>Total:</strong> ₹{total}</p>
          <p><strong>Pass Type:</strong> {formData.passType}</p>
          <p><strong>Quantity:</strong> {formData.quantity}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
        >
          Proceed to Pay ₹{total}
        </button>
      </form>
    </div>
  );
};

// Example usage
// <BuyPass event={{ name: "Tech Fest 2025", date: "12 Nov 2025", location: "Delhi", description: "A grand event for tech enthusiasts!" }} />

export default BuyPass;
