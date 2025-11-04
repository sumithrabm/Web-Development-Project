const fs = require('fs');
const path = require('path');

// Function to add timestamp to filename
function addTimestampToFilename(filename) {
  const timestamp = Date.now();
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  return `${base}.${timestamp}${ext}`;
}

// Function to update index.html with new filenames
function updateIndexHtml(oldName, newName) {
  try {
    const indexPath = path.join(__dirname, '..', 'build', 'index.html');
    console.log(`Updating references in ${indexPath}`);
    console.log(`Replacing ${oldName} with ${newName}`);
    
    let content = fs.readFileSync(indexPath, 'utf8');
    content = content.replace(new RegExp(oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newName);
    fs.writeFileSync(indexPath, content);
  } catch (error) {
    console.error('Error updating index.html:', error);
  }
}

// Process built files
function processBuiltFiles() {
  try {
    const buildPath = path.join(__dirname, '..', 'build');
    const staticPath = path.join(buildPath, 'static');

    // Process JS files
    const jsPath = path.join(staticPath, 'js');
    if (fs.existsSync(jsPath)) {
      console.log('Processing JS files...');
      fs.readdirSync(jsPath).forEach(file => {
        if (file.endsWith('.js') && !file.includes('.map')) {
          try {
            const oldPath = path.join(jsPath, file);
            const newName = addTimestampToFilename(file);
            const newPath = path.join(jsPath, newName);
            
            console.log(`Renaming ${file} to ${newName}`);
            fs.renameSync(oldPath, newPath);
            updateIndexHtml(file, newName);
          } catch (error) {
            console.error(`Error processing JS file ${file}:`, error);
          }
        }
      });
    }

    // Process CSS files
    const cssPath = path.join(staticPath, 'css');
    if (fs.existsSync(cssPath)) {
      console.log('Processing CSS files...');
      fs.readdirSync(cssPath).forEach(file => {
        if (file.endsWith('.css') && !file.includes('.map')) {
          try {
            const oldPath = path.join(cssPath, file);
            const newName = addTimestampToFilename(file);
            const newPath = path.join(cssPath, newName);
            
            console.log(`Renaming ${file} to ${newName}`);
            fs.renameSync(oldPath, newPath);
            updateIndexHtml(file, newName);
          } catch (error) {
            console.error(`Error processing CSS file ${file}:`, error);
          }
        }
      });
    }

    console.log('Build file processing completed successfully!');
  } catch (error) {
    console.error('Error processing build files:', error);
    process.exit(1);
  }
}

// Run the script
console.log('Starting build file processing...');
processBuiltFiles();