# Sales Dashboard

A modern, responsive sales analytics dashboard built with React, TypeScript, and Tailwind CSS. Features beautiful visualizations, dark mode support, and interactive data exploration.

## 🚀 Features

- **Multi-Year Sales Data**: View and compare sales across 2022, 2023, and 2024
- **2025 Forecast**: Linear trend line projecting future sales
- **Interactive Filtering**: Filter by sales threshold or product category
- **Multiple Chart Types**: Bar, Line, Area, and Pie charts with smooth animations
- **Year Comparison**: Toggle years on/off for dynamic comparison
- **Dark/Light Theme**: Elegant theme switching with system preference detection
- **Chart Download**: Export any chart as a high-quality PNG image
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Custom Tooltips**: Detailed information with percentage change indicators

## 📁 Project Structure (Atomic Design)

```
src/
├── components/
│   ├── atoms/              # Basic building blocks
│   │   ├── Badge.tsx
│   │   ├── IconButton.tsx
│   │   ├── Input.tsx
│   │   └── Select.tsx
│   ├── molecules/          # Combinations of atoms
│   │   ├── ChartContainer.tsx
│   │   ├── ChartTypeSelector.tsx
│   │   ├── FilterInput.tsx
│   │   ├── StatCard.tsx
│   │   └── YearSelector.tsx
│   ├── organisms/          # Complex components
│   │   ├── CategoryChart.tsx
│   │   ├── DashboardHeader.tsx
│   │   ├── ForecastChart.tsx
│   │   ├── SalesChart.tsx
│   │   ├── SalesComparisonChart.tsx
│   │   └── ThemeToggle.tsx
│   └── ui/                 # Shadcn UI components
├── data/
│   └── sales.ts            # Mock sales data and utilities
├── hooks/
│   └── useTheme.ts         # Theme management hook
├── pages/
│   └── Dashboard.tsx       # Main dashboard page
└── index.css               # Design system tokens
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Chart visualizations
- **Lucide React** - Icons
- **html-to-image** - Chart export functionality

## 🎨 Design System

The project uses a custom design system with:

- CSS Variables for theming (HSL color format)
- Semantic color tokens (primary, accent, chart colors)
- Glass morphism effects for cards
- Smooth animations and micro-interactions
- Responsive typography

## 📊 Available Charts

1. **Sales Overview Chart** - Bar/Line chart with year selection
2. **Year-over-Year Comparison** - Side-by-side comparison
3. **2025 Forecast Chart** - Area chart with trend line
4. **Category Distribution** - Donut chart showing revenue by category

## 🔧 Setup & Usage

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open `http://localhost:5173` in your browser

## 📝 Key Interactions

- **Toggle Years**: Click year badges to show/hide data series
- **Switch Chart Type**: Use the chart type buttons to change visualization
- **Filter Data**: Set minimum threshold or select category
- **Export Chart**: Click download button on any chart
- **Theme Toggle**: Click sun/moon icon in header

---


