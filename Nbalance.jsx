import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Nbalancen = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { Ibalance = "$0", Texpenses = "$0.00", Cbalance = "$0" } = location.state || {};
    
    const handleBack = () => {
        navigate("/");
    };
    
    return(
        <div class="nb">
            <h1 class="nb1">SPENDING ANALYZED</h1>
            <div class="ulimagen">
              <ul>
                 <li>INITIAL BALANCE: {Ibalance}</li>
                 <li>TOTAL EXPENSES: {Texpenses}</li>
                 <li>NEGATIVE BALANCE: {Cbalance}</li>
              </ul>
              <img src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png" alt="Credit Card" class="image-icon" />
            </div>
            <h3 class="nb2">BALANCE INSUFFICIENT!</h3>
            <button onClick={handleBack}>BACK</button>
        </div>
    )
}

export default Nbalancen;