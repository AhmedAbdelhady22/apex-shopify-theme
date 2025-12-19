# Apex Theme - Customization Guide

## Getting Started

After installing the Apex theme, access the customizer:
1. Go to **Shopify Admin > Online Store > Themes**
2. Find your Apex theme and click **Customize**

---

## Theme Settings

### Logo & Branding

| Setting | Location | Description |
|---------|----------|-------------|
| Logo | Theme settings > Logo | Upload SVG or PNG (max 250px wide) |
| Favicon | Theme settings > Logo | 32x32 px icon |

### Colors

Navigate to **Theme settings > Colors**

| Color | Usage |
|-------|-------|
| Background | Page background |
| Surface | Cards, modals |
| Text | Primary text |
| Text Secondary | Muted text |
| Primary | Buttons, links |
| Accent | Sale badges, highlights |
| Border | Dividers, inputs |

**Dark Mode**: Configure separate dark colors for automatic dark mode support.

### Typography

Navigate to **Theme settings > Typography**

- **Heading font**: Used for H1-H6 and titles
- **Body font**: Used for paragraphs and UI text
- **Font scale**: Adjust base size (14-18px recommended)

### Layout

Navigate to **Theme settings > Layout**

| Setting | Recommended |
|---------|-------------|
| Container width | 1440px |
| Border radius | 4-8px |

---

## Section Guide

### Header

**Location**: Customizer > Header

| Setting | Options |
|---------|---------|
| Logo position | Left, Center |
| Menu | Select main menu |
| Show search | Enable/disable |
| Sticky header | None, On scroll up, Always |
| Show announcement | Enable/disable |

### Hero Banner

**Location**: Add section > Hero

| Setting | Options |
|---------|---------|
| Image/Video | Upload media |
| Heading | Text field |
| Button label/link | Call-to-action |
| Content position | 9 positions (grid) |
| Overlay opacity | 0-100% |

### Featured Collection

**Location**: Add section > Featured Collection

| Setting | Options |
|---------|---------|
| Collection | Select collection |
| Products to show | 2-8 |
| Heading | Section title |
| Show "View all" | Enable/disable |

### Footer

**Location**: Customizer > Footer

Add blocks for:
- **Menu**: Navigation links
- **Text**: Custom content
- **Newsletter**: Email signup
- **Social**: Social media icons

---

## Product Page

### Gallery Settings
- Thumbnail position configurable
- Zoom on hover enabled by default
- Touch swipe on mobile

### Variant Options
- Displayed as buttons by default
- Automatically updates price and availability

---

## Collection Page

### Filtering
- Enabled by default
- Uses Shopify's native storefront filtering
- Configure filters in **Shopify Admin > Navigation > Storefront filtering**

### Sorting
- Enabled by default
- Options: Featured, Price, Date, Alphabetical

---

## Cart

### Cart Type
Navigate to **Theme settings > Cart**

| Type | Behavior |
|------|----------|
| Drawer | Slides in from right (AJAX) |
| Page | Redirects to cart page |

### Features
- [ ] Enable cart notes
- [ ] Show shipping calculator (if app installed)

---

## Tips & Best Practices

1. **Images**: Use high-quality images (WebP recommended)
2. **Fonts**: Limit to 2 font families for performance
3. **Colors**: Test contrast ratios for accessibility
4. **Mobile**: Preview all changes on mobile view
5. **Performance**: Limit sections per page to maintain speed

---

## Common Questions

**Q: How do I change the announcement bar?**
A: In customizer, click on the announcement bar section at the top.

**Q: Can I add custom CSS?**
A: Yes, add to `assets/base.css` or create a new CSS file.

**Q: How do I enable dark mode?**
A: Configure dark mode colors in Theme settings > Colors. Auto dark mode respects user's system preference.

**Q: Can I add more menu items?**
A: Edit menus in Shopify Admin > Navigation.
