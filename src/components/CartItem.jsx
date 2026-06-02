export default function CartItem({ item, removeItem }) {
  return (
    <div className="cartItem">
      <span>
        {item.name} ({item.size})
      </span>

      <span>${item.price}</span>

      <button onClick={() => removeItem(item.cartId)}>
        ❌
      </button>
    </div>
  );
}