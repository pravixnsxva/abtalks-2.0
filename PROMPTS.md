# PROMPTS.md — AI-Assisted Development Trail

This document logs the chronological AI prompt sequence used during the vibe-coding hackathon development of **#ABtalks 2.0**.

---

### Step 1: Project Architecture & Master Blueprint
**Prompt Summary**: 
> "Build a complete, production-quality, modern redesign of the #ABtalks website for the hackathon problem statement. Set up Vite + React + Vanilla CSS design system with dark cinematic theme, glassmorphism, and clear modular component hierarchy."

**Implementation Outcome**:
- Created `variables.css` design system tokens (`--accent-red: #E50914`).
- Configured Vite React project structure with `src/components`, `src/data`, `src/context`, `src/pages`, and `src/styles`.

---

### Step 2: Centralized Mock Data Engine
**Prompt Summary**: 
> "Construct realistic, high-fidelity mock datasets for ABtalks episodes, guest profiles, the 4 series formats, community stories, merchandise products, digital card questions in English & Arabic, and timeline milestones."

**Implementation Outcome**:
- Created `episodes.js`, `guests.js`, `series.js`, `stories.js`, `products.js`, `digitalCards.js`, `timeline.js`.

---

### Step 3: Responsive Navigation & Glassmorphic Footers
**Prompt Summary**: 
> "Create sticky navbar with scroll blur detection, search button, watch later count, cart count, mobile menu drawer, and editorial footer with 'YOUR STORY MATTERS' statement."

**Implementation Outcome**:
- Built `Navbar.jsx`, `Footer.jsx`, `MobileMenu.jsx`.

---

### Step 4: Episode Discovery & Detail Page with Video Player
**Prompt Summary**: 
> "Build Episode Matrix with live search, series/category dropdowns, watch later bookmarking, and Episode Detail page with YouTube video embed, 'WHAT YOU'LL DISCOVER' theme breakdown, and guest preview."

**Implementation Outcome**:
- Created `Episodes.jsx`, `EpisodeDetail.jsx`, `VideoPlayerModal.jsx`, `EpisodeCard.jsx`.

---

### Step 5: "Ask AB" AI Companion Widget
**Prompt Summary**: 
> "Add a lightweight floating AI button 'ASK AB'. When opened, provide interactive chat interface that analyzes topic intent (failure, mindset, relationships) and returns clickable episode recommendations."

**Implementation Outcome**:
- Created `AIChat.jsx` with intent-matching recommendation logic.

---

### Step 6: Interactive Card Game & 3D Action Cube
**Prompt Summary**: 
> "Build dedicated Card Game landing page, 3D animated Action Cube roll simulator, and Digital Question Card drawer with English and Arabic language switcher."

**Implementation Outcome**:
- Built `CardGame.jsx`, `CardGameDigital.jsx`, `CardGameRules.jsx`, `ActionCube.jsx`, `DigitalCardDeck.jsx`.

---

### Step 7: Untold Stories Pitch Submission & Community Reader
**Prompt Summary**: 
> "Create 'Your Story Matters' 4-step workflow, 2-minute video pitch submission form with file upload preview, and Community Story reader modal."

**Implementation Outcome**:
- Created `UntoldStories.jsx`, `Community.jsx`, `StoryCard.jsx`.

---

### Step 8: E-Commerce Storefront & Shopping Cart Drawer
**Prompt Summary**: 
> "Build merchandise storefront, product quick view modal, product detail page, and sliding right Cart drawer with item increment/decrement, total price, and mock checkout."

**Implementation Outcome**:
- Created `Shop.jsx`, `ProductDetail.jsx`, `CartDrawer.jsx`, `QuickViewModal.jsx`, `CartContext.jsx`.

---

### Step 9: Responsive Layout Audit & Final Verification
**Prompt Summary**: 
> "Ensure 100% responsive design across desktop (1920px), laptop (1440px), tablet (1024px/768px), and mobile (375px), zero console errors, and full route coverage."

**Implementation Outcome**:
- Created `responsive.css` media queries and verified all 18+ routes.
