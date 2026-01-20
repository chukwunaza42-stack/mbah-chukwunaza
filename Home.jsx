import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
    const [balance, setBalance] = useState(() => {
        return localStorage.getItem("balance") || "";
    });
    const [items, setItems] = useState(() => {
        const savedItems = localStorage.getItem("items");
        return savedItems ? JSON.parse(savedItems) : [];
    });

    useEffect(() => {
        localStorage.setItem("balance", balance);
    }, [balance]);

    useEffect(() => {
        localStorage.setItem("items", JSON.stringify(items));
    }, [items]);

    const handleAddItem = () => {
        const newItem = {
            id: items.length + 1,
            name: `Item ${items.length + 1}`,
            price: "",
            quantity: "",
            totalPrice: "$0.00"
        };
        setItems([...items, newItem]);
    };

    const updateItem = (id, field, value) => {
        const updatedItems = items.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                if (field === "price" || field === "quantity") {
                    const price = parseFloat(updated.price) || 0;
                    const qty = parseFloat(updated.quantity) || 0;
                    const total = price * qty;
                    updated.totalPrice = "$" + (Number.isInteger(total) ? total : total.toFixed(2));
                }
                return updated;
            }
            return item;
        });
        setItems(updatedItems);
    };

    const calculateTotal = () => {
        let total = 0;
        items.forEach(item => {
            const value = parseFloat(item.totalPrice.replace('$', '')) || 0;
            total += value;
        });
        const totalFormatted = Number.isInteger(total) ? total : total.toFixed(2);
        return "$" + totalFormatted;
    };

    const handleAnalyze = () => {
        const Texpenses = calculateTotal();
        const Ibalance = balance;
        const expensesValue = parseFloat(Texpenses.replace('$', '')) || 0;
        const balanceValue = parseFloat(Ibalance) || 0;
        const Cbalance = balanceValue - expensesValue;
        const absValue = Number.isInteger(Cbalance) ? Math.abs(Cbalance) : Math.abs(Cbalance).toFixed(2);
        const Cbalance_formatted = Cbalance >= 0 ? "$" + absValue : "-$" + absValue;
        
        const analyzeData = {
            Ibalance: "$" + Ibalance,
            Texpenses,
            Cbalance: Cbalance_formatted
        };
        
        if (Cbalance >= 0) {
            navigate("/Pbalance", { state: analyzeData });
        } else {
            navigate("/Nbalance", { state: analyzeData });
        }
    };

    const removeItem = () => {
        if (items.length > 0) {
            const updatedItems = items.slice(0, -1);
            setItems(updatedItems);
        }
    };

    const clearAllItems = () => {
        setItems([]);
    };

    return(
        <>
            <header>
                <p className="analyze">ANALYZE YOUR SPENDING</p>
            </header>
            <main>
                <div className="balance">
                    <div className="tbalance">BALANCE</div>
                    <p className="rbalance1">
                        <span>$</span>
                        <input 
                            placeholder="BALANCE..." 
                            className="rbalance" 
                            type="number"
                            value={balance}
                            onChange={(e) => setBalance(e.target.value)}
                        />
                    </p>
                </div>
                <table id="myTable">
                    <thead>
                        <tr className="container">
                            <th className="list">LIST</th>
                            <th className="price">PRICE</th>
                            <th className="number">NUMBER OF ITEMS</th>
                            <th className="tprice">TOTAL PRICE</th>
                        </tr>
                    </thead>
                    <tbody id="tableBody">
                        {items.map(item => (
                            <tr key={item.id}>
                                <td>
                                    <input 
                                        type="text" 
                                        placeholder="Item name"
                                        value={item.name}
                                        onChange={(e) => updateItem(item.id, "name", e.target.value)}
                                        className="input-cell"
                                    />
                                </td>
                                <td>
                                    <span>$</span>
                                    <input 
                                        type="number" 
                                        placeholder="0.00"
                                        value={item.price}
                                        onChange={(e) => updateItem(item.id, "price", e.target.value)}
                                        className="input-cell"
                                    />
                                </td>
                                <td>
                                    <input 
                                        type="number" 
                                        placeholder="0"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, "quantity", e.target.value)}
                                        className="input-cell"
                                    />
                                </td>
                                <td>{item.totalPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="button-container">
                    <div className="button-row">
                        <button onClick={handleAddItem}>ADD ITEM</button>
                        <button onClick={removeItem}>REMOVE ITEM</button>
                    </div>
                    <button onClick={clearAllItems} className="button-clear">CLEAR</button>
                </div>
            </main>
            <footer>
                <button id="root" onClick={handleAnalyze}>ANALYZE</button>
            </footer>
        </>
    )
}

export default Home;