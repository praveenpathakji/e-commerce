import React from "react";

const Special = ({ Special }) => {
  return (
    <div>
      <h2>Cart Items</h2>

      {Special && Special.length > 0 ? (
        Special.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
};

export default Special;
