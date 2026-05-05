import React from "react";


function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid #aa1b1b", padding: "10px", width: "200px",marginTop:"20px" , backgroundColor:"#975454" }}>
      <img src={product.image} alt={product.name} width="100%" />
      <h3>{product.name}</h3>
      <p className="font-bold text-yellow-400">₹{product.price}</p>
      <button onClick={()=> addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;

