# Pawloom Website Prototype

Pawloom is a static HTML/CSS/JavaScript prototype for a UK DTC petwear brand:

> Cute, practical dogwear for rainy UK walks.

This is a prototype only. It does not process payment, create real orders, or send form submissions to a backend. Preview cart and waitlist form data are stored in the visitor's browser using `localStorage`.

## Project Type

This site is a static site and is ready for GitHub Pages deployment.

## Files

- `index.html` - homepage
- `collection.html` - first drop product grid with category filters
- `product.html` - reusable product detail page driven by `data.js`
- `cart.html` - preview cart
- `checkout.html` - mock checkout preview with disabled payment
- `waitlist.html` - prototype waitlist form
- `shipping-returns.html`, `privacy.html`, `terms.html`, `contact.html`, `size-guide.html` - UK ecommerce placeholder info pages
- `data.js` - product catalogue data
- `app.js` - static interactions
- `styles.css` - responsive visual system
- `assets/` - homepage and product imagery

## Local Preview

Open `index.html` directly in a browser. No build step is required.

## GitHub Pages Deployment

Recommended setup:

1. Create a GitHub repository, for example `pawloom`.
2. Upload or commit all files in this folder to the repository root.
3. In GitHub, go to `Settings > Pages`.
4. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. Save.
6. Wait for GitHub Pages to build.
7. The public URL will usually be:

```text
https://YOUR-GITHUB-USERNAME.github.io/pawloom/
```

If the repository is named `YOUR-GITHUB-USERNAME.github.io`, the URL will be:

```text
https://YOUR-GITHUB-USERNAME.github.io/
```

## Deployment Checklist

- Static HTML/CSS/JS only
- Relative links and image paths
- No API keys or secrets
- No real payment integration
- Checkout payment button disabled
- Responsive layouts for mobile and desktop
- Legal/info placeholder pages included
