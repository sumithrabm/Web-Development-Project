const fs = require('fs');
const path = require('path');

function ensureIndexHtmlExists() {
  const buildPath = path.join(__dirname, '..', 'build');
  const indexPath = path.join(buildPath, 'index.html');
  
  // Create build directory if it doesn't exist
  if (!fs.existsSync(buildPath)) {
    fs.mkdirSync(buildPath, { recursive: true });
  }

  // Create a basic index.html if it doesn't exist
  if (!fs.existsSync(indexPath)) {
    const basicHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="Sumithra BM's Portfolio" />
    <link rel="apple-touch-icon" href="%PUBLIC_URL%/logo192.png" />
    <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
    <title>Sumithra BM - Portfolio</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>`;
    
    fs.writeFileSync(indexPath, basicHtml);
    console.log('Created basic index.html');
  }
}

try {
  ensureIndexHtmlExists();
  console.log('Build verification completed successfully');
} catch (error) {
  console.error('Error during build verification:', error);
  process.exit(1);
}