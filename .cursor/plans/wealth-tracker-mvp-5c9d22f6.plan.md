<!-- 5c9d22f6-2f1c-40b7-9911-e1c3b910261b c0dd6a59-f9ff-4997-9aec-4af7436c7fe5 -->
# Personal Wealth Tracker MVP

## Overview

Build a React-based personal wealth management portal matching the provided UI mockups with dark theme, tabbed navigation, and comprehensive asset/liability tracking. Include unit tests for all core functionality.

## Project Setup

- Initialize React app with Vite for faster development
- Configure Tailwind CSS with custom dark theme colors
- Install Vitest + React Testing Library for unit testing
- Set up ESLint and Prettier for code quality

## UI Design (From Mockups)

### Color Scheme

- Background: Dark slate (#1e293b, #0f172a)
- Primary accent: Emerald green (#10b981) for assets
- Danger accent: Red (#ef4444) for liabilities  
- Info accent: Blue (#3b82f6) for net worth
- Text: White/gray for readability

### Layout Components

1. **Header**: Logo ($ icon + "WealthTracker"), tab navigation, action buttons
2. **Dashboard Tab**: Summary cards + asset allocation chart
3. **Assets Tab**: Data table with invested/current/returns columns
4. **Liabilities Tab**: Data table with principal/outstanding/EMI columns
5. **Modal Forms**: Add/edit overlays for assets and debts

## Core Features

### 1. Navigation System

- Three-tab navigation: Dashboard, Assets, Liabilities
- Active tab styling with blue border and hover effects
- Responsive layout with mobile considerations

### 2. Dashboard View

Display financial summary:

- **Total Assets Card** (green) - sum of all current asset values
- **Total Liabilities Card** (red) - sum of all outstanding debts
- **Net Worth Card** (blue) - Assets minus Liabilities
- **Asset Allocation Chart** - horizontal bars showing category breakdown with percentages

### 3. Assets Management

Table columns: Name, Category, Invested, Current Value, Returns, Actions

- Calculate returns: `((currentValue - invested) / invested) * 100`
- Color-code returns: negative (red), positive (green)
- Categories: Mutual Funds, Gold, Lending, Land, Stocks, Real Estate, Other
- CRUD operations via modal forms

### 4. Liabilities Management  

Table columns: Name, Type, Principal, Outstanding, Interest Rate, EMI, Actions

- Types: Personal Loan, Home Loan, Car Loan, Credit Card, Other
- Display all monetary values with ₹ symbol
- CRUD operations via modal forms

### 5. Data Management

- localStorage for persistence (easy to swap with API later)
- Context API for global state management
- Proper data models with validation
- Auto-save on changes

## React Architecture & Best Practices

### Component Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   └── Layout.jsx
│   ├── dashboard/
│   │   ├── DashboardView.jsx
│   │   ├── SummaryCard.jsx
│   │   └── AssetAllocationChart.jsx
│   ├── assets/
│   │   ├── AssetsView.jsx
│   │   ├── AssetTable.jsx
│   │   └── AssetModal.jsx
│   ├── liabilities/
│   │   ├── LiabilitiesView.jsx
│   │   ├── LiabilityTable.jsx
│   │   └── LiabilityModal.jsx
│   └── common/
│       ├── Button.jsx
│       ├── Modal.jsx
│       └── Input.jsx
├── context/
│   └── WealthContext.jsx
├── hooks/
│   ├── useLocalStorage.js
│   ├── useAssets.js
│   └── useLiabilities.js
├── utils/
│   ├── calculations.js
│   ├── formatters.js
│   └── validators.js
├── __tests__/
│   ├── components/
│   ├── hooks/
│   └── utils/
├── App.jsx
└── main.jsx
```

### Design Patterns

- **Composition**: Reusable components (Button, Modal, Input)
- **Container/Presenter**: Separate logic from UI
- **Custom Hooks**: Encapsulate data fetching and business logic
- **Context API**: Global state without prop drilling
- **Controlled Components**: Forms with proper validation

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

1. **Utils Tests**: calculations.js (returns %, totals, allocations)
2. **Hook Tests**: useLocalStorage, useAssets, useLiabilities
3. **Component Tests**:

   - SummaryCard renders correct values
   - AssetTable displays and sorts data
   - Modal forms validate input
   - Navigation switches views

4. **Integration Tests**: Full CRUD flows for assets/liabilities

### Test Coverage Goals

- Utility functions: 100%
- Custom hooks: 90%+
- Components: 80%+
- Overall: 85%+

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS (JIT mode)
- **Icons**: Lucide React
- **Charts**: Simple CSS-based bars (no heavy library needed for MVP)
- **Testing**: Vitest + React Testing Library + jsdom
- **State**: Context API
- **Storage**: localStorage (with API adapter pattern)

## Future-Proofing for Hybrid Model

- Abstract data layer with adapter pattern:
  ```js
  // dataService.js can swap between localStorage/API
  const dataService = {
    getAssets: () => { /* localStorage or API */ },
    createAsset: (data) => { /* ... */ }
  }
  ```

- Support for external data source flag per asset
- Sync mechanism ready to implement
- Schema versioning for data migrations

## Development Plan

1. **Setup**: Vite project, Tailwind, testing infrastructure
2. **Foundation**: Context, hooks, utils with tests
3. **UI Components**: Reusable buttons, modals, inputs
4. **Dashboard**: Summary cards and allocation chart
5. **Assets**: Table, modal, CRUD operations
6. **Liabilities**: Table, modal, CRUD operations  
7. **Polish**: Responsive design, animations, accessibility
8. **Testing**: Comprehensive test suite

### To-dos

- [ ] Initialize React project with Vite and install dependencies (Tailwind, Recharts)
- [ ] Create localStorage hook and define data models for assets and debts
- [ ] Build AssetForm and AssetList components with CRUD operations
- [ ] Build DebtForm and DebtList components with CRUD operations
- [ ] Create NetWorthCard and CategoryChart components for analytics
- [ ] Integrate all components into main Dashboard layout with styling