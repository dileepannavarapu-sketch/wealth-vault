# Personal Wealth Tracker

A modern, dark-themed personal wealth management application built with React and Tailwind CSS. Track your assets, liabilities, and net worth with a beautiful, intuitive interface.

## Features

### 🏠 Dashboard
- **Summary Cards**: View total assets, liabilities, and net worth at a glance
- **Asset Allocation**: Visual breakdown of your portfolio by category
- **Real-time Calculations**: Automatic updates as you add/modify entries

### 💰 Asset Management
- Track investments across multiple categories (Mutual Funds, Gold, Stocks, Real Estate, etc.)
- Calculate returns percentage automatically
- Add notes and detailed information
- Full CRUD operations (Create, Read, Update, Delete)

### 📊 Liability Tracking
- Manage all your debts and loans
- Track principal, outstanding amounts, interest rates, and EMI
- Support for various loan types (Personal, Home, Car, Credit Card)
- Visual indicators for outstanding amounts

### 🎨 Modern UI/UX
- Dark theme optimized for financial data
- Responsive design for all devices
- Intuitive navigation with tabbed interface
- Clean, professional appearance

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom dark theme
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library
- **State Management**: React Context API
- **Storage**: localStorage (ready for API integration)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd personal-wealth-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   ├── dashboard/       # Dashboard-specific components
│   ├── assets/          # Asset management components
│   ├── liabilities/     # Liability management components
│   └── layout/          # Layout components
├── context/             # React Context for state management
├── hooks/               # Custom React hooks
├── utils/               # Utility functions and validators
├── __tests__/           # Unit tests
└── App.jsx              # Main application component
```

## Usage

### Adding Assets
1. Click "Add Asset" button in the header
2. Fill in asset details (name, category, invested amount, current value)
3. Add optional notes
4. Save to see it reflected in your dashboard

### Managing Liabilities
1. Click "Add Debt" button in the header
2. Enter liability information (name, type, principal, outstanding, interest rate, EMI)
3. Save to update your net worth calculation

### Viewing Analytics
- **Dashboard**: Overview of your financial position
- **Assets Tab**: Detailed view of all your investments
- **Liabilities Tab**: Complete list of your debts

## Data Persistence

The application uses localStorage to persist your data across browser sessions. Your data is stored locally and never sent to external servers.

## Future Enhancements

- **API Integration**: Connect to external financial data sources
- **Historical Tracking**: View performance over time
- **Goal Setting**: Set and track financial goals
- **Export/Import**: Backup and restore your data
- **Multi-user Support**: Family account management
- **Advanced Analytics**: Charts, trends, and insights

## Testing

The project includes comprehensive unit tests for:
- Utility functions (calculations, formatting)
- Data validation
- Component logic

Run tests with:
```bash
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue in the repository.