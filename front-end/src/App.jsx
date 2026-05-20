import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
const App=()=>{
  return(
    <>
    <Navbar/>
    <Home/>
    <div className="w-full flex justify-end">
      <button className="bg-gray-700 text-white w-22 h-9 rounded-md cursor-pointer">Submit</button>
    </div>
    </>
    )
}

export default App