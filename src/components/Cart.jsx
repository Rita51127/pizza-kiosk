function Cart({
  cart,
  subtotal,
  tax,
  total,
  removeItem,
  increaseQty,
  decreaseQty,
}) {
  return (
    <div>
      <h2>🛒 Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.cartId} className="cart-item">
          <h4>{item.name}</h4>

          <p>${item.price}</p>

          {/* QUANTITY CONTROLS */}
          <div className="qty">
            <button onClick={() => decreaseQty(item.cartId)}>
              -
            </button>

            <span>{item.qty}</span>

            <button onClick={() => increaseQty(item.cartId)}>
              +
            </button>
          </div>

          <button onClick={() => removeItem(item.cartId)}>
            Remove ❌
          </button>
        </div>
      ))}

      <hr />

      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Tax: ${tax.toFixed(2)}</p>
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;