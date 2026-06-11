# SaaS CRM

A modern SaaS CRM web application built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- **Authentication**: Login and register UI (frontend only)
- **Dashboard**: Statistics cards with key metrics and customer growth chart
- **Customer Management**: Add, edit, delete, and view customer details
- **Responsive Design**: Clean sidebar navigation and mobile-friendly layout
- **Professional UI**: SaaS-style design with indigo (#4F46E5) primary color

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Fonts**: Geist Sans and Geist Mono

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── components/          # Reusable components
├── (auth)/             # Authentication pages
│   ├── login/
│   └── register/
├── customers/          # Customer management
│   └── [id]/          # Customer details
├── layout.tsx          # Root layout with conditional sidebar
├── page.tsx           # Dashboard
└── globals.css        # Global styles
```

## Pages

- `/` - Dashboard with statistics and chart
- `/login` - Login form
- `/register` - Registration form
- `/customers` - Customer list
- `/customers/[id]` - Customer details

## Mock Data

The application uses mock data for demonstration purposes. Customer data is hardcoded in the components.

## Build

```bash
npm run build
```

## Deployment

This app can be deployed to Vercel, Netlify, or any platform supporting Next.js.

For Vercel deployment:
```bash
npm run build
```

Then deploy the `.next` folder and `public` folder.
