import React, { useState } from "react";

import Productitems from "../ProductItems/Productitems";

export default function Products() {
  const [productList, setProduct] = useState([
    { id: 0, productName: "dell", price: 458867, onSale: true },
    { id: 1, productName: "HP", price: 458867, onSale: true },
    { id: 2, productName: "samsunge", price: 84567, onSale: false },
    { id: 3, productName: "iphone", price: 784567, onSale: true },
    { id: 4, productName: "Hp897654", price: 444567, onSale: false },
    { id: 5, productName: "dell567", price: 884567, onSale: true },
  ]);

  function increaseProduct(productIndex) {
    console.log("increase", productIndex);
    const ProductsCopy = structuredClone(productList);
    ProductsCopy[productIndex].price += 1;
    setProduct(ProductsCopy);
  }
  function decreaseProduct(productIndex) {
    console.log("decrease", productIndex);
    const ProductsCopy = structuredClone(productList);
    ProductsCopy[productIndex].price -= 1;
    setProduct(ProductsCopy);
  }
  return (
    <>
      <div className="row my-2 gy-2 ">
        {productList.map((item, index) => {
          return (
            <Productitems
              products={item}
              index={index}
              increaseFun={increaseProduct}
              decreaseFun={decreaseProduct}
            />
          );
        })}
      </div>
    </>
  );
}
