import React from "react";

export default function Productitems(props) {
  //   console.log(props.products);
  const { productName, price, onSale } = props.products;
  console.log(productName);
  console.log(price);
  console.log(onSale);

  return (
    <>
      <div className="col-md-4  p-2 ">
        <div className=" p-3 border border-1 border-black">
          <p>productName :{productName}</p>
          <p>price : {price}</p>
          <button
            className="btn btn-primary mx-2"
            onClick={() => {
              props.increaseFun(props.index);
            }}
          >
            {" "}
            +{" "}
          </button>
          <button
            className="btn btn-danger "
            onClick={() => {
              props.decreaseFun(props.index);
            }}
          >
            {" "}
            -{" "}
          </button>
        </div>
      </div>
    </>
  );
}
