const fs = require('fs');
const path = require('path');

function requireDir(dir) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function build() {
    const rootDir = __dirname;
    const srcDir = path.join(rootDir, 'src');
    const uiDir = path.join(srcDir, 'ui');
    const toolsDir = path.join(srcDir, 'tools');
    
    requireDir(srcDir);
    requireDir(uiDir);
    requireDir(toolsDir);
    
    const htmlPath = path.join(srcDir, 'index.html');
    const cssPath = path.join(srcDir, 'styles.css');
    const toolsBaseCssPath = path.join(srcDir, 'styles', 'tools-base.css');
    const appJsPath = path.join(srcDir, 'app.js');
    const utilsPath = path.join(srcDir, 'utils', 'common.js');
    
    if(!fs.existsSync(htmlPath)) {
        console.error("Missing index.html");
        return;
    }

    let html = fs.readFileSync(htmlPath, 'utf8');
    let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';
    if (fs.existsSync(toolsBaseCssPath)) {
        css += '\n\n/* --- CSS: tools-base.css --- */\n' + fs.readFileSync(toolsBaseCssPath, 'utf8');
    }
    
    let js = fs.existsSync(appJsPath) ? fs.readFileSync(appJsPath, 'utf8') + '\n\n' : '';
    if (fs.existsSync(utilsPath)) {
        js += '// --- UTILS: common.js ---\n' + fs.readFileSync(utilsPath, 'utf8') + '\n\n';
    }
    
    if (fs.existsSync(uiDir)) {
        const uiFiles = fs.readdirSync(uiDir).filter(f => f.endsWith('.js'));
        for (const f of uiFiles) {
            js += `// --- UI COMPO: ${f} ---\n`;
            js += fs.readFileSync(path.join(uiDir, f), 'utf8').replace(/\r/g, '') + '\n\n';
        }
    }
    
    if (fs.existsSync(toolsDir)) {
        const tools = fs.readdirSync(toolsDir).filter(f => f.endsWith('.js'));
        for (const tool of tools) {
            js += `// --- TOOL: ${tool} ---\n`;
            js += fs.readFileSync(path.join(toolsDir, tool), 'utf8').replace(/\r/g, '') + '\n\n';
        }
    }
    
    const cssIndex = html.indexOf('/* CSS_INJECT */');
    html = html.substring(0, cssIndex) + css + html.substring(cssIndex + 16);
    
    const jsIndex = html.indexOf('/* JS_INJECT */');
    html = html.substring(0, jsIndex) + js + html.substring(jsIndex + 15);
    
    fs.writeFileSync(path.join(rootDir, 'redacted.html'), html);
    console.log('Build complete -> redacted.html');
}

build();
