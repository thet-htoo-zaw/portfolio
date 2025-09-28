# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Features smooth animations with Framer Motion and AOS, beautiful design, and a fully functional contact form.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Built with React and Vite for fast development
- 🎭 Smooth animations with Framer Motion and AOS
- 📱 Mobile-first responsive design
- 🎯 SEO optimized
- 📧 Contact form with validation
- 🚀 Easy to customize and deploy
- 🎪 Advanced animations and transitions
- 💫 Scroll-triggered animations

## Sections

- **Hero**: Introduction with call-to-action buttons
- **About**: Personal information and statistics
- **Projects**: Showcase of featured and other projects
- **Skills**: Technical skills with progress bars
- **Contact**: Contact form and information

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change "Your Name" to your actual name
   - Update the subtitle and description
   - Update social media links

2. **About Section** (`src/components/About.jsx`):
   - Update the about text
   - Modify the statistics numbers
   - Update the highlights

3. **Projects Section** (`src/components/Projects.jsx`):
   - Replace placeholder projects with your actual projects
   - Update project images, descriptions, and links
   - Modify technologies used

4. **Skills Section** (`src/components/Skills.jsx`):
   - Update skill categories and individual skills
   - Modify skill levels (percentages)
   - Add or remove technologies

5. **Contact Section** (`src/components/Contact.jsx`):
   - Update contact information
   - Configure form submission (currently simulated)

6. **Footer** (`src/components/Footer.jsx`):
   - Update contact information
   - Modify social media links

### Styling

The website uses CSS custom properties for easy theming. You can modify the color scheme by updating the variables in `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #06b6d4;
  /* ... other variables */
}
```

### Images

Replace placeholder images with your actual photos and project screenshots. Update the image paths in the respective components.

## Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Framer Motion** - Animation library
- **AOS (Animate On Scroll)** - Scroll-triggered animations
- **Lucide React** - Icon library
- **PostCSS** - CSS processing

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run build && npm run deploy`

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## Support

If you like this project, please give it a ⭐️!
