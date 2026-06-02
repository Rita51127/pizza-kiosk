function PizzaCard({ pizza, setSelectedPizza }) {
  return (
    <div className="pizza-card">
      <img src={pizza.image} alt={pizza.name} />

      <h3>{pizza.name}</h3>
      <p>${pizza.price}</p>

      {/* ✅ THIS IS YOUR BUTTON */}
      <button onClick={() => setSelectedPizza(pizza)}>
        Customize 🍕
      </button>
    </div>
  );
}

export default PizzaCard;