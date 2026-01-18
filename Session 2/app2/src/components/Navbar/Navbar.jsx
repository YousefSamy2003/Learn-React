import React, { useState } from "react";
import About from "../About/About";

export default function Navbar() {
  const [name, setName] = useState("Yousef Samy");
  const [isGradeA, setIsGradeA] = useState(false);

  function handleClick() {
    if (name === "Yousef Samy") {
      setName("React Developer");
    } else {
      setName("Yousef Samy");
    }
  }

  console.log(name);
  return (
    <>
      {isGradeA ? <h1>Grade A</h1> : null}
      <div>Navbar{name}</div>
      <button
        onClick={() => {
          handleClick();
        }}
      >
        Click me
      </button>
      <About name={name} isGradeA={isGradeA} setIsGradeA={setIsGradeA} />
    </>
  );
}
