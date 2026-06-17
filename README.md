# 🚀 Student Dashboard (Next.js + Supabase)

A modern, animated **Student Learning Dashboard** built using:

- Next.js (App Router)
- Supabase (PostgreSQL backend)
- Tailwind CSS
- Framer Motion
- Lucide Icons

---

## ✨ Features

- 🎨 Dark glassmorphism UI
- 📊 Bento grid dashboard layout
- 📈 Dynamic course progress from database
- ⚡ Smooth Framer Motion animations
- 📱 Fully responsive (mobile + tablet + desktop)
- ⏳ Loading skeleton UI
- ❌ Error handling UI
- 🔥 Sidebar active animation (layoutId)

---

## 🧱 Architecture

### 1. Next.js App Router (Server Components)
- Data fetching happens on the server using `getCourses()`
- Improves performance and SEO

### 2. Supabase Integration
- PostgreSQL database stores course data
- Data fetched using `@supabase/supabase-js`

### 3. Component Structure
