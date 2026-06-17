# Asset Management System

A Node.js web application to help companies track assets (laptops, phones, tools, etc.) assigned to employees.

## Features

- **Employee Master** — Add/Edit/View employees with active/inactive filtering and search
- **Asset Master** — Add/Edit/View assets with filters by category, status, branch, and search by make/model/UID/serial
- **Asset Category Master** — Manage hardware categories (Laptop, Mobile Phone, Drill Machine, etc.)
- **Stock View** — Bird's eye view of in-stock assets grouped by branch with totals and grand total value
- **Issue Asset** — Issue an in-stock asset to an employee
- **Return Asset** — Return an issued asset, with reason capture (upgrade, repair, resignation, etc.)
- **Scrap Asset** — Mark an asset as obsolete; scrapped assets are hidden from regular views
- **Asset History** — Full timeline of an asset from purchase to scrap

## Tech Stack

- **Node.js** + **Express** (server)
- **PostgreSQL** (database)
- **Sequelize ORM** (models & migrations)
- **Pug** (HTML templating, formerly Jade)
- **Bootstrap 5** (UI framework)
- **DataTables.net** (interactive data tables)
- **Font Awesome** (icons)

## Project Structure

```
asset-management/
├── app.js                    # Express app entry point
├── package.json
├── .env.example              # Environment variables template
├── .sequelizerc              # Sequelize CLI config
├── config/
│   └── config.js             # DB configuration
├── models/
│   ├── index.js
│   ├── branch.js
│   ├── assetcategory.js
│   ├── employee.js
│   ├── asset.js
│   └── assettransaction.js
├── migrations/               # Database schema migrations
├── seeders/                  # Demo seed data
├── routes/
│   ├── index.js              # Dashboard
│   ├── employees.js
│   ├── categories.js
│   ├── assets.js
│   ├── stock.js
│   ├── transactions.js       # Issue / Return / Scrap
│   └── history.js
├── views/
│   ├── layout.pug            # Base layout
│   ├── index.pug             # Dashboard
│   ├── employees/
│   ├── assets/
│   ├── categories/
│   ├── stock/
│   ├── transactions/
│   └── history/
└── public/
    ├── css/style.css
    └── js/main.js
```

## Setup Instructions

### 1. Prerequisites

- Node.js v16+ installed
- PostgreSQL v13+ installed and running

### 2. Clone / Extract the Project

```bash
cd asset-management
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:

```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=asset_management
DB_USER=postgres
DB_PASSWORD=your_password_here
SESSION_SECRET=your_super_secret_key_here
NODE_ENV=development
```

### 5. Create PostgreSQL Database

```bash
psql -U postgres -c "CREATE DATABASE asset_management;"
```

Or using pgAdmin / your preferred tool.

### 6. Run Migrations

```bash
npm run db:migrate
```

### 7. Load Demo Data (Optional)

```bash
npm run db:seed
```

This loads:
- 4 branches (Head Office, Delhi, Bangalore, Chennai)
- 10 asset categories (Laptop, Desktop, Mobile Phone, Router, Printer, etc.)
- 5 demo employees
- 8 demo assets
- Sample transaction history

### 8. Start the Application

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Open http://localhost:3000 in your browser.

## Database Reset

To completely reset and re-seed:

```bash
npm run db:reset
```

## Database Schema

| Table | Description |
|-------|-------------|
| `branches` | Company branches/locations |
| `asset_categories` | Hardware types (Laptop, Phone, etc.) |
| `employees` | Employee master data |
| `assets` | Asset master with status tracking |
| `asset_transactions` | Full audit log of all asset movements |

### Asset Status Flow

```
purchased → in_stock → issued → returned → in_stock
                              ↘ repair   → in_stock
                    in_stock → scrapped
```

## Key URLs

| URL | Description |
|-----|-------------|
| `/` | Dashboard |
| `/employees` | Employee list |
| `/employees/new` | Add employee |
| `/categories` | Category management |
| `/assets` | Asset list with filters |
| `/assets/new` | Add new asset |
| `/stock` | Stock view by branch |
| `/transactions/issue` | Issue asset |
| `/transactions/return` | Return asset |
| `/transactions/scrap` | Scrap asset |
| `/history` | Asset history timeline |
