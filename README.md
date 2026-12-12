# Animal Houses

> **A product catalog admin panel for a pet-house shop: manage products and their custom attributes, then find anything with fuzzy search, attribute filters, sorting and live currency conversion — all client-side, no backend required.**

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js&logoColor=white)](https://nuxt.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![CI](https://github.com/michalgolda/animal-houses/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/michalgolda/animal-houses/actions/workflows/ci.yml)
[![CD](https://github.com/michalgolda/animal-houses/actions/workflows/cd.yml/badge.svg)](https://github.com/michalgolda/animal-houses/actions/workflows/cd.yml)
[![Deployed on Vercel](https://img.shields.io/badge/deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://animal-houses.vercel.app)

**[Live demo](https://animal-houses.vercel.app)** · [Architecture](#architecture) · [Engineering decisions](#engineering-decisions) · [Getting started](#getting-started)

<!-- Add a screenshot or GIF here, e.g. docs/assets/demo.gif, with a one-line caption. -->

---

## About

Small shops often keep their catalog in spreadsheets, where every product type needs different columns (size, material, intended animal…). Animal Houses is a Nuxt admin panel that treats those columns as **user-defined attributes**: an admin creates an attribute once ("Material: pine wood / plastic / metal"), and every product form, table column, filter and search index picks it up automatically.

The app ships with a seeded catalog of 20 products and 9 attributes so it is usable immediately — try it at **[animal-houses.vercel.app](https://animal-houses.vercel.app)** without cloning anything. The interface is available in Polish (default) and English.

---

## Features

- **Product management:** add, edit and delete products (name, description, price, quantity) in modal forms with inline validation.
- **Custom attributes:** define `select`-type attributes with their allowed values; product forms and validation rules are generated from them at runtime.
- **Fuzzy search:** typo-tolerant search over products and attributes (names, descriptions, IDs and attribute values), scoped to _all_, _products_ or _attributes_.
- **Attribute filters:** narrow the product list by any combination of attribute values; filters stack with search results.
- **Sortable tables:** click a column header to toggle ascending/descending sort, with date-aware sorting for the creation date.
- **Configurable columns:** show or hide table columns, including attribute columns, within sensible limits (2–6 visible).
- **Currency switch:** view prices in PLN, EUR or USD using live exchange rates.
- **Optional sign-in:** Supabase Auth with email/password, magic link and GitHub OAuth, plus registration and password reset; the catalog stays usable without an account.
- **Translations:** Polish and English locales with locale-prefixed routes (`/pl/...`, `/en/...`) and a language switcher in the top bar.
- **Responsive layout:** collapsible filter panel and stacked navigation on small screens.

---

## Tech Stack

| Layer              | Technology                                                                        |
| ------------------ | --------------------------------------------------------------------------------- |
| Framework          | Nuxt 4 (Vue 3, `<script setup>`), TypeScript 5.9                                  |
| Styling            | Tailwind CSS 4 (via `@tailwindcss/vite`)                                          |
| State              | Nuxt `useState` composables — no external store                                   |
| Forms & validation | vee-validate 4, yup                                                               |
| Search             | Fuse.js 7                                                                         |
| IDs                | short-uuid                                                                        |
| Tests              | Vitest 5, `@nuxt/test-utils`, Vue Test Utils, Testing Library, happy-dom          |
| Hosting            | Vercel (deployed from GitHub Actions, Nitro `vercel` preset)                      |
| Tooling            | pnpm, ESLint (`@nuxt/eslint`), Prettier, Husky, commitlint (Conventional Commits) |

---

## Architecture

The app is a single Nuxt project with no server. Pages (`/products`, `/attributes`, `/search`) compose presentational components, and all behavior lives in auto-imported composables. A generic storage composable holds entities in Nuxt shared state; feature composables layer search, filter, sort and column visibility on top, and `useDataHandler` merges them into the list a table renders.

```mermaid
flowchart LR
    UI["Pages & components<br/>(products, attributes, search)"]
    UI --> Modals["useModal<br/>add / edit / columns"]
    UI --> DH["useDataHandler"]
    DH --> Search["useSearch<br/>(Fuse.js)"]
    DH --> Filter["useFilter"]
    DH --> Sort["useSort"]
    Search --> PS["useProductStorage"]
    Search --> AS["useAttributeStorage"]
    DH --> PS
    PS --> Store["useStorage&lt;T&gt;<br/>(Nuxt useState)"]
    AS --> Store
    Seed[("defaultProducts.json<br/>defaultAttributes.json")] --> Store
    UI --> Cur["useCurrency"] --> API(["exchangerate-api.com"])
```

| Path                 | Responsibility                                                                 |
| -------------------- | ------------------------------------------------------------------------------ |
| `pages/`             | Route entry points; `/` redirects to `/products`                               |
| `components/`        | UI grouped by domain: `product/`, `attribute/`, `search/`, `table/`, `button/` |
| `composables/`       | State and logic: storage, search, filter, sort, modals, columns, currency      |
| `assets/*.json`      | Seed data loaded into the store on first use                                   |
| `tests/components/`  | Component tests mirroring the `components/` tree                               |
| `tests/composables/` | Unit tests for the data composables (data handler, search, filter, sort)       |

---

## Engineering Decisions

**One generic store instead of a store per entity**

- **Problem:** products and attributes need the same CRUD operations (create with generated ID and date, update, delete, look up by ID or name).
- **Considered:** Pinia with one store per entity vs. a single generic composable.
- **Chose:** `useStorage<T>(name, seed)` built on Nuxt `useState`; `useProductStorage` and `useAttributeStorage` are one-line wrappers. The cost: no devtools time-travel and no persistence plugins that Pinia would bring.
- **Result:** no extra state library, and a new entity type needs one line of code to get full CRUD.

**Attributes as data, not schema**

- **Problem:** product fields differ per attribute set and change at runtime when an admin adds an attribute.
- **Considered:** fixed product fields in the `Product` type vs. a dynamic `attributes: Record<attributeId, value>` map.
- **Chose:** the dynamic map, keyed by attribute ID so renaming an attribute does not break products. The yup validation schema, form fields, table columns and filter selects are all built from the current attribute list. The cost: weaker static typing for attribute values.
- **Result:** adding an attribute updates forms, validation, filters, search and table columns with no code change.

**Client-side fuzzy search with scoped routing**

- **Problem:** users need to find products by partial or misspelled names and attribute values.
- **Considered:** plain `includes()` matching vs. a fuzzy-matching library.
- **Chose:** Fuse.js indexes rebuilt from the current store on each query. The selected scope decides the destination: _all_ opens a combined `/search` page, _products_ or _attributes_ filter the matching table in place. The cost: indexing is O(n) per query, fine for a catalog this size but not for tens of thousands of items.
- **Result:** typo-tolerant search across names, descriptions, IDs and attribute values.

---

## Getting Started

### Prerequisites

- Node.js 20 or newer (developed on Node 24)
- pnpm (the version is pinned in `package.json` → `packageManager`; `corepack enable` installs it)

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/michalgolda/animal-houses.git
   cd animal-houses
   ```

2. Install dependencies (this also runs `nuxt prepare`):

   ```bash
   pnpm install
   ```

3. Start the dev server:

   ```bash
   pnpm dev
   ```

4. Open http://localhost:3000 — you are redirected to the product list.

No environment variables or backing services are needed.

### Production build

```bash
pnpm build      # server build
pnpm generate   # static site
pnpm preview    # preview the build locally
```

### Deployment

The app is deployed on **Vercel** at https://animal-houses.vercel.app.

- Every push to `develop` runs the **CI** workflow ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) with two jobs, `lint` and `tests`. Only when both pass does the **CD** workflow ([`.github/workflows/cd.yml`](.github/workflows/cd.yml)) build that exact commit with the Vercel CLI and deploy it to Production.
- Vercel's own Git deployments from `develop` are turned off in [`vercel.json`](vercel.json), so a commit that fails CI never reaches production. Other branches still get Vercel preview deployments.
- Nuxt's build engine (Nitro) detects Vercel and uses its `vercel` preset automatically.
- CD needs three repository secrets: `VERCEL_TOKEN` (created in Vercel → Account Settings → Tokens), and `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` (from `.vercel/project.json` after running `vercel link` locally).
- The app reads its environment variables from the Vercel project (CD pulls them with `vercel pull`), so set them in Vercel → Project Settings → Environment Variables (see [`.env.example`](.env.example)):

  | Variable                   | Environments                     | Purpose                                                                                                                                       |
  | -------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
  | `NUXT_PUBLIC_SUPABASE_URL` | Production, Preview, Development | Supabase project URL used for sign-in.                                                                                                        |
  | `NUXT_PUBLIC_SUPABASE_KEY` | Production, Preview, Development | Supabase publishable key.                                                                                                                     |
  | `NUXT_PUBLIC_SITE_URL`     | Production only                  | Origin used in auth redirect links (magic link, sign-up confirmation, password reset, GitHub OAuth), e.g. `https://animal-houses.vercel.app`. |

- Leave `NUXT_PUBLIC_SITE_URL` unset in Preview and Development: there the build falls back to Vercel's system variable `VERCEL_URL`, so each preview deployment redirects back to its own URL. Locally, leave it empty to use the browser's origin.
- Every origin that auth may redirect to must also be allowed in Supabase → Authentication → URL Configuration: set **Site URL** to the production domain and add `https://*.vercel.app/**` and `http://localhost:3000/**` to **Redirect URLs**.
- Because catalog data lives in the browser's memory, each visitor gets their own copy of the seed catalog and changes are not shared between visitors.

To deploy your own copy, import the repository in Vercel; the Nuxt framework preset and `pnpm` are detected from the project.

---

## Usage

1. **Products** (`/products`): browse the seeded catalog, filter by attributes on the left, click a column header to sort, use the toolbar to add a product or choose visible columns.
2. **Attributes** (`/attributes`): add an attribute such as _Color_ with values _Red, Green, Blue_. It immediately appears as a required field in the product form, a filter and an optional table column.
3. **Search**: type in the top bar and pick a scope. With _All_ you get a combined results page for products and attributes.
4. **Currency**: switch PLN / EUR / USD in the top bar; prices are converted with the current rate.

---

## Testing

```bash
pnpm test         # run the suite once
pnpm test:watch   # watch mode
pnpm lint         # ESLint + Prettier check
pnpm lint:fix     # auto-fix formatting and lint issues
```

Tests run in the Nuxt Vitest environment and cover the UI components (buttons, fields, modals, forms, tables, search, filters) with snapshot and behavior tests, plus unit tests for the composables that drive the tables (`useDataHandler`, `useSearch`, `useFilter`, `useSort`).

Git hooks enforce quality locally: Husky runs the test suite on `pre-push` and commitlint enforces Conventional Commits on `commit-msg`. In GitHub Actions, the CI workflow runs `lint` and `tests` on every push and pull request to `develop`, and gates production deployment.

---

## Limitations and Roadmap

- **No persistence:** data lives in memory; a page reload restores the seed data.
- **Currency fallback is silent:** if the exchange-rate API is unreachable, prices are shown with a rate of 1 and no warning.

**Roadmap**

- **Persistence:** move the catalog from in-memory state to a database-backed API (Supabase Postgres).
- **Authentication:** ~~sign-in with Supabase Auth — email/password and magic link, plus GitHub via OAuth~~ (done; signing in is optional and the catalog stays usable without an account). Still to do: Google as a second OAuth provider, and role-based access so only admins can edit the catalog.
- **Server-side search:** replace client-side Fuse.js with Postgres full-text search, then a hybrid mode that blends keyword ranking with semantic similarity (kNN search over product embeddings, e.g. pgvector).
- **Checkout:** a customer-facing storefront with cart and a Stripe Checkout flow, using webhooks to confirm payments and decrement stock.
- **Quality:** ~~a GitHub Actions workflow running lint and tests with a status badge~~ (done: CI/CD workflows), ~~dependency vulnerability scanning~~ (done: OSV-Scanner workflow) and ~~unit tests for the composables (`useDataHandler`, `useSearch`, `useFilter`, `useSort`)~~ (done: `tests/composables/`).
- ~~**Translations:** extract hard-coded Polish labels into locale files with `@nuxtjs/i18n`, add English, and a language switcher in the top bar.~~ Done: Polish and English locales with locale-prefixed routes (`/pl/...`, `/en/...`) and a language switcher in the top bar.

---

## Author

Michał Gołda — [GitHub](https://github.com/michalgolda)
