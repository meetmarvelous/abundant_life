# RCCG Abundant Life Area - Official Website

A modern, minimalist, responsive website designed and developed for **The Redeemed Christian Church of God (RCCG), Abundant Life Area Headquarters**, Sabo, Oyo, Oyo State, Nigeria.

---

## 📍 Church Location
**Apata Landlord, Along Oke Mogi, Sabo, Oyo, Oyo State, Nigeria**

---

## 🌟 Key Highlights & Features

1. **Home Page (`index.html`)**:
   - Modern subtle hero section with gradient mesh, scripture motto (*John 10:10*), and immediate call-to-actions.
   - **Interactive Dual Countdown**: Switch live between Next Parish Service (Workers' Prayer 7AM, Sunday School 8AM, Worship 9–11AM, House Fellowship 5–6PM, Digging Deep Tue 5–6PM, Faith Clinic Thu 5–6PM, Saturday Outreach 4–5:30PM & Choir/Workers' Rehearsal 5:30–7PM, plus Monthly services) and **2026 Holy Ghost Congress ("The Lord of Hosts", Dec 7–12)**.
   - Complete Weekly & Monthly parish schedule sections plus 2026 Congress Spotlight.
   - Photo preview grid and WhatsApp community join banner.

2. **About Page (`about.html`)**:
   - Church vision, history, and local foundation in Sabo, Oyo.
   - The 4 core RCCG Global Vision and Mission Statements.
   - Departmental and fellowship ministries (Choir, YAYA, Good Women, Men of Faith, Junior Church, Media/Sound).
   - Pastoral welcome message.

3. **Gallery Page (`gallery.html`)**:
   - **Minimalist Touch Slider**: Responsive carousel supporting desktop drag / mobile swipe, autoplay with pause-on-hover, dot indicators, and slide counters.
   - **Adaptive Aspect Ratio Grid**: Accommodates both landscape and portrait photography with clean aspect ratios and tag overlays.
   - **Interactive Category Filters**: All, Worship & Praise, Sunday Celebrations, Fellowship & Community, Prayer & Clinic.
   - **Fullscreen Lightbox**: Keyboard navigation (Arrow keys, Esc), zoom-in modal with titles and captions.
   - Utilizes all 8 church photographs from `website/images/`.

4. **Events & Programme Schedule Page (`events.html`)**:
   - **2026 Holy Ghost Congress Spotlight**: Theme (*The Lord of Hosts*), Dec 7–12, 2026 (closing into Dec 13), Redemption City venue, Ministering (Pastor E.A. Adeboye & anointed ministers), daily 6:00 PM plenary & Dec 11 all-night vigil, RTM / Dove TV / YouTube / Facebook streaming channels, and live Congress countdown.
   - **Filterable Schedule**: All 8 Weekly Programmes, all 4 Monthly Programmes, all 6 Annual & Seasonal Programmes, and Past Gatherings.

5. **Contact & Location Page (`contact.html`)**:
   - Direct Church WhatsApp group invitation cards.
   - Social media handles (Facebook, YouTube Livestream, Instagram, Twitter/X).
   - Interactive Contact Form with simulated feedback toast notification.
   - Dedicated **Prayer Request Altar form** for Thursday Faith Clinic intercession.
   - Embedded interactive Google Map and turn-by-turn route directions from Sabo roundabout.
   - First-time visitor FAQ section.

---

## 📁 Directory Structure

```text
website/
├── index.html          # Main Home page
├── about.html          # About Church, Mission & Leadership
├── gallery.html        # Minimalist Slider & Filterable Photo Gallery
├── events.html         # Past & Upcoming Events
├── contact.html        # Contact, WhatsApp, Socials & Directions
├── README.md           # Documentation
├── css/
│   └── style.css       # Custom design system, glassmorphism, animations
├── js/
│   ├── main.js         # Mobile drawer, countdown timer, scroll reveal, forms
│   └── gallery.js      # Slider logic, masonry grid, fullscreen lightbox
└── images/
    ├── logo.jpg / .png # Church Area logo
    └── c1_*.jpeg       # High-resolution gallery photographs
```

---

## 🚀 How to Run & Preview

This website requires **no build step** and **no runtime dependencies**.

- Simply open `website/index.html` in any modern web browser (Google Chrome, Microsoft Edge, Firefox, Safari).
- Or serve using any static web server:
  - VS Code Live Server extension
  - GitHub Pages / Vercel / Netlify (drag and drop the `website` folder)
