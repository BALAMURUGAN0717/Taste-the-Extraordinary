# Ember & Saffron – Artisanal Gastronomy & Express Culinary House

A completely transformed, modern architectural restaurant e-commerce and online ordering platform built with **React 18**, **Bootstrap 5**, **React Router v6**, **React Icons**, **Recharts**, and **LocalStorage** persistence.

## Brand Identity & Design System
- **Name**: Ember & Saffron (*Artisanal Culinary House*)
- **Palette**: Warm Alabaster (`#FAF7F2`), Espresso Obsidian (`#171412`), Terracotta Saffron (`#C84B31`), Burnished Brass (`#B88642`), Cardamom Sage (`#1F5E4B`)
- **Typography**: Cormorant Garamond (editorial display serif), DM Sans (UI sans), JetBrains Mono (tabular numerals & promo codes)
- **Zero 3D / WebGL**: Strictly clean 2D editorial UI with smooth CSS micro-transitions.

## Core Modules & Capabilities
- **Storefront & Discovery**: Editorial split hero, 13 cuisine categories with live dynamic counts, live tabbed menu preview, `Ctrl+K` instant search modal, slide-over mini dining bag drawer, and full menu filtering (search, diet, cuisine, spice level, price ceiling, rating, sorting).
- **Dish Customization**: Portion size (*Regular* / *Sharing Handi*) and Spice Calibration (*Mild* / *Medium* / *Fiery*) on Quick View and Dish Details, plus 5-star reviews with real-time average recalculation.
- **Cart, Vouchers & Checkout**: Live promo voucher engine (`WELCOME10`, `FEAST20`, `FIRST50`, `EMBER100`) with automatic minimum-spend revalidation, free delivery progress bar, saved address picker, demo UPI/Card/COD checkout, and printable receipts.
- **Live Order Tracking**: 6-stage tracking timeline synchronized directly with Admin Studio.
- **Patron Account & Protected Routes**: Multi-user LocalStorage auth, registration, profile editor, saved address book, order history with 1-click reorder, and table reservations (`/contact`).
- **Admin Studio (`/admin`)**: Executive KPI overview, Dish & Cuisine CRUD, Live Dispatch Board, Table Reservations manager, Patron Directory, Promo Vouchers CRUD, Review Moderation, and dynamically computed Recharts analytics.

## Run Locally
```bash
npm install
npm run dev
```
Build for production:
```bash
npm run build
```
