import React from "react";
import "./App.css";
import ProfileCard from "./components/ProfileCard";

import meOne from "./assets/me4.jpeg";
import meTwo from "./assets/me3.jpg";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<ProfileCard image={meOne} name={name} role="Software Engineer" />}></Route>
      <Route path='/header' element={<Header/>}>Header</Route>
    </Routes>
    </BrowserRouter>
    

  
   

  );
}

export default App;