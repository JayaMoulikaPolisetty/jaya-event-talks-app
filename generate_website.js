const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');
const talksDataPath = path.join(__dirname, 'talks.json');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// 1. Read source files
const htmlTemplate = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
const cssContent = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf8');
const jsContent = fs.readFileSync(path.join(srcDir, 'script.js'), 'utf8');
const talksData = fs.readFileSync(talksDataPath, 'utf8');

// 2. Inject CSS into HTML
const htmlWithCss = htmlTemplate.replace(
    '<!-- Injected CSS will go here -->',
    `<style>
${cssContent}
</style>`
);

// 3. Inject talks data into JavaScript
// We need to replace the placeholder in script.js with actual JSON data
const jsContentWithData = jsContent.replace(
    /const talks = \[[\s\S]*?\]; \/\/ Placeholder, will be replaced by build script/,
    `const talks = ${talksData};`
);


// 4. Inject JavaScript into HTML
const finalHtml = htmlWithCss.replace(
    '<!-- Injected JavaScript will go here -->',
    `<script>
${jsContentWithData}
</script>`
);

// 5. Write the final HTML to dist/index.html
const outputPath = path.join(distDir, 'index.html');
fs.writeFileSync(outputPath, finalHtml, 'utf8');

console.log(`Successfully generated ${outputPath}`);
console.log('You can now serve this file using a simple HTTP server.');
console.log('For example, with Python: cd dist && python3 -m http.server');
