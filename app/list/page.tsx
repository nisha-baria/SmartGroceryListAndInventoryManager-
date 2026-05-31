'use client';
import { useState, useEffect } from 'react';

export default function GroceryList() {
  const [items, setItems] = useState<any[]>([]);
  const [formData, setFormData] = useState({ 
    name: '', category: '', quantity: 1, minStockLevel: 2, expiryDate: '' 
  });
  const [filter, setFilter] = useState('All');

  const fetchItems = async () => {
    const res = await fetch('http://localhost:5000/api/grocery');
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  // --- LOGIC CALCULATIONS ---
  const isExpiringSoon = (date: string) => {
    if (!date) return false;
    const expiry = new Date(date);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3; // 3 દિવસની અંદર એક્સપાયર થતી વસ્તુઓ
  };

  const lowStockItems = items.filter(item => item.quantity <= item.minStockLevel);
  const filteredItems = filter === 'All' ? items : items.filter(i => i.category === filter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/grocery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setFormData({ name: '', category: '', quantity: 1, minStockLevel: 2, expiryDate: '' });
    fetchItems();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">Smart Inventory Manager</h1>

      {/* લો-સ્ટોક એલર્ટ વિભાગ */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-100 border-l-4 border-red-500 p-4 mb-6 rounded shadow">
          <h2 className="text-red-700 font-bold">⚠️ Low Stock Alerts:</h2>
          <p className="text-sm">{lowStockItems.map(i => i.name).join(', ')}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl shadow-md mb-6">
        <input className="border p-2 rounded" placeholder="Item Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
        <input className="border p-2 rounded" type="date" value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} />
        <button className="bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700">Add Item</button>
      </form>

      {/* Filter */}
      <select className="mb-4 p-2 border rounded w-full" onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All Categories</option>
        {[...new Set(items.map(i => i.category))].map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>

      {/* List */}
      <div className="grid gap-4">
        {filteredItems.map((item: any) => {
          const expiringSoon = isExpiringSoon(item.expiryDate);
          return (
            <div key={item._id} className={`p-4 rounded-xl shadow flex justify-between items-center border-2 ${expiringSoon ? 'border-red-400 bg-red-50' : 'bg-white'}`}>
              <div>
                <p className="font-bold">{item.name}</p>
                <p className={`text-sm ${expiringSoon ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                  Expires: {item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="font-bold text-lg">Qty: {item.quantity}</span>
                <button onClick={() => {/* અહીં update logic લખો */}} className="text-red-500 font-bold">X</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}