"use client";

import { useState } from 'react';
import { Search, Filter, ShoppingCart, CheckCircle, XCircle, Clock, FileText } from 'lucide-react';

// Mock Data
const mockPOs = [
  {
    id: 'PO-2023-045',
    vendor: 'Global Tech Supplies',
    amount: '$14,500',
    date: '2023-10-06',
    status: 'pending_approval',
    items: 50
  },
  {
    id: 'PO-2023-044',
    vendor: 'Apex Manufacturing',
    amount: '$8,200',
    date: '2023-10-02',
    status: 'approved',
    items: 12
  },
  {
    id: 'PO-2023-043',
    vendor: 'Design Studio LLC',
    amount: '$3,500',
    date: '2023-09-28',
    status: 'completed',
    items: 1
  }
];

export default function PurchaseOrdersPage() {
  const [pos, setPos] = useState(mockPOs);
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusDisplay = (status) => {
    switch(status) {
      case 'draft': 
        return { label: 'Draft', color: 'bg-muted text-muted-foreground', icon: FileText };
      case 'pending_approval': 
        return { label: 'Pending Approval', color: 'bg-yellow-500/20 text-yellow-500', icon: Clock };
      case 'approved': 
        return { label: 'Approved', color: 'bg-success/20 text-success', icon: CheckCircle };
      case 'rejected': 
        return { label: 'Rejected', color: 'bg-destructive/20 text-destructive', icon: XCircle };
      case 'completed': 
        return { label: 'Completed', color: 'bg-accent/20 text-accent', icon: ShoppingCart };
      default: 
        return { label: 'Unknown', color: 'bg-muted text-muted-foreground', icon: FileText };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Purchase Orders</h2>
          <p className="text-muted-foreground">Manage approvals, view PO details, and track fulfillment.</p>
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
              placeholder="Search POs..." 
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <button className="p-2 border border-border rounded-md hover:bg-white/5 transition-colors text-muted-foreground">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Approvals Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-bold">Requires Action</h3>
          {pos.filter(po => po.status === 'pending_approval').map(po => (
            <div key={`action-${po.id}`} className="glass-card p-4 border-l-4 border-l-yellow-500">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-foreground">{po.id}</span>
                <span className="text-sm font-medium text-destructive">{po.amount}</span>
              </div>
              <p className="text-sm border-b border-border pb-3 mb-3 text-muted-foreground">{po.vendor}</p>
              <div className="flex gap-2">
                <button className="flex-1 bg-success/10 text-success hover:bg-success/20 py-1.5 rounded text-xs font-bold transition-colors">
                  Approve
                </button>
                <button className="flex-1 bg-destructive/10 text-destructive hover:bg-destructive/20 py-1.5 rounded text-xs font-bold transition-colors">
                  Reject
                </button>
              </div>
            </div>
          ))}
          {pos.filter(po => po.status === 'pending_approval').length === 0 && (
             <div className="glass-card p-6 text-center text-muted-foreground">
               <CheckCircle size={32} className="mx-auto mb-2 text-success opacity-50" />
               <p className="text-sm">All caught up! No pending approvals.</p>
             </div>
          )}
        </div>

        {/* PO List */}
        <div className="lg:col-span-3 glass-card overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-white/5">
              <tr>
                <th className="px-4 py-3">PO Number</th>
                <th className="px-4 py-3">Vendor</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pos.map((po) => {
                const statusDetails = getStatusDisplay(po.status);
                const StatusIcon = statusDetails.icon;
                return (
                  <tr key={po.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                    <td className="px-4 py-4 font-bold text-foreground group-hover:text-primary transition-colors">
                      {po.id}
                    </td>
                    <td className="px-4 py-4">{po.vendor}</td>
                    <td className="px-4 py-4 text-muted-foreground">{po.date}</td>
                    <td className="px-4 py-4 font-medium">{po.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${statusDetails.color}`}>
                        <StatusIcon size={14} />
                        {statusDetails.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button className="text-primary hover:underline text-xs font-medium">View Invoice</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
