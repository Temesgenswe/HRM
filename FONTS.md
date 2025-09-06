# Satoshi Font Implementation

This project uses the **Satoshi** font family as the primary typeface for the entire application.

## Font Files

The Satoshi font files are located in `/public/fonts/satoshi.css` and are loaded from Fontshare CDN.

## Implementation Details

### 1. Font Loading

- **HTML**: Font is preloaded in `index.html` for better performance
- **CSS**: Font is imported in `src/styles/fonts.css`
- **Tailwind**: Font family is configured in `tailwind.config.js`

### 2. Font Weights Available

- **300** - Light
- **400** - Regular
- **500** - Medium
- **600** - SemiBold
- **700** - Bold
- **900** - Black

### 3. Usage

#### CSS Classes

```css
.font-satoshi          /* Default Satoshi font */
/* Default Satoshi font */
.font-satoshi-light    /* Light weight (300) */
.font-satoshi-regular  /* Regular weight (400) */
.font-satoshi-medium   /* Medium weight (500) */
.font-satoshi-semibold /* SemiBold weight (600) */
.font-satoshi-bold     /* Bold weight (700) */
.font-satoshi-black; /* Black weight (900) */
```

#### Tailwind Classes

```css
font-sans              /* Uses Satoshi (configured as default) */
font-satoshi           /* Explicitly use Satoshi */
```

#### React Component

```tsx
import FontProvider from "./components/common/FontProvider";

<FontProvider>
  <YourComponent />
</FontProvider>;
```

### 4. Global Application

The Satoshi font is automatically applied to:

- All HTML elements (`*` selector)
- Body and HTML elements
- All text elements (h1, h2, p, span, button, input, etc.)

### 5. Font Smoothing

The application includes:

- `-webkit-font-smoothing: antialiased`
- `-moz-osx-font-smoothing: grayscale`
- `text-rendering: optimizeLegibility`

## File Structure

```
src/
├── styles/
│   └── fonts.css          # Font definitions and utilities
├── components/
│   └── common/
│       └── FontProvider.tsx  # Font wrapper component
├── types/
│   └── fonts.d.ts         # Font type definitions
└── index.css              # Main CSS with font imports

public/
└── fonts/
    └── satoshi.css        # Fontshare CDN CSS

tailwind.config.js         # Tailwind configuration with font family
```

## Browser Support

The font implementation supports:

- Modern browsers with WOFF2 support
- Fallback to WOFF and TTF formats
- System font fallbacks for older browsers

## Performance

- Fonts are preloaded for faster rendering
- Uses `font-display: swap` for better loading experience
- CDN-based delivery for optimal performance
