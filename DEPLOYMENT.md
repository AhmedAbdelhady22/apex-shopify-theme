# Apex Theme - Deployment & Submission Guide

## Pre-Submission Checklist

### 1. Theme Validation

#### Run Theme Check (Required)
```bash
# Install Shopify CLI if not already installed
npm install -g @shopify/cli @shopify/theme

# Navigate to theme directory
cd "c:\Shopify\Theam 1"

# Run Theme Check
shopify theme check

# Or use npx without global install
npx @shopify/cli theme check
```

#### Common Issues to Fix
- [ ] Missing `{% schema %}` blocks in sections
- [ ] Deprecated Liquid filters
- [ ] Missing alt attributes on images
- [ ] Translation key mismatches
- [ ] Invalid JSON in schema

---

### 2. Required Files Checklist

#### Layouts ✅
- [x] `layout/theme.liquid`
- [x] `layout/password.liquid`

#### Config ✅
- [x] `config/settings_schema.json`
- [x] `config/settings_data.json`

#### Templates ✅
- [x] `templates/index.json`
- [x] `templates/product.json`
- [x] `templates/collection.json`
- [x] `templates/cart.json`
- [x] `templates/blog.json`
- [x] `templates/article.json`
- [x] `templates/page.json`
- [x] `templates/search.json`
- [x] `templates/404.json`
- [x] `templates/password.json`
- [x] `templates/list-collections.json`
- [x] `templates/gift_card.liquid.json`
- [x] `templates/customers/account.json`
- [x] `templates/customers/login.json`
- [x] `templates/customers/register.json`
- [x] `templates/customers/order.json`
- [x] `templates/customers/addresses.json`

#### Locales ✅
- [x] `locales/en.default.json`

---

### 3. Accessibility Requirements

- [x] Skip to content link
- [x] Keyboard navigation support
- [x] ARIA labels on interactive elements
- [x] Focus states visible
- [x] Color contrast (WCAG AA)
- [x] `prefers-reduced-motion` respected

---

### 4. Performance Optimization

- [x] Lazy loading on images
- [x] Deferred JavaScript loading
- [x] Font preloading
- [x] No render-blocking resources
- [x] Responsive images with srcset

---

## Deployment Steps

### Option A: Upload via Shopify Admin

1. **Create a ZIP file** of the theme folder
2. Go to **Shopify Admin > Online Store > Themes**
3. Click **Add theme > Upload ZIP file**
4. Select your theme ZIP
5. Wait for upload to complete
6. Click **Customize** to verify

### Option B: Deploy via Shopify CLI

```bash
# Login to Shopify CLI
shopify auth login --store your-store.myshopify.com

# Push theme to store
shopify theme push

# Or push to specific theme
shopify theme push --theme THEME_ID
```

### Option C: Connect to GitHub

1. In Shopify Admin, go to **Themes**
2. Click **Add theme > Connect from GitHub**
3. Authorize and select repository
4. Select branch to deploy

---

## Theme Store Submission

### 1. Partner Account Setup

1. Create account at [partners.shopify.com](https://partners.shopify.com)
2. Set up Partner organization
3. Create development store for testing

### 2. Prepare Demo Store

1. Create development store with sample data
2. Configure theme settings
3. Add products, collections, blog posts
4. Ensure all pages are functional

### 3. Required Assets for Listing

| Asset | Specification |
|-------|---------------|
| Theme thumbnail | 1200 x 1000 px |
| Desktop screenshots | 1600 x 900 px (min 4) |
| Mobile screenshots | 400 x 800 px (min 2) |
| Video preview | Optional but recommended |

### 4. Submit Theme

1. Go to Partner Dashboard
2. Navigate to **Apps > Create app** (for themes)
3. Fill in theme details:
   - Name: Apex
   - Description
   - Pricing
   - Support info
4. Upload theme package
5. Submit for review

### 5. Review Timeline

- Initial review: 5-10 business days
- Revisions may be requested
- Final approval can take 2-4 weeks

---

## Post-Deployment

### Monitor Performance
- Check Core Web Vitals
- Review customer feedback
- Track support requests

### Updates Process
```bash
# Push updates to existing theme
shopify theme push --theme THEME_ID --allow-live
```

---

## Support Resources

- [Shopify Theme Development](https://shopify.dev/themes)
- [Theme Store Requirements](https://shopify.dev/themes/store/requirements)
- [Liquid Reference](https://shopify.dev/docs/api/liquid)
- [Theme Check Documentation](https://github.com/Shopify/theme-check)
