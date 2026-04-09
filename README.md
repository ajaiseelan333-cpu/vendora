# SmartProcure - AI Procurement ERP

SmartProcure is a full-stack, AI-powered Procurement ERP system designed to automate the entire procurement lifecycle—from vendor management and quoting to purchasing, inventory tracking, and financial analysis.

## Features

- **Authentication**: Role-based access control (Admin, Procurement Manager, Finance).
- **Vendor Management**: Track suppliers, manage their information, and assign AI-calculated reliability ratings.
- **RFQ Management**: Create Requests for Quotations, invite vendors, and track status.
- **Quote Processing (AI)**: Upload quotes (PDF/Excel), automatically extract key data points (price, delivery terms) using OpenAI, and normalize formats for comparison.
- **AI Recommendation**: Compare multiple vendor quotes using AI to receive ranked recommendations and cost-saving insights.
- **Purchasing & Approvals**: Automated Purchase Order generation from winning quotes, with budget tracking and an approval workflow.
- **Inventory Tracking**: Sync completed POs directly into stock tracking with reorder level alerts.
- **Finance Module**: Cashflow projections, transaction ledgers, and anomalous pricing alerts.

## Technology Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS v4, Recharts, Lucide Icons.
- **Backend**: Node.js, Express.js, MongoDB + Mongoose.
- **AI**: OpenAI GPT-4 API for NLP extraction and recommendations.
- **Deployment**: Docker & Docker Compose.

## Folder Structure

\`\`\`
SmartProcure/
├── client/           # Next.js frontend application
│   ├── src/app/      # Pages (Dashboard, Vendors, RFQ, Quotes, etc.)
│   ├── src/components# Reusable UI components
│   └── package.json
├── server/           # Express backend API
│   ├── models/       # Mongoose Schemas (User, Vendor, RFQ, etc.)
│   ├── routes/       # API endpoint controllers
│   ├── services/     # AI integration and file parsing
│   └── package.json
└── docker-compose.yml
\`\`\`

## Quick Start

### 1. Environment Variables
Create a \`.env\` file in the \`server\` directory:
\`\`\`env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://mongodb:27017/smartprocure
JWT_SECRET=your_jwt_secret_here
OPENAI_API_KEY=sk-your-openai-key  # Optional: App uses mock data if this is omitted.
\`\`\`

### 2. Run with Docker
The easiest way to start both the client and server is using Docker Compose:
\`\`\`bash
docker-compose up --build
\`\`\`

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend API Server**: [http://localhost:5000](http://localhost:5000)

### 3. Local Development (Without Docker)

**Backend:**
\`\`\`bash
cd server
npm install
npm run dev
\`\`\`

**Frontend:**
\`\`\`bash
cd client
npm install
npm run dev
\`\`\`

## API Documentation

| Endpoint | Method | Description |
|----------|--------|-------------|
| \`/api/auth/login\` | POST | Authenticate user |
| \`/api/auth/signup\` | POST | Register new user |
| \`/api/vendors\` | GET/POST | Manage vendors |
| \`/api/rfq\` | GET/POST/PUT | Create and manage RFQs |
| \`/api/quotes/upload\` | POST | Upload quote files (PDF/Excel) |
| \`/api/ai/analyze-quotes\` | POST | Extract structured data using AI |
| \`/api/ai/recommend-vendor\` | POST | Get AI rankings and comparison |
| \`/api/purchase-orders\` | GET/POST | Generate Purchase Orders |
| \`/api/inventory\` | GET/PUT | View/Manage stock |
| \`/api/finance/transactions\`| GET/POST | Query financial ledger |

---
*Built as a production-ready MVP for Procurement Automation.*
