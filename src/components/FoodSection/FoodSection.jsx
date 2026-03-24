import React, { use, useState } from "react";
import Cart from "../Cart/Cart";
import SingleFood from "../SingleFood/SingleFood";
import { ToastContainer, toast } from 'react-toastify';

const FoodSection = ({ foodDataRes }) => {
  const data = use(foodDataRes);
  const foods = data.meals;
  const [cart, setCart] = useState([])

  const addToCart = (foodData) => {
    setCart([...cart, foodData])
  }

  const handleOrder = () => {
    setCart([])
    toast.success(`Successfully Ordered "${cart.length}" foods`)
  }
  return (
    <div className="foods-container-parent">
      <div style={{ width: "75%" }} className="foods-container">
        {foods.map((food, index) => (
          <SingleFood key={index} addToCart={addToCart} food={food}></SingleFood>
        ))}
      </div>

      <div style={{ width: "25%", background: "gray" }}>
        <h1>Cart</h1>
        <Cart cart={cart}></Cart>
        <button className="btn" onClick={handleOrder}>Order</button>

      </div>
      <ToastContainer />
    </div>
  );
};

export default FoodSection;
