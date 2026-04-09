"use client";

import { Brain, TrendingUp, AlertTriangle, Lightbulb, Zap, TrendingDown } from 'lucide-react';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">AI Insights</h2>
          <p className="text-muted-foreground">Smart recommendations and anomaly detection powered by AI.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
          <Brain size={18} />
          Refresh Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 bg-primary/10 border-primary/20 flex flex-col justify-between">
          <div>
             <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-4">
               <TrendingUp size={20} />
             </div>
             <p className="text-sm font-medium text-foreground">Projected Savings</p>
          </div>
          <div className="mt-4">
             <h3 className="text-3xl font-bold text-primary">$45,200</h3>
             <p className="text-xs text-muted-foreground mt-1">Found across 3 optimizations</p>
          </div>
        </div>

        <div className="glass-card p-6 bg-destructive/5 border-destructive/20 flex flex-col justify-between">
          <div>
             <div className="w-10 h-10 rounded-full bg-destructive/20 text-destructive flex items-center justify-center mb-4">
               <AlertTriangle size={20} />
             </div>
             <p className="text-sm font-medium text-foreground">Pricing Anomalies</p>
          </div>
          <div className="mt-4">
             <h3 className="text-3xl font-bold text-destructive">2</h3>
             <p className="text-xs text-muted-foreground mt-1">Requires immediate review</p>
          </div>
        </div>
        
        <div className="glass-card p-6 bg-accent/10 border-accent/20 flex flex-col justify-between">
          <div>
             <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-4">
               <Lightbulb size={20} />
             </div>
             <p className="text-sm font-medium text-foreground">Vendor Suggestions</p>
          </div>
          <div className="mt-4">
             <h3 className="text-3xl font-bold text-accent">5</h3>
             <p className="text-xs text-muted-foreground mt-1">New suppliers recommended</p>
          </div>
        </div>
        
        <div className="glass-card p-6 bg-success/10 border-success/20 flex flex-col justify-between">
          <div>
             <div className="w-10 h-10 rounded-full bg-success/20 text-success flex items-center justify-center mb-4">
               <TrendingDown size={20} />
             </div>
             <p className="text-sm font-medium text-foreground">Delivery Delays</p>
          </div>
          <div className="mt-4">
             <h3 className="text-3xl font-bold text-success">-12%</h3>
             <p className="text-xs text-muted-foreground mt-1">Delay reduction this quarter</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Zap size={20} className="text-primary" />
            Strategic Recommendations
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-md border border-border hover:border-primary/50 transition-colors">
              <h4 className="font-bold text-foreground mb-1">Consolidate IT Hardware Purchasing</h4>
              <p className="text-sm text-muted-foreground mb-3">
                You are currently purchasing similar IT equipment from 4 different vendors. Consolidating to Apex Manufacturing could yield a 12% volume discount.
              </p>
              <button className="text-primary text-sm font-medium hover:underline">View Analysis</button>
            </div>
            <div className="p-4 bg-white/5 rounded-md border border-border hover:border-primary/50 transition-colors">
              <h4 className="font-bold text-foreground mb-1">Renegotiate Logistics Contracts</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Average shipping costs have risen 18% above market index. AI recommends initiating an RFQ for Q4 logistics.
              </p>
              <button className="text-primary text-sm font-medium hover:underline">Create RFQ Draft</button>
            </div>
            <div className="p-4 bg-white/5 rounded-md border border-border hover:border-primary/50 transition-colors">
              <h4 className="font-bold text-foreground mb-1">Shift Orders to Regional Supplier</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Switching raw materials sourcing to Beta Suppliers reduces delivery times from 14 days to 3 days with marginal price impact.
              </p>
              <button className="text-primary text-sm font-medium hover:underline">Compare Vendors</button>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-destructive">
            <AlertTriangle size={20} />
            Risk & Anomaly Detection
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-destructive/10 rounded-md border border-destructive/20 border-l-4 border-l-destructive">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-destructive">Price Spike Detected</h4>
                <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded">High Risk</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Quote Q-005 from Global Tech Supplies specifies a unit price 45% higher than their historical average for identical items over the past 12 months.
              </p>
            </div>
            <div className="p-4 bg-yellow-500/10 rounded-md border border-yellow-500/20 border-l-4 border-l-yellow-500">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-yellow-500">Decreasing Reliability Score</h4>
                <span className="text-xs bg-yellow-500 text-yellow-900 px-2 py-0.5 rounded">Medium Risk</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Omega Systems' on-time delivery rate has dropped below 80% for the last 3 orders. Consider alternative suppliers for upcoming critical RFQ-2023-095.
              </p>
            </div>
            <div className="p-4 bg-white/5 rounded-md border border-border border-l-4 border-l-border">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-foreground">Expiring Contracts</h4>
                <span className="text-xs bg-white/10 text-foreground px-2 py-0.5 rounded">Low Risk</span>
              </div>
              <p className="text-sm text-muted-foreground">
                2 service level agreements (SLAs) are set to expire in the next 30 days. Action required to prevent lapse in vendor coverage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
