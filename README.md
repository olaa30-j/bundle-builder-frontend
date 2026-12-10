# Bundle Builder

A responsive, interactive product bundle builder that allows users to create a customized security system by selecting cameras, subscription plans, sensors, and extra protection products.

The application provides a multi-step configuration experience with product selection, variant management, quantity updates, and real-time bundle pricing review.

## Overview

Bundle Builder is a product configuration application designed to simplify the process of creating a customized security system.

The project includes a React frontend and a backend codebase responsible for supporting application data and API communication.

Users can:
- Browse available camera products and select variants.
- Choose a subscription plan.
- Add sensors and manage their quantities.
- Select additional protection products.
- Review selected products and pricing.
- Save their system configuration for later.

## Features

### Multi-step Configuration

- Four-step product selection workflow.
- Expandable and collapsible accordion sections.
- Step navigation using Next buttons.
- Step 1 (Cameras) is expanded by default.
- Selected-product count for each step.
- Responsive layouts across desktop, tablet, and mobile.

### Product Selection

- Dynamic product cards.
- Product variant selection, including color options.
- Independent quantities for each product variant.
- Product availability and quantity limits.
- Add, increase, and decrease product quantities.
- Visual feedback for selected and unselected products.
- Products without variants use a single quantity control.

### Variant Selection & Quantity Management

Products with variant options maintain independent quantities for each variant.

- Each variant has its own quantity.
- Selecting a different variant updates the product card's quantity stepper to reflect that variant's quantity.
- Previously selected variants retain their quantities.
- Each selected variant appears as a separate line item in the review panel.
- Products without variants use a single quantity value.

### Bundle Review

- Live summary of selected products.
- Products grouped under Cameras, Sensors, Accessories, and Plan.
- Quantity controls synchronized between product cards and the review panel.
- Real-time quantity and pricing calculations.
- Original and discounted price display.
- Shipping and additional costs where applicable.
- Total price updates automatically when the bundle changes.
- Savings summary.

### Initial Configuration

The application initializes with predefined selections to reproduce the initial Figma design, including the preselected sensors, accessories, and subscription plan.

### Data-Driven Rendering

Product information is maintained separately from the UI in structured JSON data.

Product cards and bundle steps are rendered dynamically from this data rather than relying on hardcoded product-specific markup.

### Persistence

The application uses browser localStorage to save and restore the bundle configuration.

- Users can save their current system using the "Save my system for later" action.
- If the user modifies their configuration after saving, the saved configuration is automatically updated to reflect the latest changes.
- The saved configuration is restored when the user returns or reloads the page.
- Clicking Checkout clears the saved configuration from localStorage.

### Checkout

The Checkout button is implemented as a prototype placeholder because the take-home task does not require a complete payment or checkout flow.

When the user clicks Checkout, the saved bundle configuration is cleared from localStorage.

### User Experience

- Responsive user interface.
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

The project also includes a backend codebase that supports application data and API communication.

Backend technologies and implementation details are documented separately according to the backend codebase.

## Architecture & Technical Decisions

The application follows a feature-based architecture that separates UI components, business logic, global state, and server data management.

This structure helps keep related functionality together and makes the codebase easier to maintain and extend.

### Project Structure

```text
bundle-builder-frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── assets/
│   ├── features/
│   │   └── bundle-builder/
│   │       ├── components/
│   │       │   ├── cards/
│   │       │   │   ├── camera/
│   │       │   │   ├── plan/
│   │       │   │   ├── sensor/
│   │       │   │   ├── extra-protection/
│   │       │   │   └── shared/
│   │       │   ├── bundle-steps/
│   │       │   └── review/
│   │       ├── hooks/
│   │       ├── store/
│   │       ├── types/
│   │       ├── utils/
│   │       └── config/
│   └── pages/
│       └── bundle-builder/
├── styles/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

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

The application uses reusable components to maintain UI consistency and reduce duplicated presentation code.

Shared product card presentation is organized separately from product-specific business logic. This allows different product types to share common UI elements while keeping their selection behavior and state operations independent.

## Getting Started

### Prerequisites

- Node.js (LTS recommended).
- npm.

### Installation

Clone the repository:

```bash
git clone https://github.com/olaa30-j/bundle-builder-frontend.git
```

Navigate to the project directory:

```bash
cd bundle-builder-frontend
```

Install dependencies:

```bash
npm install
```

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

- **Mobile:** Single-column product layouts and optimized controls.
- **Tablet:** Adaptive product grids and responsive spacing.
- **Desktop:** Expanded layouts and multi-column product displays.

## Future Improvements

- Automated unit and integration testing.
- Enhanced keyboard navigation and focus management.
- Complete checkout integration.
- Further performance optimization.
- Additional accessibility testing.

## Author

**Ola Adel ElSayed**

Frontend Developer | React & TypeScript

- GitHub: [olaa30-j](https://github.com/olaa30-j)