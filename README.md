# UK Data Science Student Hub

A modular web application scaffold for UK data science students. It presents project pathways, learning project catalogs, and reusable components with a clean architecture.

## What is included

- `src/config` — application constants and configuration
- `src/modules` — isolated feature modules and UI components
- `src/types` — shared domain types for strong contracts
- `src/styles` — global theme and layout styling
- `src/modules/services` — data access abstractions that can be replaced with APIs
- `src/modules/data` — seeded project catalog data

## Getting started

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Preview build: `npm run preview`

## Modular design goals

- loose coupling between UI, data services, and configuration
- easy swap of mock data with real API endpoints
- clear responsibility per module
- support future expansion for dashboard, filters, and analytics
