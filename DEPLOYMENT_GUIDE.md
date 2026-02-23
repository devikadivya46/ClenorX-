# Deployment Guide - ClenorX Foundation Website

## Quick Deployment Options

### Option 1: GitHub Pages (Recommended for Beginners - FREE)

**Advantages:**
- Completely free
- Easy to set up
- Automatic HTTPS
- Custom domain support
- No server maintenance

**Steps:**

1. **Create a GitHub Account**
   - Go to https://github.com
   - Sign up for free
   - Verify your email

2. **Create a New Repository**
   - Click "New Repository"
   - Name it: `clenorx-foundation`
   - Make it Public
   - Don't initialize with README

3. **Upload Your Files**
   - Click "uploading an existing file"
   - Drag and drop all files:
     - index.html
     - styles.css
     - script.js
     - logo.svg
     - robots.txt
   - Click "Commit changes"

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Click Save

5. **Access Your Website**
   - Your site will be live at:
   - `https://yourusername.github.io/clenorx-foundation/`
   - Takes 2-5 minutes to go live

**Custom Domain (Optional):**
- Buy domain from GoDaddy, Namecheap, etc.
- Add CNAME file to repository
- Update domain DNS settings
- Guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

---

### Option 2: Netlify (Easy Drag & Drop - FREE)

**Advantages:**
- Super easy drag & drop
- Free SSL certificate
- Continuous deployment
- Custom domain support
- Fast CDN

**Steps:**

1. **Create Netlify Account**
   - Go to https://www.netlify.com
   - Sign up (free)

2. **Deploy Site**
   - Click "Add new site"
   - Choose "Deploy manually"
   - Drag your entire folder
   - Wait for deployment (1-2 minutes)

3. **Site is Live!**
   - You get a random URL like: `amazing-site-123.netlify.app`
   - Can change to custom domain

4. **Custom Domain**
   - Go to Site Settings > Domain Management
   - Add custom domain
   - Follow DNS configuration steps

---

### Option 3: Vercel (For Developers - FREE)

**Advantages:**
- Fast deployment
- Automatic HTTPS
- Great performance
- Free SSL

**Steps:**

1. Visit https://vercel.com
2. Sign up with GitHub/Google
3. Import your project
4. Deploy!

---

### Option 4: Traditional Web Hosting (Paid)

**Best for:** Organizations wanting full control

**Recommended Hosts:**

#### HostGator India
- **Cost:** ₹99-299/month
- **Website:** https://www.hostgator.in
- **Steps:**
  1. Choose "Web Hosting" plan
  2. Register domain: clenorxfoundation.org
  3. Use cPanel File Manager
  4. Upload all files to `public_html`
  5. Site live immediately!

#### Bluehost India
- **Cost:** ₹169/month
- **Website:** https://www.bluehost.in
- Similar process to HostGator

#### DigitalOcean (Advanced)
- **Cost:** $5/month (₹400)
- **Website:** https://www.digitalocean.com
- Requires technical knowledge

---

## Pre-Deployment Checklist

Before deploying, ensure:

### Content Review
- [ ] All text is correct and spell-checked
- [ ] Contact information is accurate
- [ ] Email and phone numbers work
- [ ] LinkedIn links are correct
- [ ] Logo is finalized and uploaded

### Technical Check
- [ ] Test all forms (Join Us, Contact)
- [ ] Test all navigation links
- [ ] Check mobile responsiveness
- [ ] Verify all images load
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)

### SEO & Performance
- [ ] Update meta description in HTML
- [ ] Add favicon (use https://favicon.io)
- [ ] Optimize images (compress large files)
- [ ] Test page load speed

---

## Post-Deployment Steps

### 1. Test Live Site
- Visit your new URL
- Test all functionality
- Check on mobile device
- Share with team for feedback

### 2. Set Up Analytics (Optional)
- **Google Analytics:**
  1. Create account: https://analytics.google.com
  2. Get tracking code
  3. Add to `<head>` section of index.html
  4. Track visitor stats

### 3. Submit to Google
- Go to: https://search.google.com/search-console
- Add your website
- Verify ownership
- Submit sitemap

### 4. Social Media Integration
- Add website link to:
  - LinkedIn company page
  - Facebook page
  - Instagram bio
  - Email signatures

### 5. Set Up Email Forms
To receive form submissions, integrate:

**FormSpree (Easiest):**
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**EmailJS (Free):**
- Sign up: https://www.emailjs.com
- Get credentials
- Update script.js

**Google Forms (Alternative):**
- Create Google Form
- Link from your website

---

## Domain Name Suggestions

If you need to register a domain:

**Recommended:**
- clenorxfoundation.org
- clenorx.org
- clenorxfoundation.in
- clenorx.in

**Where to Buy:**
- **GoDaddy India:** https://www.godaddy.com/en-in
- **Namecheap:** https://www.namecheap.com
- **BigRock:** https://www.bigrock.in
- **Cost:** ₹500-1500/year

---

## SSL Certificate (HTTPS)

**Importance:** Browsers mark sites without HTTPS as "Not Secure"

**Solutions:**
- **GitHub Pages:** Automatic (free)
- **Netlify:** Automatic (free)
- **Vercel:** Automatic (free)
- **Paid Hosting:** Usually included or use Let's Encrypt (free)

---

## Backup Your Website

**Important:** Always keep backups!

**What to Backup:**
- All website files (d:\pavan sir\)
- Any custom modifications
- Form submission data

**Where to Backup:**
- USB drive
- Google Drive
- Dropbox
- GitHub repository

**How Often:**
- After major changes
- Monthly (minimum)

---

## Maintenance Tips

### Regular Updates
- Update impact statistics monthly
- Add news/events regularly
- Keep contact info current
- Refresh images annually

### Monitor Performance
- Check website loads fast
- Fix broken links
- Update browser compatibility
- Test forms monthly

### Security
- Keep backups current
- Use strong passwords
- Enable 2FA on hosting account
- Update plugins (if using CMS later)

---

## Need Help?

### Website Issues
Contact your technical team or:
- Search on StackOverflow
- YouTube tutorials
- Web hosting support

### ClenorX Foundation
- **Email:** clenorxfoundation30@gmail.com
- **Phone:** 9743085298, 95916 01735

---

## Quick Deployment Comparison

| Feature | GitHub Pages | Netlify | Vercel | Paid Hosting |
|---------|--------------|---------|---------|--------------|
| Cost | Free | Free | Free | ₹99-299/mo |
| Difficulty | Easy | Easiest | Easy | Moderate |
| Custom Domain | Yes | Yes | Yes | Yes |
| SSL/HTTPS | Auto | Auto | Auto | Usually Yes |
| Best For | Tech-savvy | Beginners | Developers | Organizations |

---

## Recommended: Start with Netlify

**Why?**
1. Easiest to use (drag & drop)
2. Completely free
3. Automatic HTTPS
4. Fast deployment
5. Can add custom domain later

**Time to Deploy:** 5 minutes

---

**Your website is ready!** Choose your deployment method and go live today! 🚀

---

Last Updated: February 2026
