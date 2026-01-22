import React from "react";
import "./booking.css";

export default function BookingModal({ chef, onclose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Booking for {chef.name}</h2>
        <p>Cuisine: {chef.cuisine}</p>
        <p>Price: {chef.price}</p>
        <p>Rating: {chef.rating}</p>

        <button onClick={onclose}>Close</button>
        
        </div>
    </div>
  );
}
