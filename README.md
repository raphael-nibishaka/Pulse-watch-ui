# 🌐 Pulse Watch - Enterprise Uptime Monitoring Dashboard

Pulse Watch is a high-performance, enterprise-grade status monitoring dashboard designed for real-time surveillance of critical infrastructure. Built with React and TypeScript, it provides deep visibility into your microservices, APIs, and websites.

![Pulse Dashboard](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070)

## ✨ Core Features

- **Real-time Uptime Surveillance**: Visual tracking of service status (UP/DOWN) with sub-second precision.
- **Micro-Metric Analysis**: Latency auditing and historical response time distribution.
- **Rapid Deployment Hub**: Instant endpoint monitoring via the Quick-Add interface.
- **Global Health Overview**: Multi-regional status tracking for distributed architectures.
- **Enterprise-Grade UI**: Built with a "Command Center" aesthetic, utilizing Tailwind CSS and Framer Motion for fluid interactions.
- **Responsive Management**: Full CRUD operations for infrastructure monitoring.

## 🛠️ Technology Stack

- **Frontend**: [React 18](https://reactjs.org/) with [Vite](https://vitejs.dev/)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Radix UI](https://www.radix-ui.com/) + [Shadcn UI](https://ui.shadcn.com/)
- **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toasts**: [Sonner](https://sonner.stevenly.me/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/raphael-nibishaka/Pulse-watch-ui.git
   cd Pulse-watch-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory (optional, defaults to localhost:8080):
   ```env
   VITE_API_BASE_URL=http://your-backend-api.com/api
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

### Building for Production

```bash
npm run build
npm run preview
```

## 📂 Project Structure

```text
src/
├── components/     # Atomic UI components and layout blocks
├── hooks/          # Custom React Query hooks for API interaction
├── lib/            # Utility functions and shared logic
├── pages/          # Full-page view components
├── services/       # API abstraction layer
├── types/          # TypeScript interfaces and types
└── assets/         # Static assets and global styles
```

## ⚙️ How It Works

1. **Endpoint Registration**: Users input a URL/API endpoint in the "Rapid Deployment" hub.
2. **Background Surveillance**: The system initializes a background monitoring task (Handled by the backend service).
3. **Real-time Updates**: The dashboard polls the API every 30 seconds (configurable) to fetch the latest health metrics.
4. **Latency Tracking**: Response times are recorded and visualized in the latency distribution chart.
5. **Status Alerts**: Immediate visual feedback is provided if any service dips below operational thresholds.

## 🧪 Quality Assurance

The application has been through a rigorous testing phase, verifying the following:
- **UI Integrity**: Immersive Command Center layout confirmed on desktop and mobile.
- **Global Deployment**: Monitoring tool validation and real-time feedback loops.
- **Route Protection**: Verified secure access points and authorization guards.

## 🔒 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Raphael Nibishaka](https://github.com/raphael-nibishaka)
