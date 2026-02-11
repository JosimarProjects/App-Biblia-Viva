const sharp = require('sharp');
const path = require('path');

const ASSETS_DIR = path.join(__dirname, 'assets');

// Cross icon with book - golden on dark blue
function createIconSVG(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1B3A4B"/>
      <stop offset="100%" style="stop-color:#0F2634"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#F0D78C"/>
      <stop offset="50%" style="stop-color:#D4A843"/>
      <stop offset="100%" style="stop-color:#B8922F"/>
    </linearGradient>
    <linearGradient id="goldLight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#F5E6B8"/>
      <stop offset="100%" style="stop-color:#D4A843"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background circle -->
  <rect width="512" height="512" rx="110" fill="url(#bg)"/>

  <!-- Decorative circle ring -->
  <circle cx="256" cy="256" r="220" fill="none" stroke="#D4A843" stroke-width="1.5" opacity="0.2"/>
  <circle cx="256" cy="256" r="200" fill="none" stroke="#D4A843" stroke-width="0.8" opacity="0.1"/>

  <!-- Open book -->
  <g filter="glow" transform="translate(256,290)">
    <!-- Left page -->
    <path d="M-10,10 C-10,10 -20,-40 -100,-50 C-100,-50 -100,-50 -100,10 C-100,10 -20,20 -10,60 Z"
          fill="#F5E6B8" opacity="0.9"/>
    <!-- Right page -->
    <path d="M10,10 C10,10 20,-40 100,-50 C100,-50 100,-50 100,10 C100,10 20,20 10,60 Z"
          fill="#EDD9A3" opacity="0.9"/>
    <!-- Book spine -->
    <path d="M-10,10 L0,0 L10,10 L0,65 Z" fill="#D4A843"/>
    <!-- Page lines left -->
    <line x1="-80" y1="-25" x2="-20" y2="-15" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
    <line x1="-85" y1="-10" x2="-20" y2="0" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
    <line x1="-85" y1="5" x2="-20" y2="15" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
    <!-- Page lines right -->
    <line x1="80" y1="-25" x2="20" y2="-15" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
    <line x1="85" y1="-10" x2="20" y2="0" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
    <line x1="85" y1="5" x2="20" y2="15" stroke="#C9983A" stroke-width="1.5" opacity="0.3"/>
  </g>

  <!-- Cross -->
  <g filter="glow">
    <rect x="240" y="80" width="32" height="180" rx="5" fill="url(#gold)"/>
    <rect x="200" y="120" width="112" height="32" rx="5" fill="url(#gold)"/>
    <!-- Cross highlight -->
    <rect x="244" y="84" width="8" height="172" rx="3" fill="#F5E6B8" opacity="0.4"/>
    <rect x="204" y="124" width="104" height="8" rx="3" fill="#F5E6B8" opacity="0.4"/>
  </g>

  <!-- Small decorative dots -->
  <circle cx="256" cy="380" r="3" fill="#D4A843" opacity="0.6"/>
  <circle cx="240" cy="385" r="2" fill="#D4A843" opacity="0.4"/>
  <circle cx="272" cy="385" r="2" fill="#D4A843" opacity="0.4"/>

  <!-- Rays of light from cross top -->
  <line x1="256" y1="75" x2="256" y2="55" stroke="#D4A843" stroke-width="2" opacity="0.3"/>
  <line x1="240" y1="78" x2="230" y2="60" stroke="#D4A843" stroke-width="1.5" opacity="0.2"/>
  <line x1="272" y1="78" x2="282" y2="60" stroke="#D4A843" stroke-width="1.5" opacity="0.2"/>
</svg>`;
}

// Adaptive icon foreground (just the cross + book, no background)
function createAdaptiveIconSVG() {
  return `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#F0D78C"/>
      <stop offset="50%" style="stop-color:#D4A843"/>
      <stop offset="100%" style="stop-color:#B8922F"/>
    </linearGradient>
  </defs>

  <!-- Open book -->
  <g transform="translate(256,300)">
    <path d="M-10,10 C-10,10 -20,-40 -100,-50 C-100,-50 -100,-50 -100,10 C-100,10 -20,20 -10,60 Z"
          fill="#F5E6B8" opacity="0.9"/>
    <path d="M10,10 C10,10 20,-40 100,-50 C100,-50 100,-50 100,10 C100,10 20,20 10,60 Z"
          fill="#EDD9A3" opacity="0.9"/>
    <path d="M-10,10 L0,0 L10,10 L0,65 Z" fill="#D4A843"/>
  </g>

  <!-- Cross -->
  <rect x="240" y="90" width="32" height="180" rx="5" fill="url(#gold)"/>
  <rect x="200" y="130" width="112" height="32" rx="5" fill="url(#gold)"/>
  <rect x="244" y="94" width="8" height="172" rx="3" fill="#F5E6B8" opacity="0.4"/>
  <rect x="204" y="134" width="104" height="8" rx="3" fill="#F5E6B8" opacity="0.4"/>
</svg>`;
}

// Splash icon
function createSplashSVG() {
  return `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#F0D78C"/>
      <stop offset="50%" style="stop-color:#D4A843"/>
      <stop offset="100%" style="stop-color:#B8922F"/>
    </linearGradient>
  </defs>

  <!-- Open book -->
  <g transform="translate(256,280)">
    <path d="M-10,10 C-10,10 -20,-50 -120,-60 C-120,-60 -120,-60 -120,10 C-120,10 -20,25 -10,70 Z"
          fill="#F5E6B8" opacity="0.9"/>
    <path d="M10,10 C10,10 20,-50 120,-60 C120,-60 120,-60 120,10 C120,10 20,25 10,70 Z"
          fill="#EDD9A3" opacity="0.9"/>
    <path d="M-10,10 L0,-2 L10,10 L0,75 Z" fill="#D4A843"/>
    <line x1="-100" y1="-30" x2="-25" y2="-18" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="-105" y1="-10" x2="-25" y2="2" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="100" y1="-30" x2="25" y2="-18" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="105" y1="-10" x2="25" y2="2" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
  </g>

  <!-- Cross -->
  <rect x="236" y="60" width="40" height="210" rx="6" fill="url(#gold)"/>
  <rect x="190" y="106" width="132" height="40" rx="6" fill="url(#gold)"/>
  <rect x="241" y="65" width="10" height="200" rx="4" fill="#F5E6B8" opacity="0.4"/>
  <rect x="195" y="111" width="122" height="10" rx="4" fill="#F5E6B8" opacity="0.4"/>

  <!-- Light rays -->
  <line x1="256" y1="50" x2="256" y2="20" stroke="#D4A843" stroke-width="3" opacity="0.4"/>
  <line x1="236" y1="55" x2="220" y2="28" stroke="#D4A843" stroke-width="2" opacity="0.25"/>
  <line x1="276" y1="55" x2="292" y2="28" stroke="#D4A843" stroke-width="2" opacity="0.25"/>
  <line x1="210" y1="70" x2="190" y2="50" stroke="#D4A843" stroke-width="1.5" opacity="0.15"/>
  <line x1="302" y1="70" x2="322" y2="50" stroke="#D4A843" stroke-width="1.5" opacity="0.15"/>

  <!-- Dots -->
  <circle cx="256" cy="400" r="4" fill="#D4A843" opacity="0.5"/>
  <circle cx="236" cy="408" r="2.5" fill="#D4A843" opacity="0.3"/>
  <circle cx="276" cy="408" r="2.5" fill="#D4A843" opacity="0.3"/>
</svg>`;
}

async function generate() {
  console.log('Generating app icon (1024x1024)...');
  await sharp(Buffer.from(createIconSVG(512)))
    .resize(1024, 1024)
    .png()
    .toFile(path.join(ASSETS_DIR, 'icon.png'));

  console.log('Generating adaptive icon foreground...');
  await sharp(Buffer.from(createAdaptiveIconSVG()))
    .resize(1024, 1024)
    .png()
    .toFile(path.join(ASSETS_DIR, 'adaptive-icon.png'));

  console.log('Generating splash icon...');
  await sharp(Buffer.from(createSplashSVG()))
    .resize(512, 512)
    .png()
    .toFile(path.join(ASSETS_DIR, 'splash-icon.png'));

  console.log('Generating favicon...');
  await sharp(Buffer.from(createIconSVG(32)))
    .resize(48, 48)
    .png()
    .toFile(path.join(ASSETS_DIR, 'favicon.png'));

  console.log('All assets generated!');
}

generate().catch(console.error);
