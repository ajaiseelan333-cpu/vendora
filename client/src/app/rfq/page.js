"use client";

import { useState } from 'react';
import { Plus, Search, Calendar, Package, Clock, MousePointerClick } from 'lucide-react';

// Mock data
const mockRFQs = [
  {
    id: 'RFQ-2023-089',
    title: 'Q3 Office Laptops',
    description: 'Provide 50 high-performance laptops for engineering team.',
    deadline: '2023-10-15',
    status: 'sent',
    itemsCount: 1,
    vendorsInvited: 4
  },
  {
    id: 'RFQ-2023-090',
    title: 'Warehouse Racking System',
    description: 'Heavy duty steel racks for new distribution center.',
    deadline: '2023-10-20',
    status: 'draft',
    itemsCount: 5,
    vendorsInvited: 0
  },
  {
    id: 'RFQ-2023-085',
    title: 'Marketing Agency Services',
    description: 'Retainer for Q4 digital marketing campaigns.',
    deadline: '2023-09-30',
    status: 'closed',
    itemsCount: 3,
    vendorsInvited: 3
  }
];

export default function RFQPage() {
  const [rfqs, setRfqs] = useState(mockRFQs);
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status) => {
    switch(status) {
      case 'draft': return 'bg-muted text-muted-foreground';
      case 'sent': return 'bg-accent/20 text-accent';
      case 'closed': return 'bg-destructive/20 text-destructive';
      case 'awarded': return 'bg-success/20 text-success';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">RFQ Management</h2>
          <p className="text-muted-foreground">Create and track Requests for Quotation.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
          <Plus size={18} />
          Create RFQ
        </button>
      </div>

      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-4 w-full max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search RFQs by title or ID..." 
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <select className="bg-background border border-border rounded-md px-3 py-2 text-sm outline-none">
            <option value="">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="closed">Closed</option>
            <option value="awarded">Awarded</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rfqs.map(rfq => (
          <div key={rfq.id} className="glass-card flex flex-col group hover:border-primary/50 transition-all cursor-pointer">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium text-accent">{rfq.id}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${getStatusColor(rfq.status)}`}>
                  {rfq.status}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{rfq.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{rfq.description}</p>
              
              <div className="space-y-2 mt-auto text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Package size={16} />
                  <span>{rfq.itemsCount} Items Requested</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar size={16} />
                  <span>Deadline: <span className="text-foreground">{rfq.deadline}</span></span>
                </div>
                {rfq.status === 'sent' && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock size={16} />
                    <span>Awaiting responses from {rfq.vendorsInvited} vendors</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4 border-t border-border mt-auto bg-white/5 flex gap-2">
              <button className="flex-1 bg-white/5 hover:bg-white/10 text-foreground py-2 rounded-md font-medium text-sm transition-colors text-center inline-block">
                View Details
              </button>
              {rfq.status === 'sent' && (
                <button className="flex-[2] bg-primary text-primary-foreground hover:bg-primary/90 py-2 rounded-md font-medium text-sm transition-colors text-center inline-block">
                  Analyze Quotes
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
