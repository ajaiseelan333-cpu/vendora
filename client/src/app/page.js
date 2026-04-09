"use client";

import { Building2, FileText, ShoppingCart, TrendingUp } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Mock Data
const kpis = [
  { title: "Total Vendors", value: "124", change: "+4.5%", icon: Building2, positive: true },
  { title: "Active RFQs", value: "18", change: "+12.2%", icon: FileText, positive: true },
  { title: "Pending POs", value: "7", change: "-2.4%", icon: ShoppingCart, positive: false },
  { title: "Est. Savings", value: "$45,200", change: "+14.1%", icon: TrendingUp, positive: true },
];

const spendingData = [
  { name: 'Jan', spending: 4000 },
  { name: 'Feb', spending: 3000 },
  { name: 'Mar', spending: 2000 },
  { name: 'Apr', spending: 2780 },
  { name: 'May', spending: 1890 },
  { name: 'Jun', spending: 2390 },
  { name: 'Jul', spending: 3490 },
];

const vendorPerformanceData = [
  { name: 'Quality', value: 400 },
  { name: 'Delivery', value: 300 },
  { name: 'Pricing', value: 300 },
  { name: 'Support', value: 200 },
];

const COLORS = ['#6366f1', '#10b981', '#3b82f6', '#f59e0b'];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground">Monitor procurement metrics, vendor performance, and AI insights.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
          Generate Report
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="glass-card p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h3 className="text-3xl font-bold">{kpi.value}</h3>
                  <span className={`text-xs font-medium ${kpi.positive ? 'text-success' : 'text-destructive'}`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-primary">
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Spending Trends</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} 
                />
                <Line type="monotone" dataKey="spending" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4">Vendor Satisfaction (AI Score)</h3>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vendorPerformanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {vendorPerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-4">Recent Approvals Needed</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-white/5">
              <tr>
                <th className="px-4 py-3 rounded-tl-md">RFQ ID</th>
                <th className="px-4 py-3">Vendor</th>
                <th className="px-4 py-3">Item Count</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-tr-md">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-medium text-accent">RFQ-2023-089</td>
                <td className="px-4 py-3">Global Tech Supplies</td>
                <td className="px-4 py-3">12</td>
                <td className="px-4 py-3">$14,500</td>
                <td className="px-4 py-3">
                  <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs font-bold">Pending</span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-primary hover:text-primary/80 font-medium">Review</button>
                </td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 font-medium text-accent">RFQ-2023-090</td>
                <td className="px-4 py-3">Apex Manufacturing</td>
                <td className="px-4 py-3">3</td>
                <td className="px-4 py-3">$8,200</td>
                <td className="px-4 py-3">
                  <span className="bg-success/20 text-success px-2 py-1 rounded-full text-xs font-bold">Approved</span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-muted-foreground hover:text-foreground font-medium">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
