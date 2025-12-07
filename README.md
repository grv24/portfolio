# Gourav Mahobe - Portfolio & Resume

A stunning, modern portfolio website with interactive 3D animations, featuring a professional resume with PDF download functionality.

## ✨ Features

- **🎨 Modern 3D Hero Section**: Interactive Three.js animations with animated spheres, particles, and stars
- **📄 Professional Resume**: Clean, print-optimized resume that fits on 1-2 pages
- **💾 PDF Download**: One-click download/print resume as PDF
- **📧 Direct Contact**: Quick email integration via mailto links
- **🎭 Smooth Animations**: GSAP and Framer Motion for fluid, professional animations
- **📱 Fully Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- **⚡ Lightning Fast**: Built with Vite for optimal performance
- **♿ Accessible**: ARIA labels and keyboard navigation support

## 🛠️ Technologies

- **React 19.2** - Modern UI framework
- **Vite 7.2** - Lightning-fast build tool
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **GSAP 3.13** - Professional animation library
- **Framer Motion 12.23** - React animation library
- **Three.js 0.181** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Lucide React** - Beautiful icon library

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/grv24/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

## 🖨️ Download Resume as PDF

The resume is optimized for PDF export:

1. Click the **"View Resume"** button on the hero section
2. The print dialog will open automatically
3. Select **"Save as PDF"** as destination
4. Click **"Save"** to download

### Print Optimization Features:

- ✅ Automatically removes decorative elements
- ✅ Compresses spacing to fit 1-2 pages
- ✅ Converts to traditional resume format
- ✅ Professional black & white styling
- ✅ Optimized typography and layout

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # Hero section with 3D animations
│   │   ├── Resume.jsx        # Resume component with PDF download
│   │   └── Scene3D.jsx       # Three.js 3D scene component
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── index.css             # Global styles + print styles
│   └── main.jsx              # Application entry point
├── public/                   # Static assets
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── vite.config.js            # Vite configuration
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section**: Edit `src/components/Hero.jsx`
   - Update name, title, and experience badge
   - Modify social media links

2. **Resume Content**: Edit `src/components/Resume.jsx`
   - Update professional experience
   - Modify education details
   - Change skills list

3. **Styling**: Edit `tailwind.config.js` for colors and theme

## 🌐 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

### Deploy to GitHub Pages

1. Update `vite.config.js` with your repository path
2. Build: `npm run build`
3. Deploy the `dist` folder to GitHub Pages

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Key Features Explained

### 3D Hero Section
- Animated distorting sphere with metallic material
- 2000+ floating particles creating a galaxy effect
- Rotating wireframe torus
- 3000 stars background
- Auto-rotating camera with interactive controls

### Resume PDF Export
- Hidden on screen, visible in print mode
- Optimized spacing and typography
- Professional formatting
- Single-page or two-page layout

### Animations
- GSAP for complex timeline animations
- Framer Motion for component animations
- Smooth scroll triggers
- Performance-optimized

## 🤝 Contributing

This is a personal portfolio project. Feel free to fork and customize for your own use!

## 📄 License

Personal use only.

## 👨‍💻 Developer

**Gourav Mahobe**
- 📧 Email: [gouravmahobeofficial@gmail.com](mailto:gouravmahobeofficial@gmail.com)
- 💼 GitHub: [github.com/grv24](https://github.com/grv24)
- 💼 LinkedIn: [linkedin.com/in/gourav-mahobe](https://linkedin.com/in/gourav-mahobe)

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [GSAP](https://gsap.com/) and [Framer Motion](https://www.framer.com/motion/)
- 3D Graphics powered by [Three.js](https://threejs.org/)

---

⭐ If you find this portfolio helpful, consider giving it a star!
