import React from "react";
import Blog from "./components/Blog/Blog";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Session2 from "./components/SessionTwo/Session2";

export default function App() {
  // return(
  //   <React.Fragment>

  //   <Blog/>
  //   <Navbar/>
  // </React.Fragment>
  // )

  return (
    <>
      <h1 className="text-danger text-center">Session One</h1>
      <i className="fa-solid fa-address-book text-danger d-block mx-auto "></i>
      <i className="fa-solid fa-address-book text-danger  d-block mx-auto "></i>
      <Blog />
      <Navbar />
      <Footer />
      <Session2/>
    </>
  );
}
