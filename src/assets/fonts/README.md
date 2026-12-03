# Fonts Directory

This directory should contain self-hosted font files in WOFF2 format for optimal performance.

## Required Fonts

### 1. Syne (Latin Display)
- **Weights needed**: 700 (Bold), 800 (ExtraBold)
- **Source**: https://github.com/google/fonts/tree/main/ofl/syne
- **Files**: `Syne-Bold.woff2`, `Syne-ExtraBold.woff2`

### 2. Tajawal (Arabic Display)
- **Weights needed**: 700 (Bold), 800 (ExtraBold)
- **Source**: https://github.com/google/fonts/tree/main/ofl/tajawal
- **Files**: `Tajawal-Bold.woff2`, `Tajawal-ExtraBold.woff2`

### 3. Cairo (Arabic Body)
- **Weights needed**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Source**: https://github.com/google/fonts/tree/main/ofl/cairo
- **Files**: `Cairo-Regular.woff2`, `Cairo-Medium.woff2`, `Cairo-SemiBold.woff2`, `Cairo-Bold.woff2`

### 4. DM Sans (Latin Body)
- **Weights needed**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Source**: https://github.com/google/fonts/tree/main/ofl/dmsans
- **Files**: `DMSans-Regular.woff2`, `DMSans-Medium.woff2`, `DMSans-SemiBold.woff2`, `DMSans-Bold.woff2`

### 5. JetBrains Mono (Code/Mono)
- **Weights needed**: 400 (Regular), 500 (Medium)
- **Source**: https://github.com/JetBrains/JetBrainsMono
- **Files**: `JetBrainsMono-Regular.woff2`, `JetBrainsMono-Medium.woff2`

## Quick Download (Google Fonts API)

You can download all fonts using the Google Fonts helper:

```bash
# Create a temporary HTML to download all fonts
# Or use google-webfonts-helper: https://google-webfonts-helper.herokuapp.com/fonts
```

## Font Face CSS (Add to base.css @font-face section)

Once you have the WOFF2 files, add these to `src/styles/base.css`:

```css
/* Syne - Latin Display */
@font-face {
  font-family: 'Syne';
  src: url('../assets/fonts/Syne-ExtraBold.woff2') format('woff2');
  font-weight: 800;
  font-display: swap;
}
@font-face {
  font-family: 'Syne';
  src: url('../assets/fonts/Syne-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

/* Tajawal - Arabic Display */
@font-face {
  font-family: 'Tajawal';
  src: url('../assets/fonts/Tajawal-ExtraBold.woff2') format('woff2');
  font-weight: 800;
  font-display: swap;
}
@font-face {
  font-family: 'Tajawal';
  src: url('../assets/fonts/Tajawal-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

/* Cairo - Arabic Body */
@font-face {
  font-family: 'Cairo';
  src: url('../assets/fonts/Cairo-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'Cairo';
  src: url('../assets/fonts/Cairo-Medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
@font-face {
  font-family: 'Cairo';
  src: url('../assets/fonts/Cairo-SemiBold.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: 'Cairo';
  src: url('../assets/fonts/Cairo-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

/* DM Sans - Latin Body */
@font-face {
  font-family: 'DM Sans';
  src: url('../assets/fonts/DMSans-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('../assets/fonts/DMSans-Medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('../assets/fonts/DMSans-SemiBold.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('../assets/fonts/DMSans-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

/* JetBrains Mono */
@font-face {
  font-family: 'JetBrains Mono';
  src: url('../assets/fonts/JetBrainsMono-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'JetBrains Mono';
  src: url('../assets/fonts/JetBrainsMono-Medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
```

## Fallback

If fonts are not available, the CSS uses system font fallbacks:
- Syne → system-ui, sans-serif
- Tajawal → Cairo, system-ui, sans-serif
- Cairo → Tajawal, system-ui, sans-serif
- DM Sans → Inter, system-ui, sans-serif
- JetBrains Mono → Space Mono, monospace

## Performance Notes

- Only WOFF2 format needed (modern browser support > 95%)
- Preload critical fonts in HTML head (already done in index.html)
- Use `font-display: swap` to prevent invisible text
- Subset fonts if possible (Arabic + Latin only) to reduce size