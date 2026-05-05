// import React from "react";
// import React, { useState } from "react";

// const Cart = ((cart)) => {
  
//   };
//   return (
//     <div>
//       <h2>Cart Items</h2>
      
//       {/* 3. Conditional check: ensures map doesn't crash if cart is undefined */}
//       {cart && cart.length > 0 ? (
//         cart.map((item, index) => (
//           <div key={index}>
//             <h3>{item.name}</h3>
//             <p>₹{item.price}</p>
//           </div>
//         ))
//       ) : (
//         <p>Your cart is empty.</p>
//       )}
//     </div>
//   );
// };

// export default Cart;



import React from "react";


const Cart = ({ cart, increaseQty, decreaseQty, removeItem }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return (
    
    <div>
      
      
      <h2>Cart Items</h2>
      
      <p>Total: ₹{total}</p>

      {cart && cart.length > 0 ? (
        cart.map((item, index) => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <img src={item.image} alt={item.name} width="100px" />
              <p>Qty: {item.quantity}</p>
            <button onClick={() => increaseQty(item._id)}>+</button>
            <button onClick={() => decreaseQty(item._id)}>-</button>
            <button onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        ))
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
};

export default Cart;