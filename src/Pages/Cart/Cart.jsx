import useCartStore from "../../Store/cartStore";
import "./Cart.css"
import PRODUCTS from "../Shop/Shop"

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const sum = cart.reduce((total, item) => {
    return total + item.price;
  }, 0);

  function poor() {
    alert("thank you for working with us");
    clearCart()
  }

  return (
    <div>
      <h1 style={{ textAlign: "center", color: "white" }}>Cart</h1>
      <br />
      {cart.length === 0 && <p style={{ color: "white", textAlign: "center" }}>Cart is empty</p>}

      <span className="df">
        {cart.map((item, index) => (
          <div className="cdiv" key={index}>
            <h2 className="whitename"> {item.name}</h2>
            <span className="cspan">
              <h3 className="whiteprice">{item.price}</h3>
              <h2 className="white">coins</h2>
            </span>
            <button className="rcart" onClick={() => removeFromCart(item.id)}>Remove from cart</button>

          </div>
        ))}
      </span>
      {cart.length > 0 && (<h1 style={{ color: "white", position: "absolute", marginTop: "10px", marginLeft: "60px" }}>Total price: {sum}</h1>)}
      {cart.length > 0 && (<button className="clear" onClick={clearCart}>Clear cart</button>)}
      {cart.length > 0 && (<button style={{ marginLeft: "200px" }} className="clear fclear" onClick={poor}>formalize</button>)}
    </div>
  );
}

export default Cart;