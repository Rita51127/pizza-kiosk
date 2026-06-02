import { useState } from "react";
import "./index.css";

import Menu from "./components/Menu";
import Customizer from "./components/Customizer";
import Cart from "./components/Cart";

import pizzas from "./data/pizzas";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [cart, setCart] = useState([]);
  const [dark, setDark] = useState(false);

  // 🍕 ADD TO CART
  function addToCart(pizza) {
    const item = {
      ...pizza,
      cartId: Date.now(),
      qty: 1,
      extras: pizza.extras || [],
    };

    setCart([...cart, item]);
    toast.success("Added 🍕");
  }

  // ❌ REMOVE
  function removeItem(id) {
    setCart(cart.filter((item) => item.cartId !== id));
  }

  // 🔼 QTY +
  function increaseQty(id) {
    setCart(
      cart.map((item) =>
        item.cartId === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  }

  // 🔽 QTY -
  function decreaseQty(id) {
    setCart(
      cart.map((item) =>
        item.cartId === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  }

  // 💰 TOTAL
  const subtotal = cart.reduce(
    (a, b) => a + b.price * b.qty,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* BACKGROUND */}
      <div className="bg-3d"></div>

      {/* HEADER */}
      <header className="topbar">
        <h1>🍕 Slice & Spice Kitchen</h1>

        <div className="top-actions">
          <button className="btn primary">
            🔥 Order Now
          </button>

          <button
            className="btn toggle"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="main-layout">

        {/* 🍕 CENTER MENU */}
        <div className="menu-center">
          <Menu
            pizzas={pizzas}
            setSelectedPizza={setSelectedPizza}
          />

          {/* CUSTOMIZER */}
          {selectedPizza && (
            <div className="customizer-box">
              <Customizer
                pizza={selectedPizza}
                addToCart={addToCart}
              />
            </div>
          )}
        </div>

        {/* 🛒 CART */}
        <div className="cart-right">
          <Cart
            cart={cart}
            subtotal={subtotal}
            tax={tax}
            total={total}
            removeItem={removeItem}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
          />
        </div>

      </div>

      {/* TOTAL BAR */}
      <div className="bottom-total">
        💰 Total: ${total.toFixed(2)}
      </div>

      <ToastContainer />
    </div>
  );
}