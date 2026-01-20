import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { Ibalance = "$0", Texpenses = "$0.00", Cbalance = "$0" } = location.state || {};
    
    const handleBack = () => {
        navigate("/");
    };
    
    return(
        <div class="pb">
            <h1 class="pb1">SPENDING ANALYZED</h1>
            <div class="ulimagep">
               <ul>
                  <li>INITIAL BALANCE: {Ibalance}</li>
                  <li>TOTAL EXPENSES: {Texpenses}</li>
                  <li>POSITIVE BALANCE: +{Cbalance}</li>
               </ul>
               <img src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png" alt="Shopping Basket" class="image-icon" />
            </div>
            <h3 class="pb2">BALANCE SUFFICIENT!</h3>
            <button onClick={handleBack}>BACK</button>
        </div>
    )
}

export default About;