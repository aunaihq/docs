# SQFT Exchange

A modern fractional real estate investment platform built with Next.js 16, TypeScript, and Tailwind CSS.

![SQFT Exchange](https://sqft.exchange)

## Overview

SQFT Exchange is a platform that allows investors to own shares in premium rental properties worldwide, starting from just $100. This repository contains the frontend application.

## Features

- 🏠 **Fractional Real Estate Investing** - Own shares in premium properties starting at $100
- 💰 **Monthly Dividends** - Earn passive rental income deposited monthly
- 🌍 **Global Properties** - Invest in properties across Dubai, NYC, London, Singapore, and more
- 📊 **Real-time Portfolio Tracking** - Monitor your investments and returns
- 🔒 **SEC Regulated** - All offerings comply with federal securities laws
- 📱 **Responsive Design** - Beautiful experience on all devices

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sqft-exchange/sqft-exchange.git
cd sqft-exchange
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
sqft-exchange/
├── src/
│   ├── app/                  # App Router pages
│   │   ├── about/            # About page
│   │   ├── faq/              # FAQ page
│   │   ├── how-it-works/     # How it works page
│   │   ├── login/            # Login page
│   │   ├── properties/       # Properties listing page
│   │   ├── signup/           # Signup page
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   └── components/           # Reusable components
│       ├── CTA.tsx           # Call-to-action section
│       ├── Features.tsx      # Features section
│       ├── Footer.tsx        # Footer component
│       ├── Hero.tsx          # Hero section
│       ├── HowItWorks.tsx    # How it works section
│       ├── Navigation.tsx    # Navigation bar
│       ├── Properties.tsx    # Properties showcase
│       ├── Stats.tsx         # Statistics section
│       └── Testimonials.tsx  # Testimonials section
└── public/                   # Static assets
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, features, properties, testimonials |
| Properties | `/properties` | Browse all available investment properties |
| How It Works | `/how-it-works` | Detailed explanation of the investment process |
| About | `/about` | Company information, team, mission & values |
| FAQ | `/faq` | Frequently asked questions |
| Sign Up | `/signup` | Create a new account |
| Login | `/login` | User authentication |

## Key Components

### Navigation
Responsive navigation with mobile menu, dropdown menus, and scroll-aware styling.

### Hero
Eye-catching hero section with animated property card, stats, and CTAs.

### Properties
Filterable and sortable property grid with funding progress, returns, and investor counts.

### Features
8 key features presented in a responsive grid with icons and descriptions.

### How It Works
4-step process with alternating layout and detailed explanations.

### Stats
Animated counter section showing key platform metrics.

### Testimonials
User testimonials with investment amounts and monthly returns.

### Footer
Comprehensive footer with links, social media, and legal information.

## Design System

### Colors
- Primary Blue: `#0066FF`
- Primary Dark: `#0052CC`
- Secondary Teal: `#00D4AA`
- Accent Orange: `#FF6B35`

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold weight
- Body: Regular weight

## License

Copyright © 2024 SQFT Exchange. All rights reserved.

## Disclaimer

This is a demo application. All investment information is fictional and for illustrative purposes only. Real estate investments involve risk, including loss of principal.
