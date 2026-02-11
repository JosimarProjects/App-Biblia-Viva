const sharp = require('sharp');
const path = require('path');

const SOURCE = path.join(__dirname, 'src', 'icoen.png');
const ASSETS = path.join(__dirname, 'assets');

async function run() {
  const img = sharp(SOURCE);
  const meta = await img.metadata();
  console.log(`Source: ${meta.width}x${meta.height}`);

  // App icon (1024x1024)
  console.log('Creating icon.png...');
  await sharp(SOURCE)
    .resize(1024, 1024, { fit: 'cover' })
    .png()
    .toFile(path.join(ASSETS, 'icon.png'));

  // Adaptive icon foreground (1024x1024) - same image, Android will mask it
  console.log('Creating adaptive-icon.png...');
  await sharp(SOURCE)
    .resize(1024, 1024, { fit: 'cover' })
    .png()
    .toFile(path.join(ASSETS, 'adaptive-icon.png'));

  // Favicon (48x48)
  console.log('Creating favicon.png...');
  await sharp(SOURCE)
    .resize(48, 48, { fit: 'cover' })
    .png()
    .toFile(path.join(ASSETS, 'favicon.png'));

  // Splash icon - the icon centered on dark blue background
  console.log('Creating splash-icon.png...');
  const iconBuf = await sharp(SOURCE)
    .resize(480, 480, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 1284,
      height: 2778,
      channels: 4,
      background: { r: 27, g: 58, b: 75, alpha: 255 }, // #1B3A4B
    }
  })
    .composite([{ input: iconBuf, gravity: 'centre' }])
    .png()
    .toFile(path.join(ASSETS, 'splash-icon.png'));

  console.log('All done!');
}

run().catch(console.error);
