"use client";

import { useState } from 'react';
import { UploadCloud, File, AlertCircle, FileText, CheckCircle } from 'lucide-react';

// Mock Data
const mockQuotes = [
  {
    id: 'Q-001',
    vendor: 'Global Tech Supplies',
    rfq: 'RFQ-2023-089',
    uploadedAt: '2023-10-05',
    status: 'analyzed',
    price: '$14,500',
    deliveryTime: '14 days'
  },
  {
    id: 'Q-002',
    vendor: 'Apex Manufacturing',
    rfq: 'RFQ-2023-089',
    uploadedAt: '2023-10-06',
    status: 'pending',
    price: '-',
    deliveryTime: '-'
  }
];

export default function QuotesPage() {
  const [quotes, setQuotes] = useState(mockQuotes);
  const [isUploading, setIsUploading] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Quote Management</h2>
          <p className="text-muted-foreground">Upload and manage vendor quotes for AI analysis.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <UploadCloud size={20} className="text-primary" />
              Upload Quote
            </h3>
            
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-white/5">
              <UploadCloud size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-sm font-medium mb-1">Drag and drop file here</p>
              <p className="text-xs text-muted-foreground mb-4">or click to browse (PDF, Excel)</p>
              <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Select File
              </button>
            </div>
            
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Select RFQ</label>
                <select className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary">
                  <option>RFQ-2023-089: Q3 Laptops</option>
                  <option>RFQ-2023-090: Warehouse Racks</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Select Vendor</label>
                <select className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary">
                  <option>Global Tech Supplies</option>
                  <option>Apex Manufacturing</option>
                  <option>Logistics Pro</option>
                </select>
              </div>
              
              <button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors">
                Upload & Process
              </button>
            </div>
          </div>
          
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertCircle size={20} className="text-accent flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-accent">AI Processing</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Once uploaded, our AI will automatically extract pricing, terms, and delivery schedules from the document to standardize comparison.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quotes List Section */}
        <div className="lg:col-span-2">
          <div className="glass-card">
            <div className="p-4 border-b border-border">
              <h3 className="text-lg font-bold">Recent Uploads</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                  <tr>
                    <th className="px-4 py-3">Quote ID / File</th>
                    <th className="px-4 py-3">Vendor</th>
                    <th className="px-4 py-3">RFQ</th>
                    <th className="px-4 py-3">Extracted Details</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {quotes.map(quote => (
                    <tr key={quote.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 text-primary rounded-md">
                            <FileText size={16} />
                          </div>
                          <div>
                            <p className="font-medium">{quote.id}</p>
                            <p className="text-xs text-muted-foreground">{quote.uploadedAt}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">{quote.vendor}</td>
                      <td className="px-4 py-4 text-accent">{quote.rfq}</td>
                      <td className="px-4 py-4">
                        {quote.status === 'analyzed' ? (
                          <div className="text-xs">
                            <span className="block"><span className="text-muted-foreground">Price:</span> {quote.price}</span>
                            <span className="block"><span className="text-muted-foreground">Delivery:</span> {quote.deliveryTime}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">Awaiting analysis...</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        {quote.status === 'analyzed' ? (
                          <span className="flex items-center gap-1 text-success text-xs font-bold bg-success/20 px-2 py-1 rounded-full w-fit">
                            <CheckCircle size={12} />
                            Analyzed
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-500/20 px-2 py-1 rounded-full w-fit">
                            <AlertCircle size={12} />
                            Processing
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
