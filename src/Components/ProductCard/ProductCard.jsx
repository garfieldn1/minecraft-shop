import React from "react";
import useCartStore from "../../Store/cartStore";
import "./ProductCard.css"

function ProductCard({ product }) {
  // faqat addToCart funksiyasini olish
  const addToCart = useCartStore((state) => state.addToCart);

  

  return (
    <div className="product-card">
      <img className="pimg" src={product.img} alt="" />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price} coins</p>
      <button
        className="mc-min-btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
