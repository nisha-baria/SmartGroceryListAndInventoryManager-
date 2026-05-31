'use client'
import { useEffect, useState } from 'react';

export default function Pantry() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/inventory/overview')
      .then(res => res.json())
      .then(setItems);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Pantry Inventory</h1>
      <div className="grid md:grid-cols-3 gap-3 mt-3">
        {items.map(x => {
          const isExpired = new Date(x.expiryAt) < new Date(); // Expiry logic
          return (
            <div key={x.id} className={`p-3 border rounded-xl ${isExpired ? 'bg-red-200' : 'bg-emerald-100'}`}>
              <div className="font-medium">{x.itemName}</div>
              <p className="text-sm">Expiry: {new Date(x.expiryAt).toLocaleDateString()}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}