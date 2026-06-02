function Menu({ pizzas, setSelectedPizza }) {
  return (
    <div className="menu">
      {pizzas.map((pizza) => (
        <div key={pizza.id} className="pizza-card">

          <img src={pizza.image} alt={pizza.name} />

          <h3>{pizza.name}</h3>
          <p>${pizza.price}</p>

          {/* ✔ THIS BUTTON MUST WORK */}
          <button
            className="btn"
            onClick={() => setSelectedPizza(pizza)}
          >
            Customize 🍕
          </button>

        </div>
      ))}
    </div>
  );
}

export default Menu;