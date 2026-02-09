# 🍳 KitchenSync

**Smart Inventory Management for Modern Restaurants**

KitchenSync connects to your restaurant's POS system, automatically tracks inventory based on sales, and provides real-time insights to reduce food waste and optimize ordering.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ecf8e)

---

## 🎯 Purpose

Restaurant inventory management is broken:
- Manual counting wastes hours every week
- Food spoils because nobody tracks expiration dates
- Ordering is guesswork without sales data
- POS systems don't talk to inventory systems

**KitchenSync fixes this** by automatically syncing with your POS (Clover, Toast) and deducting inventory as items sell.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐    │
│  │  Landing  │  │ Dashboard │  │ Inventory │  │  Insights │    │
│  │   Page    │  │   Home    │  │   List    │  │  Charts   │    │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘    │
│  ┌───────────┐  ┌───────────┐                                   │
│  │  Recipes  │  │ Settings  │                                   │
│  │  Mapping  │  │   Page    │                                   │
│  └───────────┘  └───────────┘                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      NEXT.JS API ROUTES                          │
│  ┌─────────────────────┐  ┌─────────────────────┐               │
│  │  /api/webhooks/     │  │  /api/webhooks/     │               │
│  │       clover        │  │        toast        │               │
│  └─────────────────────┘  └─────────────────────┘               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        SUPABASE                                  │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐    │
│  │Restaurants│  │ Inventory │  │   Menu    │  │   Sales   │    │
│  │           │  │   Items   │  │   Items   │  │           │    │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘    │
│  ┌───────────┐                                                   │
│  │  Recipes  │                                                   │
│  │           │                                                   │
│  └───────────┘                                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL INTEGRATIONS                         │
│  ┌─────────────────────┐  ┌─────────────────────┐               │
│  │     Clover API      │  │      Toast API      │               │
│  │  - Orders/Sales     │  │  - Orders/Sales     │               │
│  │  - Menu Items       │  │  - Menu Items       │               │
│  │  - Webhooks         │  │  - Webhooks         │               │
│  └─────────────────────┘  └─────────────────────┘               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 14 (App Router) | React framework with SSR |
| Styling | Tailwind CSS | Utility-first CSS |
| Language | TypeScript | Type safety |
| Database | Supabase | PostgreSQL + Auth + Realtime |
| Hosting | Vercel | Edge deployment |
| POS | Clover, Toast | Point-of-sale integration |

---

## 📊 Database Schema

```typescript
// Restaurants - The main account
interface Restaurant {
  id: string
  name: string
  pos_type: 'clover' | 'toast' | null
  pos_credentials: object | null  // Encrypted API keys
  created_at: string
}

// Inventory Items - What you have in stock
interface InventoryItem {
  id: string
  restaurant_id: string
  name: string
  unit: string               // 'lbs', 'oz', 'each', etc.
  current_quantity: number
  par_level: number          // Minimum stock level (reorder point)
  cost_per_unit: number
  expiration_date: string | null
  category: string
}

// Menu Items - What you sell (synced from POS)
interface MenuItem {
  id: string
  restaurant_id: string
  name: string
  price: number
  pos_item_id: string        // ID from Clover/Toast
}

// Recipes - Links menu items to ingredients
interface Recipe {
  id: string
  menu_item_id: string
  inventory_item_id: string
  quantity_used: number      // Amount deducted per sale
}

// Sales - Transaction history (synced from POS)
interface Sale {
  id: string
  restaurant_id: string
  menu_item_id: string
  quantity: number
  sale_date: string
  pos_transaction_id: string
}
```

---

## 🔌 API Integrations

### Clover POS
- **Documentation:** https://docs.clover.com/
- **Auth:** OAuth 2.0
- **Webhooks:** ORDER_CREATED, ITEM_UPDATED
- **Endpoint:** `/api/webhooks/clover`

### Toast POS
- **Documentation:** https://doc.toasttab.com/
- **Auth:** Client credentials
- **Webhooks:** ORDER_CREATED, ORDER_PAID, MENU_UPDATED
- **Endpoint:** `/api/webhooks/toast`

---

## 📁 Project Structure

```
/src
├── /app                          # Next.js App Router
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── /dashboard
│   │   ├── page.tsx              # Dashboard home
│   │   ├── /inventory/page.tsx   # Inventory list
│   │   ├── /insights/page.tsx    # Analytics
│   │   ├── /recipes/page.tsx     # Recipe mapping
│   │   └── /settings/page.tsx    # Settings & integrations
│   └── /api
│       └── /webhooks
│           ├── /clover/route.ts  # Clover webhook handler
│           └── /toast/route.ts   # Toast webhook handler
├── /components
│   ├── /ui                       # Base components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   └── /dashboard                # Dashboard components
│       ├── Sidebar.tsx
│       ├── StatsCard.tsx
│       └── DashboardLayout.tsx
├── /lib
│   ├── /supabase                 # Supabase client
│   ├── /integrations             # POS API clients
│   │   ├── clover.ts
│   │   └── toast.ts
│   └── /utils                    # Utilities
└── /types
    └── database.ts               # TypeScript types
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Clover/Toast developer account (for POS integration)

### Installation

```bash
# Clone the repository
git clone https://github.com/io-benjamin/kitchen-sync.git
cd kitchen-sync

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Clover (optional)
CLOVER_APP_ID=your_clover_app_id
CLOVER_APP_SECRET=your_clover_secret

# Toast (optional)
TOAST_CLIENT_ID=your_toast_client_id
TOAST_CLIENT_SECRET=your_toast_secret
```

---

## 📋 TODO / Roadmap

### Phase 1: Foundation ✅
- [x] Project setup with Next.js 14
- [x] Basic UI components
- [x] Dashboard skeleton
- [x] Type definitions

### Phase 2: Database
- [ ] Supabase tables setup
- [ ] Row-level security policies
- [ ] Database migrations

### Phase 3: Authentication
- [ ] Supabase Auth integration
- [ ] Login/signup flows
- [ ] Session management

### Phase 4: Core Features
- [ ] CRUD for inventory items
- [ ] Recipe mapping interface
- [ ] Manual inventory adjustments
- [ ] Expiration date tracking

### Phase 5: POS Integration
- [ ] Clover OAuth flow
- [ ] Toast OAuth flow
- [ ] Menu item sync
- [ ] Order/sales sync
- [ ] Webhook processing

### Phase 6: Analytics
- [ ] Sales trends charts
- [ ] Waste reports
- [ ] Top sellers analysis
- [ ] Food cost calculations

### Phase 7: Notifications
- [ ] Low stock alerts
- [ ] Expiration warnings
- [ ] Email notifications
- [ ] SMS alerts (optional)

### Phase 8: Polish
- [ ] Mobile responsiveness
- [ ] Performance optimization
- [ ] Error handling
- [ ] Loading states

---

## 🎨 Design Principles

- **Clean & Professional:** Dashboard aesthetic suitable for restaurant operations
- **Dark Mode:** Full dark mode support for late-night inventory checks
- **Green Accent:** Fresh/eco theme reinforcing the waste-reduction mission
- **Mobile-First:** Works on tablets for walk-around inventory checks

---

## 🤝 Contributing

This is a skeleton project. Contributions welcome once core features are implemented.

---

## 📄 License

MIT License - feel free to use this for your restaurant!

---

## 🙋 Support

Questions? Issues? Open a GitHub issue or contact the maintainer.

---

**Built with 💚 for restaurants everywhere**
