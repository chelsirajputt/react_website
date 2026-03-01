# Quick Start Guide - Biltzentech Website

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
Open terminal in the `frontend` folder and run:
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The website will automatically open at http://localhost:3000

### Step 3: Explore the Website
Navigate through all pages:
- Home (/)
- Services (/services)
- AI Solutions (/ai-solutions)
- Staffing & Teams (/staffing)
- Industries (/industries)
- Case Studies (/case-studies)
- About (/about)
- Blog (/blog)
- Careers (/careers)
- Contact (/contact)

## ✨ Key Features

✅ **Component-Based Architecture**: Each page is a separate component with its own CSS file
✅ **Unique URLs**: React Router ensures each page has its own URL
✅ **Isolated Styling**: CSS classes are scoped to prevent conflicts between pages
✅ **Responsive Design**: Works perfectly on mobile, tablet, and desktop
✅ **Modern UI**: Dark theme with gradient accents and smooth animations
✅ **SEO Optimized**: Content written for search engines

## 📁 File Structure

```
Home.js + Home.css
Services.js + Services.css
AISolutions.js + AISolutions.css
Staffing.js + Staffing.css
Industries.js + Industries.css
CaseStudies.js + CaseStudies.css
About.js + About.css
Blog.js + Blog.css
Careers.js + Careers.css
Contact.js + Contact.css
```

Each page is completely independent with no style interference!

## 🎨 Customization

### Change Colors
Edit the CSS files and update:
- Primary: `#3b82f6` (Blue)
- Secondary: `#8b5cf6` (Purple)
- Background: `#0f172a` (Dark Blue)

### Add Content
Edit the respective `.js` files in `src/pages/`

### Modify Navigation
Edit `src/components/Navbar.js`

## 🏗️ Build for Production

```bash
npm run build
```

Creates optimized production files in the `build` folder.

## 📞 Need Help?

Check the README.md for detailed documentation.

---

**Built with React + React Router**
**Biltzentech © 2024**
