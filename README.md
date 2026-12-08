# MAISON. — Product Browsing Experiences

A React application demonstrating three different ways to browse a product collection using pagination and infinite scrolling.

**Week 9 · Day 4 — Pagination & Infinite Scroll Patterns**

## Overview

MAISON. explores three product browsing patterns using the DummyJSON Products API:

1. **Numbered Pagination** — Browse products page by page.
2. **Load More** — Load additional products using a button.
3. **Infinite Scroll** — Automatically load more products as the user scrolls.

All three experiences use a shared API service and begin browsing from the middle of the product collection before continuing to the end and wrapping around to the beginning.

## Features

### 1. Numbered Pagination
- Displays 12 products per page.
- Previous and Next navigation.
- Page numbers with ellipses.
- Shows the current product range and total count.
- Synchronizes the current page with the URL.
- Supports browser Back and Forward navigation.
- Keeps previous data visible while fetching another page.
- Prefetches the next page.

### 2. Load More
- Uses TanStack Query's `useInfiniteQuery`.
- Loads additional products with a button.
- Displays the number of loaded products.
- Includes a loading indicator and progress bar.
- Prevents loading beyond the available collection.

### 3. Infinite Scroll
- Uses Intersection Observer through `react-intersection-observer`.
- Automatically loads more products when the user approaches the bottom.
- Includes a keyboard-accessible Load More button.
- Announces newly loaded products using an accessible live region.

## Technologies Used

- React
- JavaScript
- Vite
- Tailwind CSS
- TanStack Query
- TanStack React Query Devtools
- React Intersection Observer
- Lucide React
- DummyJSON Products API

## API

Data source: [DummyJSON Products API](https://dummyjson.com/products)

The application uses a shared API service in `src/api/products.js` to retrieve products and manage the browsing order.

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd week9-pagination
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Run ESLint

```bash
npm run lint
```

### 6. Build for production

```bash
npm run build
```

## Project Structure

```text
week9-pagination/
├── public/
├── src/
│   ├── api/
│   │   └── products.js
│   ├── components/
│   │   ├── ErrorMessage.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── Pagination.jsx
│   │   └── ProductCard.jsx
│   ├── pages/
│   │   ├── NumberedPage.jsx
│   │   ├── LoadMorePage.jsx
│   │   └── InfiniteScrollPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── NOTES.md
├── package.json
└── README.md
```

## Learning Outcomes

Through this project, I practiced:

- Implementing numbered pagination.
- Managing server state with TanStack Query.
- Using `keepPreviousData` for smoother page transitions.
- Creating infinite queries with `useInfiniteQuery`.
- Implementing automatic loading with Intersection Observer.
- Synchronizing pagination state with URL parameters.
- Improving accessibility with ARIA attributes and live regions.
- Comparing different product browsing experiences.

## Author

**Ritha IRAGENA**

Week 9 — React Development Assignment