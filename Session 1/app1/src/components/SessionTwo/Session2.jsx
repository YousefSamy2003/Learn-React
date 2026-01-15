import React, { use, useState } from "react";
import Footer from "../Footer/Footer";
import Products from "./../Products/Products";

export default function Session2() {
  //session two parent
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("Yousef Ahmed Samy");
  const [age, setAge] = useState(22);

  console.log(count);
  function changeCount() {
    setCount(count + 1);
    console.log(count);
  }
  function changeUserName(user) {
    setUserName(user);
    console.log(userName);
  }
  return (
    <>
      <Footer name={userName} age={age} />
      <h1 className="text-danger text-center">Session Two</h1>
      <p>Count : {count}</p>
      <button className="btn btn-danger" onClick={changeCount}>
        change count
      </button>
      <p>User Name : {userName}</p>
      <button
        className="btn btn-primary "
        onClick={() => {
          changeUserName("samy");
        }}
      >
        {" "}
        Change User Name
      </button>

      <Products />
    </>
  );
}
