# MerchantPulse - PineLabs Growth Console

A comprehensive merchant growth console built for PineLabs that provides powerful analytics, customer insights, and automated growth tools for merchants.

## 🚀 Features

### ✅ Implemented (MVP)
- **Dashboard Overview** - Key metrics and performance indicators
- **Daily Insight Feed** - Store health cards with actionable insights
- **Customer Identity Stitching** - Unified customer profiles across all touchpoints
- **Unified Segmentation Engine** - Auto-generated and custom customer segments

### 🔄 In Development
- **EMI Intelligence Dashboard** - EMI analytics and optimization tools
- **Gift Card Activation & Reload Playbooks** - Automated gift card workflows
- **Personalized Offer Engine** - AI-driven offer recommendations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Charts**: Recharts
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd merchant-pulse
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Mock Data

The application uses comprehensive mock data to demonstrate all features:

- **Customer Profiles**: 5 sample customers with complete identity stitching
- **Transactions**: Sample transaction history across payment methods
- **Segments**: Auto-generated and custom customer segments
- **Store Health**: Real-time metrics and insights
- **EMI Analytics**: EMI performance and trends
- **Gift Cards**: Gift card lifecycle data
- **Offers**: Personalized offer performance metrics

## 🎯 Key Features Explained

### Customer Identity Stitching
- **Card Token Linking**: Associates payment cards with customer profiles
- **Phone Number Mapping**: Links phone numbers across transactions
- **UPI VPA Integration**: Connects UPI Virtual Payment Addresses
- **PG Email Correlation**: Maps payment gateway emails to customers
- **Unified View**: Single customer profile across all touchpoints

### Daily Insight Feed
- **Store Health Cards**: At-a-glance business health metrics
- **Trend Analysis**: Performance trends with visual indicators
- **Actionable Insights**: AI-generated recommendations
- **Real-time Updates**: Live data with automated refresh

### Segmentation Engine
- **Auto Segments**: AI-generated segments based on behavior patterns
- **Custom Segments**: Advanced segmentation with multiple criteria
- **Dynamic Updates**: Segments update automatically as customer behavior changes
- **Performance Tracking**: Revenue and engagement metrics per segment

## 🚀 Deployment

The application is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Dashboard home page
│   ├── insights/          # Daily insights page
│   ├── customers/         # Customer identity stitching
│   └── segments/          # Segmentation engine
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   └── dashboard/        # Dashboard-specific components
├── data/                 # Mock data and types
├── lib/                  # Utility functions
└── types/               # TypeScript type definitions
```

## 🎨 Design System

- **Colors**: Blue primary with semantic colors for status
- **Typography**: System fonts with clear hierarchy
- **Components**: Consistent design language across all features
- **Responsive**: Mobile-first responsive design
- **Accessibility**: WCAG compliant components

## 📈 Performance

- **Fast Loading**: Optimized with Next.js 14 and Turbopack
- **Efficient Rendering**: React Server Components where applicable
- **Minimal Bundle**: Tree-shaking and code splitting
- **SEO Ready**: Built-in SEO optimization

## 🔮 Future Enhancements

- **Real API Integration**: Replace mock data with live PineLabs APIs
- **Advanced Analytics**: Machine learning insights and predictions
- **Multi-tenant Support**: Support for multiple merchant accounts
- **Mobile App**: React Native companion app
- **Export Features**: PDF reports and data export
- **Notification System**: Real-time alerts and notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary to PineLabs.

---

Built with ❤️ for PineLabs merchants to accelerate their growth journey.