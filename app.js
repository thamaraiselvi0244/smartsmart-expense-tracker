import React from 'react';
import ReactDOM from 'react-dom';

const { useState, useEffect } = React;

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('my_expenses');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, title: 'Bus Ticket (Erode - Cbe)', amount: 120, category: 'Travel' },
          { id: 2, title: 'Lunch', amount: 150, category: 'Food' },
        ];
  });

  const [budget, setBudget] = useState(2000);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('my_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    setExpenses([{ id: Date.now(), title, amount: Number(amount), category }, ...expenses]);
    setTitle('');
    setAmount('');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const percent = Math.min(Math.round((total / budget) * 100), 100);
  const filteredExpenses = filter === 'All' ? expenses : expenses.filter((item) => item.category === filter);

  return (
    <div style={{ maxWidth: '400px', margin: '15px auto', padding: '16px', fontFamily: 'sans-serif', background: '#f8fafc', borderRadius: '12px' }}>
      <h2 style={{ textAlign: 'center', color: '#0f172a', marginTop: 0 }}>💸 Smart Expense Tracker</h2>

      {/* Budget & Total Card */}
      <div style={{ background: '#2563eb', color: 'white', padding: '15px', borderRadius: '10px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
          <span>Total Spent</span>
          <span>Budget: ₹{budget}</span>
        </div>
        <h1 style={{ margin: '6px 0' }}>₹{total}</h1>
        <div style={{ background: 'rgba(255,255,255,0.3)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${percent}%`, background: percent > 80 ? '#f87171' : '#4ade80', height: '100%' }} />
        </div>
        <div style={{ fontSize: '12px', marginTop: '6px', textAlign: 'right' }}>{percent}% of budget used</div>
      </div>

      {/* Add Form */}
      <form onSubmit={addExpense} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Expense title (e.g. Coffee)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button type="submit" style={{ padding: '10px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>
          + Add Expense
        </button>
      </form>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', marginBottom: '12px' }}>
        {['All', 'Food', 'Travel', 'Bills', 'Other'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '6px 12px',
              borderRadius: '20px',
              border: 'none',
              fontSize: '12px',
              fontWeight: 'bold',
              background: filter === cat ? '#0f172a' : '#e2e8f0',
              color: filter === cat ? 'white' : '#334155',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Expense List */}
      <div>
        {filteredExpenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>No expenses in {filter}</p>
        ) : (
          filteredExpenses.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '10px', borderRadius: '8px', marginBottom: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              <div>
                <strong>{item.title}</strong>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{item.category}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontWeight: 'bold' }}>₹{item.amount}</span>
                <button onClick={() => deleteExpense(item.id)} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px' }}>X</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
