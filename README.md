# Accellero

**E-commerce automation for marketplace sellers — built with React and TypeScript.**

Accellero helps marketplace sellers manage multiple stores, configure inventory and price alerts, and customize AI-assisted responses to customer reviews. The project originated from operational challenges I encountered while running my own e-commerce business.

Telegram notifications and analytics were tested with real data from our store during development. This repository contains the frontend implementation; the backend was developed separately by another developer.

## Live Demo

**[Open the interactive demo](https://accellero-demo.netlify.app/)** · [Explore store management](https://accellero-demo.netlify.app/shops)

The demo requires no registration, credentials, or marketplace API token. It includes sample stores, products, alerts, and configurable review response settings.

Try the following workflow:

1. Open **My Shops** and select **Settings** for Nord Home.
2. Create a **Stock low** alert, set a minimum stock threshold, and select one or more products.
3. Explore **AI Responses** to configure the tone, response length, and brand details.
4. Open **AI Premium** to customize response rules by review rating.

> The demo uses local sample data and does not send requests to the live backend. Changes are reset when the page is refreshed.

<!-- Optional screenshots: once the images are added to the repository, uncomment the following lines.
## Screenshots

![Store management](docs/screenshots/shop-management.png)

![Alert configuration](docs/screenshots/alert-configuration.png)

![AI response settings](docs/screenshots/ai-response-settings.png)
-->

## Key Features

- **Multi-store management:** connect and manage marketplace stores from a single interface.
- **Inventory and price alerts:** configure stock-zero, low-stock, and price-drop conditions for selected products.
- **Product selection:** searchable product selection with support for multiple items per alert.
- **AI response configuration:** customize tone of voice, response length, brand information, and signatures.
- **Review-specific templates:** configure additional instructions and tone for positive, neutral, and negative reviews.
- **Authentication:** email/password and Google OAuth authentication integrated with the backend.
- **Internationalization:** English and Russian interfaces using i18next.
- **Interactive demo:** explore the main workflows without a live API connection.

## My Contribution

I designed and implemented the frontend, translating real business requirements into interactive features and user workflows. My responsibilities included:

- Frontend architecture, routing, and reusable UI components.
- REST API integration and authentication flows.
- Dynamic forms, validation, and store-specific configuration.
- UI implementation, styling, and localization.
- Preparing a standalone demo build for an accessible product presentation.

The backend implementation was handled by another developer.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript |
| Build tool | Vite |
| UI and styling | Ant Design, SCSS |
| Routing | React Router |
| Internationalization | i18next, react-i18next |
| Authentication | Google OAuth, JWT |
| API integration | REST, Fetch API |
| Code quality | ESLint, TypeScript |
| Demo deployment | Netlify |

## Architecture

The frontend is organized into application setup, page-level workflows, reusable components, and shared services.

```text
src/
├── api/          # API integration
├── app/          # Application setup and routing
├── assets/       # Static assets and animations
├── components/   # Reusable application components
├── pages/        # Page-level features and workflows
└── shared/
    ├── demo/     # Demo-specific configuration and data
    ├── i18n/     # Localization
    ├── lib/      # Shared utilities and HTTP client
    ├── styles/   # Shared styles
    ├── ui/       # Shared UI components
    └── auth.ts   # Authentication utilities
```

### Technical decisions

- **Centralized HTTP client:** a shared request utility handles JSON parsing, HTTP errors, authenticated headers, and unauthorized responses.
- **Authentication handling:** a 401 response clears the current token and redirects to login when the request used that token, avoiding invalidation of a newer session by an outdated response.
- **Dynamic forms:** alert-specific fields and product selection adapt to the chosen alert type, with validation before submission.
- **Demo isolation:** Vite build modes separate the live application from the presentation demo. Live API requests are explicitly blocked in demo mode.
- **Localization:** translation resources are separated from interface components to support English and Russian.

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/YuPashintseva/Accellero.git
cd Accellero
npm ci
```

Start the demo locally (recommended for evaluation):

```bash
npm run demo
```

Open the local URL printed by Vite. No backend access is required.

To run the live application with authentication and API integration:

```bash
npm run dev
```

The live mode requires a reachable backend and valid credentials to access authenticated features.

Run ESLint:

```bash
npm run lint
```

## Production and Demo Builds

| Mode | Build command | Output | Local preview |
| --- | --- | --- | --- |
| Live | `npm run build` | `dist/` | `npm run preview` |
| Demo | `npm run build:demo` | `dist/demo/` | `npm run preview -- --outDir dist/demo` |

Both build commands run the TypeScript build before bundling the application.

If keeping both builds locally, build the live application first and the demo second: the live build clears `dist/`, including any previous demo output. Publish each output directory as a separate site root.

For a static demo deployment on Netlify, upload `dist/demo/`. The demo build includes a `_redirects` file for client-side routing. On other static hosts, configure an SPA fallback to `index.html` so direct routes such as `/shops/1` work correctly.
