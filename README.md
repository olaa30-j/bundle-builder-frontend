# Bundle Builder
A responsive, interactive product bundle builder that allows users to create a customized security system by selecting cameras, subscription plans, sensors, and extra protection products.

The application provides a multi-step configuration experience with real-time bundle updates, product selection, quantity management, and pricing review.

## Overview

Bundle Builder is a full-stack product configuration application built to simplify the process of creating a customized security system.

The project includes a React frontend and a backend codebase responsible for supporting application data and API communication.

Users can:
- Browse available camera products and select variants.
- Choose a subscription plan.
- Add sensors and manage their quantities.
- Select additional protection products.
- Review selected products and pricing.
- Save their system configuration.
- Proceed to checkout.

## Features

### Multi-step Configuration
- Organized product selection through dedicated steps.
- Expandable and collapsible step sections.
- Step validation and selection tracking.
- Responsive layouts across desktop, tablet, and mobile.

### Product Selection
- Dynamic product cards.
- Variant selection, including color options.
- Product availability and quantity limits.
- Add, increase, and decrease product quantities.
- Selected product states.

### Bundle Review
- Centralized summary of selected products.
- Quantity and pricing calculations.
- Discount and original price display.
- Shipping and additional costs where applicable.

### User Experience
- Responsive UI.
- Loading skeletons.
- Error and empty states.
- Accessible interactive controls.
- Reusable components and consistent design tokens.

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Building reusable, component-based user interfaces. |
| TypeScript | Type safety and more maintainable application code. |
| Vite | Fast development server and optimized production builds. |
| Tailwind CSS | Utility-first styling and responsive design. |
| Zustand | Lightweight global state management for bundle selections, quantities, and user interactions. |
| TanStack Query | Managing server state, API requests, loading states, caching, and error handling. |
| Lucide React | Consistent and scalable iconography. |

### Backend

The project also includes backend code to support application data and API communication.

Backend technologies and implementation details are documented separately according to the backend codebase.

## Architecture & Technical Decisions

The application separates UI components, business logic, global state, and server data management to keep the codebase organized and maintainable.

```text
bundle-builder-frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── assets/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── camera/
│   │   │   ├── plan/
│   │   │   ├── sensor/
│   │   │   ├── extra-protection/
│   │   │   └── shared/
│   │   ├── bundle-steps/
│   │   └── review/
│   ├── data/
│   ├── hooks/
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── config/
│   └── styles/
├── .env
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts

### State Management: Zustand

Zustand was selected to manage client-side bundle state, including:
- Selected cameras and variants.
- Selected subscription plan.
- Selected sensors and quantities.
- Selected extra protection products.
- Bundle updates and related actions.

Its lightweight API and minimal boilerplate make it suitable for managing shared interactive state across multiple steps and components.

### Server State: TanStack Query

TanStack Query was selected to handle communication with the backend and manage server-side data.

It provides:
- API data fetching and caching.
- Loading and error states.
- Request lifecycle management.
- Separation between server state and client-side application state.

Using TanStack Query alongside Zustand keeps responsibilities clear: API data is managed separately from the user's current bundle configuration.

### Component Architecture

Reusable components help maintain consistency and reduce duplicated UI logic.

Shared product card presentation is separated from product-specific business logic. Camera and extra protection cards retain their own state and selection operations while sharing common UI components.

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/olaa30-j/bundle-builder-frontend.git
```

Navigate to the frontend directory:

```bash
cd bundle-builder
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the frontend project root:

```env
VITE_API_BASE_URL=YOUR_API_BASE_URL
```

Replace the placeholder with the actual backend API URL.

### Run Locally

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Accessibility

The application considers accessibility through:
- Semantic HTML elements.
- Accessible button names.
- Keyboard-accessible native controls.
- Appropriate ARIA attributes for interactive states.
- Loading and error announcements.
- Descriptive alternative text for meaningful images.

## Responsive Design

The interface adapts to different screen sizes:

- **Mobile:** Single-column product layouts.
- **Tablet:** Adaptive product grids.
- **Desktop:** Expanded layouts and multi-column product displays.

## Future Improvements

- Automated unit and integration testing.
- Enhanced keyboard navigation and focus management.
- Improved checkout integration.
- Further performance optimization.
- Additional accessibility testing.

## Author

**Ola Adel ElSayed**

Frontend Developer | React & TypeScript

- GitHub: https://github.com/olaa30-j
