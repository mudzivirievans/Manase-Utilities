# Manase Utilities Website

A premium, RPG fantasy-themed website for Manase Utilities - an irrigation and solar solutions company in Zimbabwe.

## Features

- **RPG Fantasy Aesthetic**: Unique design with ornate borders, parchment textures, and dramatic color palettes
- **Distinctive Typography**: Crimson Pro for display text, IBM Plex Sans for body text
- **Smooth Animations**: Staggered page loads, scroll-triggered reveals, and micro-interactions using Framer Motion
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Accessible**: ARIA labels, keyboard navigation, and focus management
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx        # Main page
│   └── globals.css     # Global styles and design system
├── components/
│   ├── Navbar.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── ProductsGrid.tsx # Irrigation products
│   ├── SolarSolutions.tsx # Solar solutions
│   ├── Services.tsx    # Services timeline
│   ├── Projects.tsx    # Case studies
│   ├── WhyChoose.tsx   # Features
│   ├── Process.tsx     # 4-step process
│   ├── FAQ.tsx         # FAQ accordion
│   ├── Contact.tsx     # Contact form
│   ├── Footer.tsx      # Footer
│   └── Chatbot.tsx     # Chatbot widget
└── lib/
    └── animations.ts   # Animation utilities
```

## Design System

### Colors
- **Primary**: Deep forest green (#1a4d3a)
- **Secondary**: Warm gold (#d4af37)
- **Accent**: Rich brown (#6b4423)
- **Parchment**: Cream tones (#f5f1e8)

### Typography
- **Display**: Crimson Pro (200, 400, 600, 900 weights)
- **Body**: IBM Plex Sans (400, 600 weights)

### Key Design Elements
- Ornate borders and decorative frames
- Parchment textures and layered backgrounds
- Staggered animations on scroll
- Smooth hover effects and transitions

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## License

© 2024 Manase Utilities. All rights reserved.


