import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, breakdown: {} });
  const [error, setError] = useState(""); 

  const API_URL = "http://127.0.0.1:8000"; 

  
  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`${API_URL}/expenses`);
      setExpenses(res.data);

      const sum = await axios.get(`${API_URL}/expenses/summary`);
      setSummary(sum.data);
      setError(""); 
    } catch (err) {
      console.error(err);
      setError("Failed to fetch expenses. Make sure backend is running.");
    }
  };

  
  const addExpense = async () => {
    if (!amount || !category || !date) {
      setError("Please fill all fields.");
      return;
    }

    try {
      await axios.post(`${API_URL}/expenses`, {
        amount: parseFloat(amount),
        category,
        date,
      });
      setAmount("");
      setCategory("");
      setDate("");
      fetchExpenses();
      setError(""); 
    } catch (err) {
      console.error(err);
      setError("Failed to add expense. Check backend connection.");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Add Expense</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={addExpense}>Add</button>

      <h2>All Expenses</h2>
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            {e.date} - ₹{e.amount} ({e.category})
          </li>
        ))}
      </ul>

      <h2>Summary</h2>
      <p>Total: ₹{summary.total}</p>
      <ul>
        {Object.entries(summary.breakdown).map(([cat, amt]) => (
          <li key={cat}>
            {cat}: ₹{amt}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
