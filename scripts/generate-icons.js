/**
 * App Icon Generator for SipTrack
 * Generates app icons and splash screens for iOS and Android
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// SipTrack brand colors
const BACKGROUND = '#0F0E0E';
const PRIMARY = '#D4A04D';
const PRIMARY_DARK = 'rgba(212, 160, 77, 0.2)';

// App Icon SVG (1024x1024)
const appIconSVG = `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <rect width="1024" height="1024" fill="${BACKGROUND}" rx="230"/>
  
  <!-- Icon background circle -->
  <circle cx="512" cy="400" r="200" fill="rgba(212, 160, 77, 0.2)"/>
  
  <!-- Wine glass icon -->
  <g transform="translate(512, 400)" fill="${PRIMARY}">
    <!-- Glass bowl -->
    <path d="M-80,-110 L-68,44 Q-68,88 0,88 Q68,88 68,44 L80,-110 Z" fill="none" stroke="${PRIMARY}" stroke-width="14"/>
    <!-- Wine liquid -->
    <path d="M-62,-22 L-56,38 Q-56,72 0,72 Q56,72 56,38 L62,-22 Q0,0 -62,-22 Z" fill="${PRIMARY}" opacity="0.7"/>
    <!-- Stem -->
    <rect x="-9" y="88" width="18" height="66" fill="${PRIMARY}"/>
    <!-- Base -->
    <ellipse cx="0" cy="160" rx="56" ry="13" fill="${PRIMARY}"/>
  </g>
  
  <!-- App name -->
  <text x="512" y="720" text-anchor="middle" font-family="Georgia, Times, serif" font-size="130" font-weight="bold" fill="white">SipTrack</text>
  
  <!-- Tagline -->
  <text x="512" y="820" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="52" fill="#8E8E8E">Track mindfully</text>
</svg>`;

// Adaptive Icon Foreground SVG (centered, for Android - with safe zone consideration)
const adaptiveIconSVG = `<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <!-- Icon background circle -->
  <circle cx="512" cy="512" r="200" fill="rgba(212, 160, 77, 0.2)"/>
  
  <!-- Wine glass icon -->
  <g transform="translate(512, 512)" fill="${PRIMARY}">
    <!-- Glass bowl -->
    <path d="M-80,-110 L-68,44 Q-68,88 0,88 Q68,88 68,44 L80,-110 Z" fill="none" stroke="${PRIMARY}" stroke-width="14"/>
    <!-- Wine liquid -->
    <path d="M-62,-22 L-56,38 Q-56,72 0,72 Q56,72 56,38 L62,-22 Q0,0 -62,-22 Z" fill="${PRIMARY}" opacity="0.7"/>
    <!-- Stem -->
    <rect x="-9" y="88" width="18" height="66" fill="${PRIMARY}"/>
    <!-- Base -->
    <ellipse cx="0" cy="160" rx="56" ry="13" fill="${PRIMARY}"/>
  </g>
</svg>`;

// Splash Screen SVG
const splashSVG = `<svg width="1284" height="2778" viewBox="0 0 1284 2778" xmlns="http://www.w3.org/2000/svg">
  <rect width="1284" height="2778" fill="${BACKGROUND}"/>
  
  <!-- Centered icon -->
  <g transform="translate(642, 1200)">
    <!-- Icon background circle -->
    <circle cx="0" cy="0" r="140" fill="rgba(212, 160, 77, 0.2)"/>
    
    <!-- Wine glass icon -->
    <g fill="${PRIMARY}">
      <!-- Glass bowl -->
      <path d="M-56,-77 L-48,31 Q-48,62 0,62 Q48,62 48,31 L56,-77 Z" fill="none" stroke="${PRIMARY}" stroke-width="10"/>
      <!-- Wine liquid -->
      <path d="M-43,-15 L-39,27 Q-39,50 0,50 Q39,50 39,27 L43,-15 Q0,0 -43,-15 Z" fill="${PRIMARY}" opacity="0.7"/>
      <!-- Stem -->
      <rect x="-6" y="62" width="12" height="46" fill="${PRIMARY}"/>
      <!-- Base -->
      <ellipse cx="0" cy="112" rx="39" ry="9" fill="${PRIMARY}"/>
    </g>
  </g>
  
  <!-- App name -->
  <text x="642" y="1480" text-anchor="middle" font-family="Georgia, Times, serif" font-size="90" font-weight="bold" fill="white">SipTrack</text>
  
  <!-- Tagline -->
  <text x="642" y="1560" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="36" fill="#8E8E8E">Track your drinks mindfully</text>
</svg>`;

// Splash icon only (for Expo's splash-icon.png)
const splashIconSVG = `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <!-- Icon background circle -->
  <circle cx="100" cy="100" r="80" fill="rgba(212, 160, 77, 0.2)"/>
  
  <!-- Wine glass icon -->
  <g transform="translate(100, 100)" fill="${PRIMARY}">
    <!-- Glass bowl -->
    <path d="M-32,-44 L-27,18 Q-27,35 0,35 Q27,35 27,18 L32,-44 Z" fill="none" stroke="${PRIMARY}" stroke-width="5"/>
    <!-- Wine liquid -->
    <path d="M-25,-9 L-22,15 Q-22,29 0,29 Q22,29 22,15 L25,-9 Q0,0 -25,-9 Z" fill="${PRIMARY}" opacity="0.7"/>
    <!-- Stem -->
    <rect x="-4" y="35" width="8" height="26" fill="${PRIMARY}"/>
    <!-- Base -->
    <ellipse cx="0" cy="64" rx="22" ry="5" fill="${PRIMARY}"/>
  </g>
</svg>`;

async function generateIcons() {
  const assetsDir = path.join(__dirname, '..', 'assets');
  
  // Ensure assets directory exists
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  console.log('🎨 Generating SipTrack app icons...\n');

  try {
    // Generate main app icon (1024x1024)
    await sharp(Buffer.from(appIconSVG))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, 'icon.png'));
    console.log('✅ icon.png (1024x1024)');

    // Generate adaptive icon for Android (1024x1024)
    await sharp(Buffer.from(adaptiveIconSVG))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, 'adaptive-icon.png'));
    console.log('✅ adaptive-icon.png (1024x1024)');

    // Generate splash screen (1284x2778)
    await sharp(Buffer.from(splashSVG))
      .resize(1284, 2778)
      .png()
      .toFile(path.join(assetsDir, 'splash.png'));
    console.log('✅ splash.png (1284x2778)');

    // Generate splash icon (200x200)
    await sharp(Buffer.from(splashIconSVG))
      .resize(200, 200)
      .png()
      .toFile(path.join(assetsDir, 'splash-icon.png'));
    console.log('✅ splash-icon.png (200x200)');

    // Generate favicon (48x48)
    await sharp(Buffer.from(appIconSVG))
      .resize(48, 48)
      .png()
      .toFile(path.join(assetsDir, 'favicon.png'));
    console.log('✅ favicon.png (48x48)');

    console.log('\n🎉 All icons generated successfully!');
    console.log('\nYour app is ready for App Store submission.');
    
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();
