import React from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./Home.jsx";
import Pbalance from "./Pbalance.jsx";
import Nbalance from "./Nbalance.jsx";
import "./CSS.css";

const App = () => {
    return (
        <BrowserRouter>
           <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Pbalance" element={<Pbalance />} />
              <Route path="/Nbalance" element={<Nbalance />} />
           </Routes>
        </BrowserRouter>
    );
};

export default App;
