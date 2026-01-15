import React, { use, useState } from "react";

export default function Session2() {
  const [count, setCount] = useState(0);
  const [userName ,setUserName]=useState('Yousef Ahmed Samy')
  console.log(count);
  function changeCount() {
    setCount(count + 1);
    console.log(count);
  }
  function changeUserName(user){
    setUserName(user);
    console.log(userName);
  }
  return (
    <>
      <h1 className="text-danger text-center">Session Two</h1>
      <p>Count : {count}</p>
      <button className="btn btn-danger" onClick={changeCount}>change count</button>
      <p>User Name : {userName}</p>
      <button className="btn btn-primary " onClick={()=>{
        changeUserName('samy');
      }}> Change User Name</button>
    </>
  );
}
