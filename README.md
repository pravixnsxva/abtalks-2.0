# #ABtalks 2.0 — Beyond The Person You Know

> **A Premium Digital Experience Redesign for the #ABtalks Hackathon**

[![ABtalks Redesign](https://img.shields.io/badge/ABtalks-2.0%20Redesign-E50914?style=for-the-badge)](https://abtalks.ae)
[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-purple?style=for-the-badge&logo=vite)](https://vitejs.dev)

---

## 🌟 Executive Summary

**#ABtalks 2.0** transforms the existing #ABtalks media presence into a luxury, Netflix-meets-Kinfolk digital content ecosystem. Built around deep, honest, and unfiltered conversations hosted by **Anas Bukhash**, the platform unlocks new dimensions of content discovery, community engagement, and digital product experiences.

### Key Innovations in ABtalks 2.0:
1. **Cinematic Dark Editorial Design**: Obsidian glassmorphism layout, signature crimson (`#E50914`) accents, and responsive typography.
2. **Comprehensive Routing System (18+ Active Routes)**: Full implementation of Home, About, 4 Series Formats, Episode Archive & Detail, Guest Roster & Profiles, Untold Stories Workflow, Community Reader, Card Game Deck, Shop Storefront, Product Detail, and Contact.
3. **"Ask AB" AI Companion**: Client-side recommendation assistant recommending conversations based on emotional topics like failure, mindset, relationships, and success.
4. **Interactive Digital Card Game & 3D Action Cube**: Digital question draw deck featuring seamless **English / Arabic** language switching and an interactive 3D Action Cube roll simulator.
5. **"Your Story Matters" Untold Stories Pitch Workflow**: 4-step submission workflow with interactive 2-minute video pitch upload simulation.
6. **State-Managed E-Commerce & Saved Episodes**: Persistent Shopping Cart drawer and Watch Later list backed by browser `localStorage`.

---

## 📂 Project Architecture

```
src/
├── components/
│   ├── common/             # Button, SectionHeading, Badge
│   ├── features/           # EpisodeCard, GuestCard, SeriesCard, StoryCard, ProductCard, AIChat, Timeline, ActionCube, DigitalCardDeck, ThemeChips, Newsletter
│   ├── layout/             # Navbar, Footer, MobileMenu
│   ├── modals/             # SearchModal, CartDrawer, WatchLaterDrawer, QuickViewModal, VideoPlayerModal
├── context/
│   ├── CartContext.jsx      # Shopping cart global state & localStorage sync
│   ├── SavedContext.jsx     # Saved episodes global state & localStorage sync
├── data/
│   ├── episodes.js          # Detailed episode records with YouTube IDs & key topics
│   ├── guests.js            # Comprehensive guest profiles & biographies
│   ├── series.js            # The 4 main ABtalks series formats
│   ├── stories.js           # Community Untold Stories database
│   ├── products.js          # Official Card Game & apparel merchandise
│   ├── digitalCards.js      # English & Arabic reflection question bank
│   ├── timeline.js          # Historical milestones (2018–2026)
├── pages/
│   ├── Home.jsx, About.jsx, Series.jsx, SeriesDetail.jsx, Episodes.jsx, EpisodeDetail.jsx
│   ├── Guests.jsx, GuestDetail.jsx, UntoldStories.jsx, Community.jsx
│   ├── CardGame.jsx, CardGameDigital.jsx, CardGameRules.jsx
│   ├── Shop.jsx, ProductDetail.jsx, Contact.jsx
├── styles/
│   ├── variables.css, main.css, components.css, responsive.css
```

---

## 🚀 Quick Start Guide

```bash
# 1. Clone the repository
git clone https://github.com/your-username/abtalks-redesign.git

# 2. Navigate into project folder
cd "e:/Project Hackathon"

# 3. Install dependencies
npm install

# 4. Start local dev server
npm run dev

# 5. Build production bundle
npm run build
```

---

## 📸 Core Features & Highlights

- **Global Search Overlay**: Accessible anywhere via search button or `/` key shortcut.
- **Dynamic Filter Chips ("What Should You Watch?")**: Filter episodes instantaneously by mindset, failure, success, relationships, and business.
- **"Let's Rewind" Timeline**: Interactive historical journey from the launch in 2018 to the present day.

---

## 📄 License & Attribution
Designed & developed for the **Redesign ABTalks** Hackathon Problem Statement. All brand trademarks belong to Bukhash Brothers & #ABtalks.
