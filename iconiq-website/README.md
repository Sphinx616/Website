# Iconiq Socials Website

Your kickass marketing powerhouse website! 🔥

## 🚀 Quick Deploy to Netlify

### Option 1: Drag & Drop (Easiest)
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag the entire folder into the upload area
3. Your site is live! Netlify will give you a URL like `random-name-123.netlify.app`

### Option 2: Connect Your GitHub (Recommended)
1. Create a new repository on GitHub
2. Upload all these files to the repository
3. Go to [Netlify](https://app.netlify.com)
4. Click "Add new site" → "Import an existing project"
5. Choose GitHub and select your repository
6. Click "Deploy site"

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## 🌐 Connect Your Custom Domain

Once your site is deployed:

1. Go to your Netlify site dashboard
2. Click "Domain settings"
3. Click "Add custom domain"
4. Enter your domain (the one you bought from Google Domains)
5. Follow the instructions to update your DNS settings in Google Domains

### DNS Settings for Google Domains:
You'll need to add these records in Google Domains:

**A Record:**
- Name: `@`
- Type: `A`
- TTL: `3600`
- Data: `75.2.60.5` (Netlify's IP)

**CNAME Record:**
- Name: `www`
- Type: `CNAME`
- TTL: `3600`
- Data: `[your-site-name].netlify.app`

## 📧 Email Setup

The contact form sends to: `Hello@iconiqsocials.com`

The form uses `mailto:` which opens the user's default email client. If you want to receive form submissions directly without requiring the user to have an email client, consider:

1. **Netlify Forms** (Free for 100 submissions/month):
   - Add `netlify` attribute to your form tag
   - Or add a hidden input: `<input type="hidden" name="form-name" value="package-request">`

2. **Formspree** (Free tier available):
   - Sign up at formspree.io
   - Update the form action to your Formspree endpoint

3. **EmailJS** (Free tier: 200 emails/month):
   - Set up at emailjs.com
   - Add their JavaScript SDK

## 📁 File Structure

```
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # Interactive functionality
├── netlify.toml        # Netlify configuration
├── donna-photo.jpg     # Your hero image
├── WhatsApp_Image_2026-01-29_at_15_13_21.jpeg  # Logo/brand image
└── README.md           # This file
```

## ✨ Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Interactive 3-step package builder
- ✅ Multi-currency support
- ✅ Smooth scrolling and animations
- ✅ SEO-friendly structure
- ✅ Fast loading performance
- ✅ Custom domain ready

## 🎨 Customization

### Update Colors:
Edit the CSS variables in `styles.css` (lines 14-23):
```css
:root {
    --primary-blue: #4A9FF5;
    /* Update other colors here */
}
```

### Update Content:
Edit text directly in `index.html`

### Add Testimonials:
There's a testimonials section placeholder in the HTML - just uncomment and add your testimonials when ready!

## 📱 Social Media Links

Update your Instagram handles in:
- Footer (line ~710 in index.html)
- Contact section (line ~650 in index.html)

## 🔥 Tips for Success

1. **Test the form** after deployment to ensure emails are working
2. **Enable Netlify Analytics** for visitor insights (paid feature)
3. **Set up Google Analytics** for detailed tracking
4. **Add a favicon** for that professional touch
5. **Optimize images** for faster loading (use TinyPNG or similar)

## 💰 Making Money

Your site is set up to:
- Capture leads through the package builder
- Showcase your services professionally
- Establish credibility with a polished design
- Make it easy for clients to reach you

Now go get those clients! 🚀

---

Built with 💙 by Donna | Iconiq Socials
