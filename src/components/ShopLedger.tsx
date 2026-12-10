import React, { useState } from 'react';
import { ShoppingBag, Plus, Trash2, Package } from 'lucide-react';
import { ShopItem, ShopTransaction } from '../types';

interface ShopLedgerProps {
  items: ShopItem[];
  setItems: React.Dispatch<React.SetStateAction<ShopItem[]>>;
  shopTransactions: ShopTransaction[];
  setShopTransactions: React.Dispatch<React.SetStateAction<ShopTransaction[]>>;
}

export const ShopLedger: React.FC<ShopLedgerProps> = ({
  items,
  setItems,
  shopTransactions,
  setShopTransactions
}) => {
  const [showAddItem, setShowAddItem] = useState(false);
  const [showSell, setShowSell] = useState(false);

  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Stationery');
  const [stockQty, setStockQty] = useState('');
  const [unitPrice, setUnitPrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');

  const [selectedItemId, setSelectedItemId] = useState('');
  const [sellQty, setSellQty] = useState('1');
  const [customerName, setCustomerName] = useState('');

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !stockQty || !sellingPrice) return;

    const newItem: ShopItem = {
      id: Date.now().toString(),
      itemName,
      category,
      stockQty: parseInt(stockQty) || 0,
      unitPrice: parseFloat(unitPrice) || 0,
      sellingPrice: parseFloat(sellingPrice) || 0
    };

    setItems(prev => [...prev, newItem]);
    setItemName('');
    setStockQty('');
    setUnitPrice('');
    setSellingPrice('');
    setShowAddItem(false);
  };

  const handleSellItem = (e: React.FormEvent) => {
    e.preventDefault();
    const item = items.find(i => i.id === selectedItemId);
    if (!item) return;

    const qty = parseInt(sellQty) || 1;
    const totalAmount = qty * item.sellingPrice;

    const newTr: ShopTransaction = {
      id: Date.now().toString(),
      itemId: item.id,
      itemName: item.itemName,
      qty,
      totalAmount,
      type: 'sale',
      date: new Date().toISOString().split('T')[0],
      customerName: customerName || 'Walk-in Student'
    };

    setShopTransactions(prev => [newTr, ...prev]);
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, stockQty: Math.max(0, i.stockQty - qty) } : i));

    setSelectedItemId('');
    setSellQty('1');
    setCustomerName('');
    setShowSell(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            <span>Store & Inventory</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Shop Ledger & Stock Inventory</h2>
          <p className="text-slate-300 text-sm mt-1">Manage study stationery, calculators, books stock, and retail sales.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAddItem(true)}
            className="flex items-center gap-2 bg-slate-950 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 px-4 py-3 rounded-2xl font-bold text-sm transition-all"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
          <button
            onClick={() => setShowSell(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
          >
            <ShoppingBag className="w-4 h-4" /> New Sale
          </button>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Current Stock Inventory</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map(item => (
            <div key={item.id} className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-full text-xs font-semibold">
                  {item.category}
                </span>
                <span className={`text-xs font-bold ${item.stockQty < 10 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {item.stockQty} in stock
                </span>
              </div>
              <h4 className="font-bold text-white text-base">{item.itemName}</h4>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-500/20 text-slate-300">
                <span>Cost: ₹{item.unitPrice}</span>
                <span className="font-extrabold text-amber-400">Price: ₹{item.sellingPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Transactions */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white border-b border-amber-500/20 pb-4">Recent Shop Sales</h3>
        {shopTransactions.length === 0 ? (
          <p className="text-center py-8 text-slate-400 text-sm">No sales recorded yet.</p>
        ) : (
          <div className="space-y-3">
            {shopTransactions.map(tr => (
              <div key={tr.id} className="bg-slate-950/60 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{tr.itemName} (x{tr.qty})</h4>
                    <p className="text-xs text-slate-300">Customer: {tr.customerName} • {tr.date}</p>
                  </div>
                </div>
                <span className="font-extrabold text-amber-400 text-base">₹{tr.totalAmount}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Item Modal */}
      {showAddItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">Add New Shop Item</h3>
              <button onClick={() => setShowAddItem(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Item Name</label>
                <input
                  type="text"
                  placeholder="e.g. Scientific Calculator fx-991ES"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="Stationery">Stationery</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Books">Books</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Initial Stock Qty</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={stockQty}
                    onChange={(e) => setStockQty(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Unit Cost Price (₹)</label>
                  <input
                    type="number"
                    placeholder="800"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Selling Price (₹)</label>
                  <input
                    type="number"
                    placeholder="1200"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
                <button
                  type="button"
                  onClick={() => setShowAddItem(false)}
                  className="px-5 py-2.5 rounded-xl border border-amber-500/30 text-slate-300 hover:bg-slate-800 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-lg"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Sale Modal */}
      {showSell && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <h3 className="text-xl font-bold text-white">Record New Retail Sale</h3>
              <button onClick={() => setShowSell(false)} className="text-slate-400 hover:text-amber-400">✕</button>
            </div>

            <form onSubmit={handleSellItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Select Item</label>
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                >
                  <option value="">-- Choose Item --</option>
                  {items.map(item => (
                    <option key={item.id} value={item.id}>{item.itemName} (Stock: {item.stockQty} | ₹{item.sellingPrice})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={sellQty}
                    onChange={(e) => setSellQty(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">Customer Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-amber-500/20">
                <button
                  type="button"
                  onClick={() => setShowSell(false)}
                  className="px-5 py-2.5 rounded-xl border border-amber-500/30 text-slate-300 hover:bg-slate-800 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-lg"
                >
                  Complete Sale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
