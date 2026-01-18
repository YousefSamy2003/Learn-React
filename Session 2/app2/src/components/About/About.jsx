import React from "react";

export default function About({ name, isGradeA, setIsGradeA }) {
  console.log(name, isGradeA, setIsGradeA);
  return (
    <>
      <div>About Component</div>
      <p>Name: {name}</p>
      <p>Is Grade A: {isGradeA ? "Yes" : "No"}</p>
      <button onClick={() => setIsGradeA(!isGradeA)}>Toggle Grade A</button>
    </>
  );
}
