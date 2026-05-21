import React, { useState } from 'react';
import { useExpenseState, useExpenseDispatch } from './context/ExpenseContext';
import './App.css';

function App() {
  const state = useExpenseState();
  const dispatch = useExpenseDispatch();

  const [username, setUsername] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food'); 

  const totalExpenses = state.expenses.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch({ type: 'LOGIN', payload: username });
    }
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    setUsername('');
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category
    };

    dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
   
    setTitle('');
    setAmount('');
  };

  if (!state.user) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>Welcome Back</h1>
          <p>Sign in to manage your expenses.</p>
          <form onSubmit={handleLogin}>
            <input 
              type="text" 
              placeholder="Enter your username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Access Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">Track<span className="logo-alt">Spend</span></div>
        <div className="nav-right">
          <span className="welcome-msg">Welcome, <strong>{state.user}</strong>!</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="balance-banner">
          <span className="banner-title">TOTAL EXPENSES</span>
          <h2>Rs. {totalExpenses.toFixed(2)}</h2>
        </div>

        <section className="form-card">
          <h3>Add New Expense</h3>
          <form onSubmit={handleAddExpense} className="expense-form">
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Expense Title" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="number" 
                placeholder="Amount" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Food">Food</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Bills">Bills</option>
                <option value="Shopping">Shopping</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <button type="submit" className="btn-submit">Add Expense</button>
          </form>
        </section>

        <section className="list-card">
          <h3>Expense List</h3>
          {state.expenses.length === 0 ? (
            <p className="no-data">No expenses yet.</p>
          ) : (
            <div className="expense-list">
              {state.expenses.map((expense) => (
                <div key={expense.id} className="expense-item">
                  <div className="item-left">
                    <span className="item-title">{expense.title}</span>
                    <span className="item-category">{expense.category}</span>
                  </div>
                  <div className="item-right">
                    <span className="item-amount">Rs. {expense.amount.toFixed(2)}</span>
                    <button 
                      onClick={() => dispatch({ type: 'DELETE_EXPENSE', payload: expense.id })} 
                      className="btn-delete"
                      title="Delete Expense"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;