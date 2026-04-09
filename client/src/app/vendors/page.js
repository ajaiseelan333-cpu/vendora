"use client";

import { useState } from 'react';
import { Plus, Search, Star, Edit, Trash2, MoreVertical } from 'lucide-react';

// Mock data
const mockVendors = [
  {
    id: '1',
    name: 'Global Tech Supplies',
    category: 'Hardware',
    contact: { email: 'sales@globaltech.com', phone: '+1234567890' },
    rating: { overall: 8.5, price: 8, quality: 9, delivery: 8.5 },
    status: 'active'
  },
  {
    id: '2',
    name: 'Apex Manufacturing',
    category: 'Components',
    contact: { email: 'orders@apex.com', phone: '+0987654321' },
    rating: { overall: 9.2, price: 9, quality: 9.5, delivery: 9 },
    status: 'active'
  },
  {
    id: '3',
    name: 'Logistics Pro',
    category: 'Services',
    contact: { email: 'hello@logisticspro.net', phone: '+1122334455' },
    rating: { overall: 7.0, price: 7, quality: 7, delivery: 7 },
    status: 'inactive'
  }
];

export default function VendorsPage() {
  const [vendors, setVendors] = useState(mockVendors);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Vendor Management</h2>
          <p className="text-muted-foreground">Manage your supplier directory and ratings.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
          <Plus size={18} />
          Add Vendor
        </button>
      </div>

      {/* Filters & Search */}
      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-4 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vendors..." 
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <select className="bg-background border border-border rounded-md px-3 py-2 text-sm outline-none">
            <option value="">All Categories</option>
            <option value="Hardware">Hardware</option>
            <option value="Components">Components</option>
            <option value="Services">Services</option>
          </select>
        </div>
      </div>

      {/* Vendors List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredVendors.map(vendor => (
          <div key={vendor.id} className="glass-card overflow-hidden hover:border-primary/50 transition-colors">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{vendor.name}</h3>
                  <span className="text-xs text-muted-foreground px-2 py-1 bg-white/5 rounded-md mt-1 inline-block">
                    {vendor.category}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    vendor.status === 'active' ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'
                  }`}>
                    {vendor.status}
                  </span>
                  <button className="p-1 text-muted-foreground hover:text-foreground">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <p className="text-sm text-foreground flex items-center gap-2">
                  <span className="text-muted-foreground w-12">Email:</span> {vendor.contact.email}
                </p>
                <p className="text-sm text-foreground flex items-center gap-2">
                  <span className="text-muted-foreground w-12">Phone:</span> {vendor.contact.phone}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">AI Rating Score</p>
                    <div className="flex items-center gap-1 text-accent font-bold">
                      <Star size={16} fill="currentColor" />
                      <span>{vendor.rating.overall}/10</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/5 hover:bg-white/10 rounded-md text-foreground transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="p-2 bg-destructive/10 hover:bg-destructive/20 rounded-md text-destructive transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
