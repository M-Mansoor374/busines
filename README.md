# Energy Solutions Business Website Header

A modern, responsive business website header inspired by AC-BAT's energy solutions website. Built with HTML, CSS (Tailwind), and JavaScript.

## 🌟 Features

### Design & Layout
- **Modern & Professional**: Clean, sleek design with a focus on energy solutions
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Dark/Light Mode**: Toggle between dark and light themes with smooth transitions
- **Glass Morphism**: Beautiful backdrop blur effects for the header

### Navigation
- **Dropdown Menu**: Hover-based dropdown for "Our Solutions" with icons
- **Mobile Menu**: Collapsible mobile navigation with smooth animations
- **Smooth Scrolling**: Enhanced user experience with smooth scroll behavior
- **Accessibility**: Keyboard navigation and screen reader support

### Interactive Elements
- **Dark Mode Toggle**: Animated toggle button with rotation effect
- **Mobile Menu Button**: Animated hamburger menu with rotation
- **CTA Buttons**: Hover effects and loading animations
- **Logo Animation**: Subtle scale animation on hover

### Performance & UX
- **Optimized Animations**: Smooth 60fps animations with CSS transforms
- **Scroll Effects**: Header transforms and glass effects on scroll
- **Touch Support**: Mobile-friendly touch interactions
- **Loading States**: Visual feedback for button interactions

## 🚀 Quick Start

1. **Clone or Download** the project files
2. **Open `index.html`** in your web browser
3. **Customize** the content, colors, and branding as needed

## 📁 File Structure

```
├── index.html          # Main HTML file with header structure
├── styles.css          # Custom CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎨 Customization

### Colors
The website uses a green color scheme (`#10b981`) which can be easily changed in the CSS:

```css
/* Primary green color */
--primary-color: #10b981;
--primary-hover: #059669;
```

### Logo
Replace the logo in the header section:

```html
<div class="text-2xl lg:text-3xl font-bold text-green-600 dark:text-green-400">
    <i class="fas fa-leaf mr-2"></i>
    <span class="hidden sm:inline">Your</span>Brand
</div>
```

### Navigation Items
Update the navigation menu items in the HTML:

```html
<nav class="hidden lg:flex items-center space-x-8">
    <a href="#" class="text-gray-700 dark:text-gray-300 hover:text-green-600">Your Link</a>
    <!-- Add more navigation items -->
</nav>
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with custom animations
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icon library
- **Google Fonts**: Typography (via Tailwind)

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎯 Key Features Explained

### Dark Mode Implementation
```javascript
// Saves user preference in localStorage
localStorage.setItem('theme', isDark ? 'dark' : 'light');
```

### Mobile Menu Animation
```css
@keyframes slideDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
}
```

### Scroll Effects
```javascript
// Adds glass effect on scroll
if (scrollTop > 50) {
    header.classList.add('glass-effect');
}
```

## 🔧 Development

### Adding New Sections
To add new sections to the website:

1. Add content after the `<main>` tag in `index.html`
2. Style with Tailwind classes or custom CSS
3. Add JavaScript interactions if needed

### Extending Functionality
The JavaScript is modular and can be easily extended:

```javascript
// Add new functionality
function initNewFeature() {
    // Your code here
}

// Call in DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initNewFeature();
});
```

## 📈 Performance Optimizations

- **Debounced Scroll Events**: Prevents excessive function calls
- **CSS Transforms**: Hardware-accelerated animations
- **Intersection Observer**: Efficient scroll-based animations
- **Minified Dependencies**: CDN-hosted libraries

## 🎨 Design System

### Color Palette
- **Primary**: Green (`#10b981`)
- **Secondary**: Gray scale for text and backgrounds
- **Accent**: White/Black for contrast

### Typography
- **Headings**: Bold, large text for impact
- **Body**: Readable, medium weight
- **Navigation**: Medium weight for clarity

### Spacing
- **Consistent**: 4px base unit system
- **Responsive**: Scales with screen size
- **Accessible**: Adequate touch targets

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test across devices
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by [AC-BAT](https://www.ac-bat.fr/) website design
- Built with modern web technologies
- Focused on accessibility and performance

---

**Ready to build your energy solutions business website?** 🚀

Start with this header and expand it into a full website with additional sections like About, Services, Projects, and Contact!
