import React from "react";
import ProductCard from "../../Components/ProductCard/ProductCard";
import "./Shop.css"
import naxe from "../../Assets/naxe.png"
import image2 from "../../Assets/image copy.png"
import image3 from "../../Assets/image copy 2.png"
import gapple from "../../Assets/gapple.png"
import dsword from "../../Assets/dsword.png"
import nset from "../../Assets/nset.png"

const PRODUCTS = [
  { id: 1, img:naxe, name: "netherite axe", price: 250 },
  { id: 2, img:image2, name: "Mace", price: 300 },
  { id: 3, img: image3, name: "Elytra", price: 500 },
  { id: 4, img: gapple, name: "Golden apple", price: 150 },
  { id: 5, img: dsword, name: "Diamod sword", price: 500 },
  { id: 6, img: nset, name: "Netherite chestplate", price: 1000 },
];

function Shop() {
  return (
    <div className="shop-page">
      <h1 className="shop-title">Shop</h1>

      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Shop;
