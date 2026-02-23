# ClenorX Foundation Website

A professional, modern website for ClenorX Foundation - a not-for-profit organization committed to building financial awareness among children and Self-Help Groups (SHGs) in rural and Tier 3 communities.

## 📁 Files Included

- `index.html` - Main HTML file with all sections
- `styles.css` - Complete styling and responsive design
- `script.js` - Interactive functionality and animations
- `logo.svg` - SVG logo (can be replaced with your custom logo)

## 🚀 How to Use

### Quick Start
1. Open the `index.html` file in any modern web browser
2. The website is fully functional and responsive
3. All sections are accessible via the navigation menu

### Customization

#### Replace Logo
- **Option 1:** Replace `logo.svg` with your custom logo image (PNG, JPG, or SVG)
- **Option 2:** Update the logo reference in `index.html` (line 17):
  ```html
  <img src="your-logo.png" alt="ClenorX Foundation Logo" class="logo-img">
  ```
- If you have a logo in `C:\Users\devik\Downloads`, copy it to the website folder and update the path

#### Update Colors
Edit the CSS variables in `styles.css` (lines 11-18):
```css
:root {
    --primary-color: #2563eb;      /* Main blue color */
    --secondary-color: #f59e0b;    /* Orange/yellow accent */
    --accent-color: #10b981;       /* Green accent */
    --dark-color: #1e293b;         /* Dark text */
    --light-color: #f8fafc;        /* Light background */
}
```

#### Update Content
- Edit contact details in the Contact section (search for "contact" in `index.html`)
- Update team member information in the Team section
- Modify program descriptions in the Programs section
- Add impact statistics when available (Impact section is marked as "coming soon")

#### Add Images
Replace the hero background image (line 18 in `styles.css`):
```css
background-image: url('your-image.jpg');
```

## 📱 Features

### Navigation
- Fixed header with smooth scrolling
- Mobile-responsive hamburger menu
- Active section highlighting
- Sticky navigation bar

### Sections
1. **Hero Section** - Eye-catching landing with call-to-action buttons
2. **Quick Actions** - Three action cards (Join Us, Partner, Donate)
3. **About Us** - Organization overview, vision, mission, and goals
4. **Programs** - Three main programs with detailed descriptions
5. **Impact** - Placeholder for future impact metrics
6. **Partners** - Collaboration opportunities
7. **Join Us Form** - Volunteer registration with validation
8. **Donate** - Support information and call-to-action
9. **Team** - Founder and Co-founder profiles with LinkedIn links
10. **Contact** - Contact information and message form
11. **Footer** - Quick links and information

### Interactive Features
- ✅ Form validation for Join Us and Contact forms
- ✅ Smooth scrolling to sections
- ✅ Scroll-to-top button
- ✅ Hover animations on cards
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Loading animations
- ✅ Active navigation highlighting

## 📧 Forms

### Join Us Form
- Name (required)
- Phone Number (10 digits, required)
- Email (validated format, required)

### Contact Form
- Name (required)
- Email (validated format, required)
- Phone (optional)
- Message (required)

**Note:** Forms currently show success alerts. To connect to a backend or email service:
1. Set up a form handling service (FormSpree, EmailJS, etc.)
2. Update the form submission handlers in `script.js`

## 🎨 Design Features

- Modern gradient color schemes
- Professional card layouts
- Font Awesome icons
- Google Fonts (Poppins)
- CSS animations and transitions
- Box shadows and hover effects
- Fully responsive grid layouts

## 📱 Responsive Breakpoints

- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 Updating Impact Section

When you have impact data ready, update the `.impact-content` section in `index.html`:

```html
<div class="impact-stats">
    <div class="stat">
        <h3>1000+</h3>
        <p>Students Reached</p>
    </div>
    <div class="stat">
        <h3>50+</h3>
        <p>Schools Partnered</p>
    </div>
    <!-- Add more stats -->
</div>
```

## 🤝 Support & Contact

For questions or support:
- **Email:** clenorxfoundation30@gmail.com
- **Phone:** 9743085298, 95916 01735
- **Address:** Devaraj Aras Nagar, Opposite to Marikamba Temple, Shikartipura - 577427

## 📄 License

This website is created for ClenorX Foundation. All rights reserved.

---

**Built with ❤️ for social impact and financial literacy education**

## 🔧 Technical Notes

### Adding More Sections
To add new sections, follow this pattern:
```html
<section id="section-name" class="section-class">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">Section Title</h2>
            <div class="title-underline"></div>
        </div>
        <!-- Your content here -->
    </div>
</section>
```

### Integrating with Backend
To connect forms to a backend service:
1. Choose a service (FormSpree, EmailJS, Netlify Forms, etc.)
2. Update form action attributes or JavaScript handlers
3. Configure email notifications

### Hosting Options
- **Free:** GitHub Pages, Netlify, Vercel
- **Paid:** DigitalOcean, AWS, HostGator

---

Last Updated: February 2026
