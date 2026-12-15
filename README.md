# Weather Analytics Dashboard

A modern weather analytics dashboard built with Next.js, shadcn/ui, and Recharts, displaying real-time weather data from Neon PostgreSQL database.

![Next.js](https://img.shields.io/badge/Next.js-16.5-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat&logo=tailwind-css)

## 🚀 Features

- **Real-time Weather Data**: Live weather metrics from Neon cloud database
- **Interactive Charts**: Temperature trends and rainfall visualization
- **Summary Cards**: Quick overview of temperature, humidity, and rainfall
- **Dark Mode Support**: Built-in dark mode compatibility
- **Responsive Design**: Optimized for desktop and mobile devices
- **TypeScript**: Full type safety with TypeScript
- **Modern UI**: Built with shadcn/ui components

## 📊 Dashboard Components

### Summary Cards
- Average Temperature (°C)
- Average Humidity (%)
- Total Rainfall (mm)

### Charts
- **Temperature Trends**: Line chart showing daily average, max, and min temperatures
- **Daily Rainfall**: Bar chart displaying precipitation over time

## 🛠️ Tech Stack

- **Framework**: Next.js 16.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui (Base UI)
- **Charts**: Recharts
- **Database**: PostgreSQL (Neon)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database (Neon recommended)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/Sobanamjad/weather-dashboard.git
cd weather-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env.local` file:
```env
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
```

4. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚢 Deployment

### Vercel Deployment

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable `DATABASE_URL` in Vercel settings
4. Deploy

## 📁 Project Structure

```
weather-dashboard/
├── app/
│   ├── api/
│   │   └── weather/
│   │       └── route.ts      # API route for weather data
│   ├── page.tsx              # Main dashboard page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   └── ui/                   # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       └── tabs.tsx
├── lib/
│   └── utils.ts              # Utility functions
├── components.json           # shadcn/ui config
├── next.config.ts            # Next.js config
├── tailwind.config.ts        # Tailwind config
└── tsconfig.json             # TypeScript config
```

## 🔌 API Endpoints

### GET /api/weather
Fetches weather summary data from database.

**Response:**
```json
[
  {
    "weather_data": "2026-12-09",
    "avg_temp": 16.09,
    "max_temp": 20.3,
    "min_temp": 13.1,
    "avg_humidity": 81.37,
    "total_rain": 0.4
  }
]
```

## 🎨 Customization

### Adding New Charts

1. Create a new component in `components/charts/`
2. Add API route in `app/api/`
3. Import and use in `app/page.tsx`

### Changing Colors

Edit the chart colors in `app/page.tsx`:
```typescript
<Line type="monotone" dataKey="avg_temp" stroke="#3b82f6" name="Avg Temp" />
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🔗 Related Projects

- [Weather ETL Pipeline](https://github.com/Sobanamjad/Weather-Pipeline-ETL-dbt) - Backend ETL pipeline with dbt
