# Jomwami Contractors - Mobile/Web Application Specification

## 1. Project Overview

**Project Name:** Jomwami Contractors
**Type:** Cross-platform PWA (Progressive Web App)
**Core Functionality:** E-commerce platform for ordering construction materials and construction services with admin order tracking
**Target Users:** Homeowners, contractors, businesses needing construction materials and services in Kenya/East Africa

## 2. Platform Requirements

- **Web:** Full responsive PWA installable on laptops
- **Android:** Installable via PWA or future Play Store submission
- **iOS:** Installable via PWA from Safari
- **Database:** Server-side PostgreSQL/Supabase for order tracking

## 3. Company Information

- **Company Name:** Jomwami Contractors
- **Email:** jomwami@yahoo.com
- **Phone:** 0707063929
- **Since:** 2019
- **TikTok:** @jomwami contractors (https://tiktok.com/@jomwamicontractors)
- **WhatsApp:** 0707063929

## 4. UI/UX Specification

### Color Palette (Blue & Cute Colors)
- **Primary:** #2563EB (Royal Blue)
- **Primary Light:** #3B82F6 (Sky Blue)
- **Primary Dark:** #1D4ED8 (Deep Blue)
- **Secondary:** #06B6D4 (Cyan)
- **Accent:** #10B981 (Emerald Green)
- **Success:** #22C55E (Green)
- **Warning:** #F59E0B (Amber)
- **Error:** #EF4444 (Red)
- **Background:** #F0F9FF (Light Blue Tint)
- **Surface:** #FFFFFF (White)
- **Text Primary:** #1E293B (Slate 800)
- **Text Secondary:** #64748B (Slate 500)

### Typography
- **Headings:** "Nunito" (rounded, cute, friendly)
- **Body:** "Quicksand" (modern, readable)
- **Font Sizes:** 
  - H1: 2.5rem/40px
  - H2: 2rem/32px
  - H3: 1.5rem/24px
  - Body: 1rem/16px
  - Small: 0.875rem/14px

### Layout Structure
- **Mobile:** Bottom navigation bar, single column
- **Tablet:** 2-column grid, side navigation
- **Desktop:** Full sidebar navigation, 3-4 column grids
- **PWA:** Installable with splash screen

### Animations
- Page transitions: fade + slide (300ms)
- Card hover: scale(1.02) + shadow
- Button press: scale(0.95)
- Loading: skeleton shimmer
- Success: confetti burst
- Staggered list animations on load

## 5. Page Structure

### 5.1 Landing/Home Page
- Hero section with animated slogan
- Quick action buttons (Order Materials, Get Quote, Contact)
- Featured categories carousel
- Services preview
- WhatsApp floating button
- Company info banner

### 5.2 Materials Catalog (E-commerce)
**Categories:**
1. **Cement & Concrete**
   - Portland Cement (50kg bag)
   - Ready Mix Concrete
   - Concrete Blocks (4", 6", 8")
   - Sand (Murram, Pit sand, River sand)
   - Ballast
   - Gravel

2. **Steel & Reinforcement**
   - Reinforcement Bars (8mm, 10mm, 12mm, 16mm)
   - Binding Wire
   - Steel Mesh
   - Hollow Sections
   - Steel Plates

3. **Bricks & Blocks**
   - Clay Bricks
   - Concrete Blocks
   - Stone Blocks
   - Pavers

4. **Roofing Materials**
   - Corrugated Iron Sheets (22, 24, 26 gauge)
   - Box Profiled Sheets
   - Polycarbonate Sheets
   - Roof Tiles (Clay, Concrete, Metal)
   - Ridge Caps
   - Gutters & Downpipes
   - Roof Nails & Fasteners

5. **Timber & Wood**
   - Pine Wood (various sizes)
   - Hardwood
   - Plywood
   - MDF
   - Formwork Timber

6. **Paint & Finishes**
   - Interior Paint
   - Exterior Paint
   - Primer
   - Varnish
   - Thinners

7. **Electrical**
   - Wires & Cables
   - Switches & Sockets
   - Light Fixtures
   - Conduits

8. **Plumbing**
   - PVC Pipes & Fittings
   - Gutter Pipes
   - Water Tanks
   - Bathroom Fixtures
   - Kitchen Fixtures

9. **Hardware & Tools**
   - Nails, Screws, Bolts
   - Hammers, Screwdrivers
   - Drills, Cutters
   - Safety Gear

10. **Insulation & Waterproofing**
    - Insulation Boards
    - Waterproofing Membranes
    - Damp Proof Course

### 5.3 Services Page
**Service Categories:**
1. **Residential Construction**
   - House Building
   - Renovation
   - Extensions

2. **Commercial Construction**
   - Office Buildings
   - Shops
   - Warehouses

3. **Big Projects**
   - Hotels & Lodges
   - Apartments
   - Hospitals
   - Schools

4. **Infrastructure**
   - Road Construction
   - Bridges
   - Drainage Systems

5. **Special Features**
   - Swimming Pools
   - Landscape Design
   - Fencing

6. **Roofing Services**
   - Roof Installation
   - Roof Repair
   - Guttering

### 5.4 Order System
- Product search & filter
- Add to cart
- Quantity selector
- Order summary
- Delivery options
- Payment method selection
- Order confirmation with tracking ID
- Progress updates via email/SMS

### 5.5 Quote Request Form
- Project type selection
- Description field
- Location
- Budget range
- Timeline
- File upload (blueprints)
- Contact details

### 5.6 Chat Bot (Online Communication)
- 24/7 AI chatbot
- FAQ responses
- Order tracking
- Quote calculation
- WhatsApp handoff option

### 5.7 Admin Dashboard (Owner)
- Order list with status
- Order details view
- Status update (Pending → Processing → Shipped → Delivered)
- Customer details
- Revenue tracking
- Export reports

## 6. Features

### 6.1 Order Tracking
- Unique order ID
- Status updates: Pending, Confirmed, Processing, Shipped, Delivered
- Email notifications
- SMS notifications (phone)
- WhatsApp updates

### 6.2 WhatsApp Integration
- Floating WhatsApp button
- Pre-filled message templates
- Quick order inquiry
- Support chat

### 6.3 Chat Bot Features
- Product recommendations
- Price inquiries
- Delivery time estimates
- FAQ answers
- Human agent transfer

### 6.4 PWA Features
- Installable on mobile
- Offline capability (basic)
- Push notifications (future)
- Splash screen

## 7. Database Schema (Supabase)

### Tables:
1. **users** - User accounts
2. **orders** - Order records
3. **order_items** - Individual items in orders
4. **products** - Product catalog
5. **categories** - Product categories
6. **services** - Service offerings
7. **quotes** - Quote requests

## 8. Components

- BottomNav (mobile)
- Sidebar (desktop)
- ProductCard
- CategoryCard
- ServiceCard
- CartDrawer
- OrderCard
- ChatWidget
- WhatsAppButton
- AnimatedLogo
- LoadingSkeleton
- ProgressStepper

## 9. Animations

- Hero: fadeInUp with stagger
- Cards: hover scale + shadow
- Buttons: press scale effect
- Page transitions: slide + fade
- List items: staggered reveal
- Loading: shimmer effect
- Success: confetti animation

## 10. Logo Design

- Construction-themed
- House + Tools motif
- Blue color scheme
- Rounded, friendly appearance
- "Jomwami" text integrated
