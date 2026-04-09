"use client";

import { useState } from 'react';
import { Search, AlertTriangle, Package, RefreshCw, Archive } from 'lucide-react';

// Mock Data
const mockInventory = [
  {
    id: 'INV-1001',
    sku: 'LAP-PRO-15',
    itemName: 'Q3 Office Laptops (Pro 15")',
    quantity: 45,
    reorderLevel: 10,
    lastPurchasePrice: '$1,200',
    status: 'in_stock'
  },
  {
    id: 'INV-1002',
    sku: 'RACK-HVY-001',
    itemName: 'Warehouse Racking System Unit',
    quantity: 4,
    reorderLevel: 5,
    lastPurchasePrice: '$450',
    status: 'low_stock'
  },
  {
    id: 'INV-1003',
    sku: 'SFT-LIC-CRM',
    itemName: 'CRM Software Licenses',
    quantity: 0,
    reorderLevel: 20,
    lastPurchasePrice: '$150',
    status: 'out_of_stock'
  }
];

export default function InventoryPage() {
  const [inventory, setInventory] = useState(mockInventory);
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_stock': return 'bg-success/20 text-success';
      case 'low_stock': return 'bg-yellow-500/20 text-yellow-500';
      case 'out_of_stock': return 'bg-destructive/20 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Inventory Tracking</h2>
          <p className="text-muted-foreground">Monitor stock levels, set reorder points, and track assets.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white/5 border border-border text-foreground px-4 py-2 rounded-md hover:bg-white/10 transition-colors flex items-center gap-2 font-medium">
             <RefreshCw size={18} />
             Sync Stock
          </button>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
            <Package size={18} />
            Receive Items
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
         <div className="glass-card p-4 flex items-center justify-between border-l-4 border-l-success">
            <div>
               <p className="text-sm font-medium text-muted-foreground">Healthy Stock</p>
               <h3 className="text-2xl font-bold mt-1 text-foreground">1,204 Items</h3>
            </div>
            <Package size={24} className="text-success opacity-80" />
         </div>
         <div className="glass-card p-4 flex items-center justify-between border-l-4 border-l-yellow-500">
            <div>
               <p className="text-sm font-medium text-muted-foreground">Low Stock Warnings</p>
               <h3 className="text-2xl font-bold mt-1 text-yellow-500">12 Items</h3>
            </div>
            <AlertTriangle size={24} className="text-yellow-500 opacity-80" />
         </div>
         <div className="glass-card p-4 flex items-center justify-between border-l-4 border-l-destructive">
            <div>
               <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
               <h3 className="text-2xl font-bold mt-1 text-destructive">3 Items</h3>
            </div>
            <Archive size={24} className="text-destructive opacity-80" />
         </div>
      </div>

      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-4 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, SKU..." 
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-white/5">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Item Name</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Reorder Level</th>
              <th className="px-4 py-3">Last Purchase</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {inventory.map((item) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-4 py-4 font-mono text-xs text-accent">{item.sku}</td>
                <td className="px-4 py-4 font-medium text-foreground">{item.itemName}</td>
                <td className="px-4 py-4 font-bold">{item.quantity}</td>
                <td className="px-4 py-4 text-muted-foreground">{item.reorderLevel}</td>
                <td className="px-4 py-4">{item.lastPurchasePrice}</td>
                <td className="px-4 py-4">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(item.status)}`}>
                    {getStatusLabel(item.status)}
                  </span>
                </td>
                <td className="px-4 py-4">
                   <button className="text-primary hover:underline text-xs font-medium">Update</button>
                   {item.status !== 'in_stock' && (
                     <button className="ml-3 text-accent hover:underline text-xs font-medium">Reorder</button>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
