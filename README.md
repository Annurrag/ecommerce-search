# Ecommerce Search

A modern, responsive e-commerce storefront built with Next.js and Tailwind CSS, designed to deliver a polished shopping experience with search, product discovery, cart management, and theme switching.

## Overview

This project showcases a clean and interactive online shopping experience inspired by a reference design. It includes:

- A responsive landing page with featured and new-arrival products
- A dedicated search experience with filtering and sorting
- Product detail pages with color selection and add-to-cart actions
- A lightweight cart flow with quantity updates and summary
- Light and dark theme support

## Features

- Responsive layout for desktop and mobile screens
- Sticky header with navigation, search access, cart count, and theme toggle
- Product cards with clear call-to-action buttons
- Search experience with autofocus and smooth section navigation
- Accessible UI components and polished visual styling

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Lucide Icons
- Radix UI Slot


## Project Structure

The application follows a simple, scalable Next.js App Router structure:

- app/ contains the route-level pages for the home, product detail, search, and cart experiences.
- components/ holds reusable UI and shared behavior such as the header, product card, cart context, and theme toggle.
- components/ui/ contains small primitive building blocks like buttons, badges, cards, and inputs.
- data/ stores the product catalog used across the storefront.
- lib/ contains utility helpers and shared logic.
- types/ defines the core TypeScript models used throughout the app.

## Reusable Components

Several components were designed to be reused across multiple views:

- ProductCard is used to display product information consistently on the homepage, search results, and product-related sections.
- Header and Footer provide a shared navigation shell for the storefront.
- The UI primitives under components/ui make it easier to keep styling and interaction patterns consistent across the app.
- CartProvider centralizes cart state and behavior so the cart can be reused anywhere in the application without duplicating logic.

## Engineering Decisions

The most important technical choices in this project were:

- Using Next.js with the App Router to keep routing and page organization straightforward.
- Leveraging TypeScript for safer component props and shared data structures.
- Keeping product data in a centralized module so the catalog can be updated without changing multiple components.
- Using React context for cart state instead of introducing a heavier state-management library for a relatively small storefront.

## Trade-offs

Some features were intentionally kept simple to stay focused on the core experience:

- The cart flow is lightweight and does not include checkout or payment integration.
- Search is implemented as a polished client-side experience rather than a full backend-powered search engine.
- Product data is static for now, which keeps the demo self-contained and easy to run locally.

## Future Improvements

If another week were available, the next improvements would likely include:

- Adding more advanced search and filtering behavior.
- Expanding the cart experience with checkout, saved items, and order summaries.
- Improving test coverage and adding automated UI tests.
- Refining the visual design further with richer animations and stronger accessibility support.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 18 or higher
- npm

### Installation

```bash
git clone <repository-url>
cd ecommerce-search
npm install
```

### Run the Development Server

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Start the production server

```

## Deployment

The project is ready to be deployed on platforms such as Vercel or any Node.js-compatible hosting service.

## Presentation Notes

This project is well suited for a product demo because it demonstrates:

- Modern UI/UX implementation
- Component-based architecture
- Responsive design
- End-to-end shopping flow

## License

This project is for Assignement and demonstration purpose.
