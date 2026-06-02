import { useState } from "react";

function Customizer({ pizza, addToCart }) {
  const [extras, setExtras] = useState([]);

  const options = [
    "Olives",
    "Bacon",
    "Peppers",
    "Cheese",
  ];

  function toggle(item) {
    if (extras.includes(item)) {
      setExtras(extras.filter((e) => e !== item));
    } else {
      setExtras([...extras, item]);
    }
  }

  function handleAdd() {
    addToCart({ ...pizza, extras });
  }

  return (
    <div className="customizer">

      <h2>Customize {pizza.name}</h2>

      {options.map((opt) => (
        <label key={opt}>
          <input
            type="checkbox"
            checked={extras.includes(opt)}
            onChange={() => toggle(opt)}
          />
          {opt}
        </label>
      ))}

      {/* ✔ THIS BUTTON MUST WORK */}
      <button className="btn primary" onClick={handleAdd}>
        Add to Cart 🍕
      </button>

    </div>
  );
}

export default Customizer;