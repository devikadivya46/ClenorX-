# Logo Instructions for ClenorX Foundation

## Current Logo
A temporary SVG logo (`logo.svg`) has been included in your website folder. It features:
- Letter "C" representing ClenorX
- Coin symbol representing financial literacy
- Growth arrow representing empowerment and progress
- Blue and orange color scheme

## How to Replace with Your Custom Logo

### Option 1: Use an Existing Logo from Downloads Folder

If you have a logo file in `C:\Users\devik\Downloads`, follow these steps:

1. **Locate your logo file** in the Downloads folder
   - Supported formats: PNG, JPG, JPEG, SVG

2. **Copy the logo to website folder**
   - Copy your logo file from Downloads
   - Paste it into `d:\pavan sir\` (same folder as index.html)
   - Rename it to something simple like `logo.png` or keep the original name

3. **Update the HTML file**
   - Open `index.html` in a text editor
   - Find line 17 (in the navigation section)
   - Change `logo.svg` to your logo filename:
   ```html
   <img src="your-logo-name.png" alt="ClenorX Foundation Logo" class="logo-img">
   ```

### Option 2: Create a New Logo Online

**Free Logo Makers:**
- **Canva** (https://www.canva.com)
  - Search for "Logo" templates
  - Customize with "ClenorX Foundation"
  - Download as PNG (recommended: 500x500px)

- **LogoMaker** (https://www.logomaker.com)
  - Create financial/education themed logo
  - Use blue/orange colors for consistency

- **Looka** (https://looka.com)
  - AI-powered logo generation
  - Enter "ClenorX Foundation"
  - Choose financial literacy theme

**Design Tips:**
- Keep it simple and professional
- Use colors: Blue (#2563eb), Orange (#f59e0b)
- Include elements related to: education, money, growth
- Make it work in small sizes (50x50px)
- Ensure it looks good on white background

### Option 3: Use the Current SVG Logo

The included `logo.svg` is ready to use! You can:
- Keep it as is (already linked in the website)
- Edit it using:
  - **Inkscape** (free): https://inkscape.org
  - **Adobe Illustrator** (paid)
  - **Figma** (free): https://figma.com
  - Any online SVG editor

### Option 4: Commission a Professional Logo

**Affordable Options:**
- **Fiverr** - Starting from $5-50
- **99designs** - Design contests
- **Upwork** - Hire a designer

## Logo Specifications

### Recommended Dimensions
- **Minimum:** 200x200 pixels
- **Recommended:** 500x500 pixels
- **Maximum:** 1000x1000 pixels

### File Format
- **Best:** SVG (scalable, no quality loss)
- **Good:** PNG with transparent background
- **Acceptable:** JPG/JPEG (use white/light background)

### Design Elements to Consider
- Represent financial literacy
- Include growth/upward arrow
- Use educational symbols (book, graduation cap)
- Incorporate money symbols (coin, rupee)
- Keep it clean and modern

## Quick Check if Logo is Working

After replacing the logo:
1. Open `index.html` in a web browser
2. Check the top-left corner of the website
3. You should see your logo next to "ClenorX Foundation" text

## Troubleshooting

### Logo not appearing?
- ✅ Check if the logo file is in the same folder as `index.html`
- ✅ Check if the filename in HTML matches your actual file name
- ✅ Make sure the file extension is correct (.png, .jpg, .svg)
- ✅ Try refreshing the browser (Ctrl+F5)

### Logo too big or small?
Edit `styles.css`, find `.logo-img` (around line 43) and adjust:
```css
.logo-img {
    height: 50px;  /* Change this number */
    width: auto;
}
```

### Logo quality is poor?
- Use higher resolution image (at least 500x500px)
- Use PNG or SVG format instead of JPG
- Ensure the original image is high quality

## Need Help?

Contact ClenorX Foundation team:
- Email: clenorxfoundation30@gmail.com
- Phone: 9743085298, 95916 01735

---

**Remember:** Your logo is the face of your organization. Take time to choose or create something that represents your mission of financial literacy and empowerment!
