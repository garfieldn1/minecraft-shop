import useCartStore from "../../Store/cartStore";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <div>
      <h2>Cart ({cart.length})</h2>

      {cart.length === 0 && <p>Cart bo‘sh</p>}

      {cart.map((item, index) => (
        <div key={index}>
          {item.name}
          <button onClick={() => removeFromCart(item.id)}>❌</button>
        </div>
      ))}

      {cart.length > 0 && (
        <button onClick={clearCart}>Clear cart</button>
      )}
    </div>
  );
}

export default Cart;
