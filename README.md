# 🎵 LabelLift — Music Distribution Dashboard

A **Next.js 14** demo project that simulates a mini music distribution dashboard.  
It allows users to log in, view tracks, upload new tracks, and see details of each track.  
Built as part of the **LabelLift assignment** with a focus on clean UI, modular structure, and mock API routes.

---
##
✨ Features Completed

1. Login Page

Centered, styled login card
Decorative login button with Lucide LogIn icon
Demo login option

2. Dashboard

Track listing with search (by title/artist)
Pagination for long lists
Table view with clickable track titles

3. Upload Track

Mock upload form
Data saved into data/tracks.json via API route
Accessible via navbar

4. Track Detail

Dynamic route /track/[id]
Shows title, artist, release date, genre, and description

5. Navbar

Left: LabelLift brand name
Links: Dashboard + Upload (with icons)
Right: Theme Toggle (Sun/Moon icon) + Logout (LogOut icon)

6. Theme Support
Dark & light mode
Saved in localStorage

## Setup
1. Install dependencies:
   ```
   npm install
   ```
2. Run dev server:
   ```
   npm run dev
   ```
3. Open http://localhost:3000

##
⚠️ Notes / Limitations

Authentication is mock only (no real password check).

File persistence (data/tracks.json) works locally, but won’t persist on serverless hosts (Vercel, Netlify).

Designed for demo/evaluation purposes, not production.

## Notes
- API routes are mock and use a JSON file at `/data/tracks.json` for persistence in this package.
- This is a simplified demo intended for local evaluation.

##
💡Future Enhancements:
Connect to a real backend (e.g., Express + PostgreSQL).
User authentication (JWT, OAuth).
File upload support (track audio + cover art).
Improved UI with Tailwind or Material UI.