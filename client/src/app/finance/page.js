"use client";

import { useState } from 'react';
import { DollarSign, Wallet, ArrowUpRight, ArrowDownRight, CreditCard, FileText } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// Mock Data
const mockTransactions = [
  { id: 'TRX-9012', poId: 'PO-2023-045', vendor: 'Global Tech Supplies', amount: '$14,500', status: 'pending', date: '2023-10-06' },
  { id: 'TRX-9011', poId: 'PO-2023-044', vendor: 'Apex Manufacturing', amount: '$8,200', status: 'paid', date: '2023-10-02' },
  { id: 'TRX-9010', poId: 'PO-2023-043', vendor: 'Design Studio LLC', amount: '$3,500', status: 'paid', date: '2023-09-28' },
  { id: 'TRX-9009', poId: 'PO-2023-040', vendor: 'Logistics Pro', amount: '$1,200', status: 'overdue', date: '2023-09-15' },
];

const cashflowData = [
  { name: 'Week 1', in: 4000, out: 2400 },
  { name: 'Week 2', in: 3000, out: 1398 },
  { name: 'Week 3', in: 2000, out: 9800 },
  { name: 'Week 4', in: 2780, out: 3908 },
  { name: 'Week 5', in: 1890, out: 4800 },
];

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Finance & Budget</h2>
          <p className="text-muted-foreground">Track expenses, manage payments, and view budget insights.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
          <FileText size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Spend (YTD)</p>
              <h3 className="text-2xl font-bold text-foreground">$1.24M</h3>
            </div>
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
             <span className="text-success flex items-center"><ArrowDownRight size={14}/> 4.2%</span> below budget
          </p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
              <CreditCard size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Pending Payments</p>
              <h3 className="text-2xl font-bold text-foreground">$45,200</h3>
            </div>
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
             Across 14 open invoices
          </p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Overdue</p>
              <h3 className="text-2xl font-bold text-foreground">$3,400</h3>
            </div>
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
             <span className="text-destructive flex items-center"><ArrowUpRight size={14}/> 1.2%</span> increase this month
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Cash Flow Projection</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashflowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Area type="monotone" dataKey="in" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.2} name="Budget Allocation" />
                <Area type="monotone" dataKey="out" stackId="2" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} name="Expenses" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <h3 className="text-lg font-bold">Recent Transactions</h3>
            <div className="flex gap-2">
              <button className="text-xs bg-white/10 px-2 py-1 rounded">All</button>
              <button className="text-xs hover:bg-white/5 transition-colors px-2 py-1 rounded">Pending</button>
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5 sticky top-0">
                <tr>
                  <th className="px-4 py-3">ID / Vendor</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockTransactions.map((trx) => (
                  <tr key={trx.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-4 py-3">
                       <p className="font-bold text-foreground">{trx.id}</p>
                       <p className="text-xs text-muted-foreground">{trx.vendor}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{trx.date}</td>
                    <td className="px-4 py-3 font-mono font-medium text-right text-foreground">{trx.amount}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        trx.status === 'paid' ? 'bg-success/20 text-success' : 
                        trx.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 
                        'bg-destructive/20 text-destructive'
                      }`}>
                        {trx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-border text-center">
             <button className="text-sm font-medium text-primary hover:underline">View All Transactions</button>
          </div>
        </div>
      </div>
    </div>
  );
}
