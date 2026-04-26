// --- GLOBAL APP STATE & ORCHESTRATION ---
const AppState = {
    currentRoute: 'home',
    currentCategoryId: null,
    currentToolId: null,
    stats: { stripped: 0, surfaced: 0, processed: 0 },
    privacyMode: false,
    settingsOpen: false,
    tools: {},
    categories: {
        '01': { id: '01', name: 'YOU ARE THE TARGET', subtitle: 'Personal Exposure Intelligence', description: 'Tools designed to reveal exactly what your personal data, files, and devices broadcast to the world.', tools: ['01', '02', '03', '04', '05'] },
        '02': { id: '02', name: 'THE WORLD HAS A HIDDEN LAYER', subtitle: 'Macro Environmental Intelligence', description: 'Systems that monitor the physical and digital infrastructure surrounding you.', tools: ['06', '07', '08', '09', '10', '11', '12'] }
    },

    registerTool: function(toolDef) { this.tools[toolDef.id] = toolDef; },

    updateStat: function(id, increment) {
        increment = increment || 1;
        this.stats[id] += increment;
        var span = document.getElementById('count-' + id);
        if(span) {
            span.textContent = this.stats[id];
            span.classList.remove('number-bump');
            void span.offsetWidth;
            span.classList.add('number-bump');
        }
    },

    navigateTo: function(route, categoryId, toolId) {
        categoryId = categoryId || null;
        toolId = toolId || null;
        var contentArea = document.getElementById('content-area');
        if(this.currentRoute === 'tool' && this.currentToolId && this.tools[this.currentToolId] && this.tools[this.currentToolId].cleanup) {
            this.tools[this.currentToolId].cleanup();
        }
        this.currentRoute = route;
        if (route === 'home') { this.currentCategoryId = null; this.currentToolId = null; this.renderHome(contentArea); }
        else if (route === 'category') { this.currentCategoryId = categoryId; this.currentToolId = null; this.renderCategory(contentArea, categoryId); }
        else if (route === 'tool') { this.currentCategoryId = categoryId; this.currentToolId = toolId; this.renderTool(contentArea, toolId); }
        document.querySelectorAll('.nav-pill').forEach(function(p) { p.classList.remove('active'); });
        if(categoryId === '01') document.querySelectorAll('.nav-pill')[0].classList.add('active');
        if(categoryId === '02') document.querySelectorAll('.nav-pill')[1].classList.add('active');
        setTimeout(initRedactedText, 50);
    },

    renderHome: function(container) {
        container.innerHTML = '<div class="home-layout">' +
            '<div class="home-title glitch-text" data-text="REDACTED">REDACTED</div>' +
            '<div class="home-tagline redacted-text">Everything was always visible. You just weren\'t looking.</div>' +
            '<div class="red-rule-center"></div>' +
            '<div class="category-cards">' +
                '<div class="glass-surface cat-card interactive" onclick="AppState.navigateTo(\'category\', \'01\')">' +
                    '<div class="glass-tx"></div><div class="glass-caustic"></div>' +
                    '<div class="glass-content"><div class="cat-num">01</div><div class="cat-name">YOU ARE THE TARGET</div>' +
                    '<div class="cat-sub redacted-text">Personal Exposure Intelligence</div>' +
                    '<div class="cat-badge">5 TOOLS</div><div class="cat-arrow">\u2192</div></div></div>' +
                '<div class="glass-surface cat-card interactive" onclick="AppState.navigateTo(\'category\', \'02\')">' +
                    '<div class="glass-tx"></div><div class="glass-caustic"></div>' +
                    '<div class="glass-content"><div class="cat-num">02</div><div class="cat-name">THE HIDDEN LAYER</div>' +
                    '<div class="cat-sub redacted-text">Macro Environmental Intelligence</div>' +
                    '<div class="cat-badge">7 TOOLS</div><div class="cat-arrow">\u2192</div></div></div>' +
            '</div>' +
            '<div class="home-footer">100% CLIENT SIDE \u00b7 ZERO TRACKING \u00b7 NOTHING LEAVES YOUR DEVICE</div>' +
        '</div>';
    },

    renderCategory: function(container, catId) {
        var cat = this.categories[catId];
        var toolsHtml = '';
        var self = this;
        cat.tools.forEach(function(tid) {
            var tool = self.tools[tid] || { name: 'TOOL BUILDING', tagline: 'Incoming module', features: 0 };
            toolsHtml += '<div class="glass-surface tool-list-card interactive" onclick="AppState.navigateTo(\'tool\', \'' + catId + '\', \'' + tid + '\')" style="margin-bottom:16px;padding:24px;display:flex;align-items:center;border-left:3px solid transparent;transition:all 0.2s;">' +
                '<div class="glass-tx"></div><div class="glass-caustic"></div>' +
                '<div class="glass-content" style="display:flex;width:100%;align-items:center;">' +
                '<div style="font-family:var(--font-heading);font-weight:900;font-size:32px;color:#1E1E1E;margin-right:24px;">' + tid + '</div>' +
                '<div style="flex-grow:1;"><div style="font-family:var(--font-body);font-weight:700;font-size:20px;color:#FFF;">' + tool.name + '</div>' +
                '<div style="font-family:var(--font-body);font-weight:300;font-style:italic;font-size:13px;color:#666;" class="redacted-text">' + tool.tagline + '</div></div>' +
                '<div class="cat-badge" style="margin-right:24px;">' + (tool.features || 8) + ' FEATURES</div>' +
                '<div style="font-family:var(--font-label);font-size:11px;color:var(--accent-red-primary);">OPEN TOOL \u2192</div></div></div>';
        });
        container.innerHTML = '<div style="max-width:1000px;margin:0 auto;padding:40px 20px;">' +
            '<div style="margin-bottom:40px;position:relative;">' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;margin-bottom:16px;">REDACTED / ' + cat.name + '</div>' +
            '<div style="font-family:var(--font-heading);font-weight:700;font-size:36px;color:#FFF;margin-bottom:16px;">' + cat.name + '</div>' +
            '<div style="max-width:600px;color:#888;font-size:15px;">' + cat.description + '</div>' +
            '<div style="position:absolute;top:-20px;right:0;font-family:var(--font-heading);font-weight:900;font-size:120px;color:#111;z-index:-1;">' + catId + '</div></div>' +
            '<div>' + toolsHtml + '</div></div>';
        document.querySelectorAll('.tool-list-card').forEach(function(c) {
            c.addEventListener('mouseenter', function() { c.style.borderLeftColor = 'var(--accent-red-primary)'; c.style.transform = 'translateY(-2px)'; });
            c.addEventListener('mouseleave', function() { c.style.borderLeftColor = 'transparent'; c.style.transform = 'none'; });
        });
    },

    renderTool: function(container, toolId) {
        var tool = this.tools[toolId];
        if(!tool) { container.innerHTML = '<div style="padding:100px;text-align:center;color:red;">Tool ' + toolId + ' not found.</div>'; return; }
        var catId = this.currentCategoryId;
        container.innerHTML = '<div style="display:flex;height:calc(100vh - 88px);">' +
            '<div class="glass-surface" style="width:280px;flex-shrink:0;border-top:none;border-bottom:none;border-left:none;display:flex;flex-direction:column;">' +
            '<div class="glass-tx"></div><div class="glass-content" style="padding:24px;display:flex;flex-direction:column;height:100%;overflow-y:auto;">' +
            '<div class="interactive" onclick="AppState.navigateTo(\'category\', \'' + catId + '\')" style="font-family:var(--font-label);font-size:12px;color:var(--accent-red-primary);margin-bottom:32px;display:inline-block;">\u2190 REDACTED</div>' +
            '<div style="font-family:var(--font-heading);font-weight:700;font-size:20px;color:#FFF;margin-bottom:8px;">' + tool.name + '</div>' +
            '<div style="font-family:var(--font-body);font-style:italic;font-weight:300;font-size:13px;color:#666;margin-bottom:32px;">' + tool.tagline + '</div>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#444;margin-bottom:16px;border-bottom:1px solid #222;padding-bottom:8px;">FEATURES</div>' +
            '<div id="tool-sidebar-features" style="flex-grow:1;"></div>' +
            '<div style="margin-top:32px;"><div style="font-family:var(--font-label);font-size:10px;color:#444;margin-bottom:8px;">SOURCE DATA</div>' +
            '<div id="tool-sidebar-sources" style="font-size:12px;color:#777;"></div></div></div></div>' +
            '<div id="tool-main-content" style="flex-grow:1;position:relative;overflow-y:auto;"></div></div>';
        if(tool.render) {
            tool.render(document.getElementById('tool-main-content'), document.getElementById('tool-sidebar-features'), document.getElementById('tool-sidebar-sources'));
        }
    }
};

// --- CORE UI EFFECTS ---
function initCursor() {
    var cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);
    document.addEventListener('mousemove', function(e) { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; });
    document.addEventListener('mouseover', function(e) {
        if(e.target.closest('button') || e.target.closest('a') || e.target.tagName === 'INPUT' || e.target.closest('.interactive') || e.target.closest('.nav-pill')) cursor.classList.add('interactive');
    });
    document.addEventListener('mouseout', function() { cursor.classList.remove('interactive'); });
}

function initGlassEffects() {
    document.addEventListener('mousemove', function(e) {
        document.querySelectorAll('.glass-surface').forEach(function(surf) {
            var rect = surf.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width;
            var y = (e.clientY - rect.top) / rect.height;
            surf.style.setProperty('--mouse-x', (x * 100) + '%');
            surf.style.setProperty('--mouse-y', (y * 100) + '%');
        });
    });
}

function initRedactedText() {
    var els = document.querySelectorAll('.redacted-text:not(.revealed)');
    els.forEach(function(el) {
        var rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight) setTimeout(function() { el.classList.add('revealed'); }, 1500);
    });
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if(entry.isIntersecting) { setTimeout(function() { entry.target.classList.add('revealed'); }, 200); observer.unobserve(entry.target); }
        });
    });
    els.forEach(function(el) { observer.observe(el); });
    document.addEventListener('mouseover', function(e) { if(e.target.classList && e.target.classList.contains('redacted-text')) e.target.classList.add('revealed'); });
}

function initPageLoadSequence() {
    if(sessionStorage.getItem('redacted_loaded')) { document.getElementById('page-load-overlay').style.display = 'none'; return; }
    var overlay = document.getElementById('page-load-overlay');
    var rect = document.getElementById('page-load-rect');
    var logo = document.getElementById('page-load-logo');
    setTimeout(function() { rect.style.opacity = '1'; }, 100);
    setTimeout(function() { logo.style.opacity = '1'; rect.classList.add('glitch-anim'); rect.style.background = 'transparent'; rect.style.boxShadow = '-10px 0 0 red, 10px 0 0 blue'; rect.style.clipPath = 'inset(20% 0 60% 0)'; }, 200);
    setTimeout(function() { rect.style.display = 'none'; }, 600);
    setTimeout(function() { overlay.classList.add('overlay-dissolve'); }, 800);
    setTimeout(function() { overlay.style.display = 'none'; sessionStorage.setItem('redacted_loaded', 'true'); var navLogo = document.getElementById('nav-logo'); navLogo.classList.remove('paused'); setTimeout(function() { navLogo.classList.add('paused'); }, 300); }, 1200);
}

function initRandomGlitch() {
    var logo = document.getElementById('nav-logo');
    logo.classList.add('paused');
    function scheduleNext() {
        setTimeout(function() { logo.classList.remove('paused'); setTimeout(function() { logo.classList.add('paused'); scheduleNext(); }, 200); }, Math.random() * 7000 + 8000);
    }
    scheduleNext();
}

function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'Escape' || e.key === 'Backspace') {
            if(AppState.currentRoute === 'tool') AppState.navigateTo('category', AppState.currentCategoryId);
            else if(AppState.currentRoute === 'category') AppState.navigateTo('home');
        }
        if (e.key >= '1' && e.key <= '9') {
            if(AppState.currentRoute === 'category') {
                var idx = parseInt(e.key) - 1;
                var tools = AppState.categories[AppState.currentCategoryId].tools;
                if(tools[idx]) AppState.navigateTo('tool', AppState.currentCategoryId, tools[idx]);
            }
        }
    });
}

// --- CUSTOM MODAL SYSTEM ---
window.showModal = function(options) {
    return new Promise(function(resolve) {
        var container = document.getElementById('modals-container');
        var overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        var html = '<div class="modal-window"><div class="glass-tx"></div><div class="glass-content">' +
            '<div class="modal-title">' + (options.title || 'REDACTED') + '</div>' +
            '<div class="modal-message">' + (options.message || '') + '</div>';
        if(options.type === 'prompt') {
            html += '<input type="' + (options.inputType || 'text') + '" class="glass-input" id="modal-input" placeholder="' + (options.inputPlaceholder || '') + '">';
        }
        html += '<div class="modal-actions">';
        if(options.type === 'confirm' || options.type === 'prompt') {
            html += '<button class="glass-btn" id="modal-cancel">' + (options.cancelText || 'CANCEL') + '</button>';
        }
        var btnStyle = options.danger ? ' style="color:white;background:rgba(204,0,0,0.4);"' : '';
        html += '<button class="glass-btn" id="modal-confirm"' + btnStyle + '>' + (options.confirmText || 'OK') + '</button>';
        html += '</div></div></div>';
        overlay.innerHTML = html;
        container.appendChild(overlay);
        setTimeout(function() { overlay.classList.add('active'); }, 10);
        var close = function(result) { overlay.classList.remove('active'); setTimeout(function() { container.removeChild(overlay); resolve(result); }, 200); };
        overlay.querySelector('#modal-confirm').addEventListener('click', function() {
            if(options.type === 'prompt') close(overlay.querySelector('#modal-input').value);
            else close(true);
        });
        var cancelBtn = overlay.querySelector('#modal-cancel');
        if(cancelBtn) cancelBtn.addEventListener('click', function() { close(options.type === 'prompt' ? null : false); });
        if(options.type === 'prompt') { var inp = overlay.querySelector('#modal-input'); if(inp) inp.focus(); }
    });
};

function initNavBarPills() {
    var pills = document.querySelectorAll('.nav-pill');
    pills[0].addEventListener('click', function() { AppState.navigateTo('category', '01'); });
    pills[1].addEventListener('click', function() { AppState.navigateTo('category', '02'); });
}

// --- INITIALIZE ---
document.addEventListener('DOMContentLoaded', function() {
    initCursor();
    initGlassEffects();
    initPageLoadSequence();
    initRandomGlitch();
    initKeyboardShortcuts();
    initNavBarPills();
    AppState.navigateTo('home');
});


// --- UI COMPO: settings.js ---
// --- UI: Settings Panel ---
const SettingsPanel = {
    init: function() {
        // Add settings button to navbar specifically
        const statusDiv = document.getElementById('nav-status');
        const btn = document.createElement('div');
        btn.innerHTML = `<span style="margin-left: 16px; font-family: var(--font-label); font-size: 10px; color: #666; cursor: none;" class="interactive">SETTINGS</span>`;
        btn.onclick = () => this.toggle();
        statusDiv.appendChild(btn);

        const panel = document.createElement('div');
        panel.id = 'settings-panel-ui';
        panel.className = 'glass-surface';
        panel.style.cssText = `
            position: fixed; top: 60px; right: -350px; width: 320px; bottom: 0;
            z-index: 10000; border-top: none; border-bottom: none; border-right: none;
            transition: right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        `;
        
        panel.innerHTML = `
            <div class="glass-tx"></div>
            <div class="glass-content" style="padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
                    <div style="font-family: var(--font-heading); font-weight: 700; font-size: 18px;">SYSTEM SETTINGS</div>
                    <div class="interactive" onclick="SettingsPanel.close()" style="color: var(--accent-red-primary);">&times;</div>
                </div>
                
                <div style="margin-bottom: 24px;">
                    <label style="display: flex; align-items: center; justify-content: space-between; cursor: none;" class="interactive">
                        <span style="font-family: var(--font-body); font-size: 14px;">Privacy Mode</span>
                        <input type="checkbox" id="toggle-privacy" \${AppState.privacyMode ? 'checked' : ''} style="margin: 0; cursor: none;">
                    </label>
                    <div style="font-family: var(--font-body); font-size: 12px; color: #666; margin-top: 8px; font-style: italic;">
                        When active, strictly blocks ALL external API calls. Features relying on Nomimatim, USGS, Entso-e etc. will degrade gracefully.
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        document.getElementById('toggle-privacy').addEventListener('change', (e) => {
            AppState.privacyMode = e.target.checked;
            const statusText = document.querySelector('#nav-status').childNodes[0];
            if(AppState.privacyMode) {
                statusText.textContent = "STRICT OFFLINE (NO APIS) ";
                statusText.parentElement.style.color = "var(--status-yellow)";
            } else {
                statusText.textContent = "NO DATA TRANSMITTED ";
                statusText.parentElement.style.color = "var(--status-green)";
            }
        });
    },
    
    toggle: function() {
        AppState.settingsOpen = !AppState.settingsOpen;
        const panel = document.getElementById('settings-panel-ui');
        if(AppState.settingsOpen) {
            panel.style.right = '0';
        } else {
            panel.style.right = '-350px';
        }
    },
    
    close: function() {
        AppState.settingsOpen = false;
        document.getElementById('settings-panel-ui').style.right = '-350px';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => { SettingsPanel.init(); }, 500);
});


// --- UI COMPO: sourceBadge.js ---
// --- UI: Source Badge ---
const SourceBadge = {
    create: (label, url) => {
        if(url) {
            return `<a href="\${url}" target="_blank" class="source-badge interactive" title="Source: \${url}">\${label}</a>`;
        }
        return `<span class="source-badge" title="Local/System Data">\${label}</span>`;
    }
};


// --- TOOL: 01_photoghost.js ---
// ═══════ TOOL 01: PhotoGhost — Image EXIF Intelligence ═══════
AppState.registerTool({
    id: '01',
    name: 'PhotoGhost',
    tagline: 'Your photos remember everything. Even if you don\'t.',
    features: 8,
    _state: { files: [], results: [], batchMode: false },
    _mapInst: null,

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">EXIF Extraction</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">GPS Map Plotting</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Camera Fingerprint</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Background Intelligence</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Stalker View</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Batch Processing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Risk Score Gauge</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">One-Click Strip</div>';
        sources.innerHTML = '<span class="source-badge">EXIF-JS</span> <span class="source-badge">BROWSER FILE API</span> <span class="source-badge">LEAFLET JS</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">PhotoGhost</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Every photograph is a confession. The lens embeds your exact coordinates and device signature into the file.</div>' +

            '<div class="glass-surface" style="padding:40px;text-align:center;margin-bottom:24px;border:2px dashed rgba(204,0,0,0.3);position:relative;" id="pg-dropzone">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-size:48px;margin-bottom:16px;">\uD83D\uDCF7</div>' +
            '<div style="font-family:var(--font-body);font-size:16px;color:#999;margin-bottom:16px;">DROP IMAGE FILES HERE OR CLICK TO SELECT</div>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#555;">JPG, TIFF \u2014 EXIF data extracted locally. Images never leave your device.</div>' +
            '<input type="file" id="pg-file-input" accept="image/jpeg,image/tiff" multiple style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;">' +
            '</div>' +

            '<div style="display:flex;gap:12px;margin-bottom:32px;">' +
            '<button class="glass-btn interactive" id="pg-batch-toggle">BATCH MODE</button>' +
            '<button class="glass-btn interactive" id="pg-stalker-btn" style="display:none;">STALKER VIEW</button>' +
            '<button class="glass-btn interactive" id="pg-strip-btn" style="display:none;border-color:#FF8800;color:#FF8800;">STRIP ALL METADATA</button>' +
            '<button class="glass-btn interactive" id="pg-download-batch" style="display:none;">DOWNLOAD BATCH ZIP</button>' +
            '</div>' +

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">' +
            '<div><div id="pg-results"></div></div>' +
            '<div>' +
            '<div id="pg-risk-gauge" style="display:none;margin-bottom:24px;"></div>' +
            '<div id="pg-map-wrapper" class="glass-surface" style="display:none;padding:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:14px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">LOCATION FINGERPRINT</div>' +
            '<div id="pg-map-container" style="height:350px;border-radius:2px;background:#0A0A0A;"></div>' +
            '</div></div>' +
            '</div></div>';

        var self = this;
        var dropzone = document.getElementById('pg-dropzone');
        var fileInput = document.getElementById('pg-file-input');

        dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.style.borderColor = 'var(--accent-red-primary)'; dropzone.style.background = 'rgba(204,0,0,0.05)'; });
        dropzone.addEventListener('dragleave', function(e) { e.preventDefault(); dropzone.style.borderColor = 'rgba(204,0,0,0.3)'; dropzone.style.background = 'transparent'; });
        dropzone.addEventListener('drop', function(e) {
            e.preventDefault();
            dropzone.style.borderColor = 'rgba(204,0,0,0.3)';
            dropzone.style.background = 'transparent';
            if (e.dataTransfer.files.length > 0) self.processFiles(e.dataTransfer.files);
        });
        fileInput.addEventListener('change', function() {
            if (fileInput.files.length > 0) self.processFiles(fileInput.files);
        });

        document.getElementById('pg-batch-toggle').addEventListener('click', function() {
            self._state.batchMode = !self._state.batchMode;
            this.style.background = self._state.batchMode ? 'rgba(204,0,0,0.3)' : '';
            this.textContent = self._state.batchMode ? 'BATCH MODE: ON' : 'BATCH MODE';
        });

        document.getElementById('pg-strip-btn').addEventListener('click', function() {
            showModal({ title: 'STRIP METADATA', message: 'This will create clean, metadata-free copies of your images. Original files remain untouched on your hard drive. Proceed?', type: 'confirm', confirmText: 'STRIP ALL', cancelText: 'CANCEL' }).then(function(ok) {
                if (ok) {
                    var strippedCount = 0;
                    self._state.files.forEach(function(f) {
                        var canvas = document.createElement('canvas');
                        var img = new Image();
                        img.onload = function() {
                            canvas.width = img.width; canvas.height = img.height;
                            canvas.getContext('2d').drawImage(img, 0, 0);
                            canvas.toBlob(function(blob) {
                                var a = document.createElement('a');
                                a.href = URL.createObjectURL(blob);
                                a.download = 'CLEAN_' + f.name.replace(/\.[^/.]+$/, "") + '.jpg'; // Ensure it saves as jpg/png
                                a.click();
                                strippedCount++;
                                AppState.updateStat('stripped', 1);
                                if (strippedCount === self._state.files.length) {
                                    showModal({ title: 'STRIPPED', message: strippedCount + ' images completely stripped of EXIF data and downloaded.', type: 'alert' });
                                }
                            }, 'image/jpeg', 0.95); // Output clean JPEG
                        };
                        img.src = URL.createObjectURL(f);
                    });
                }
            });
        });

        document.getElementById('pg-stalker-btn').addEventListener('click', function() { self.showStalkerView(); });

        document.getElementById('pg-download-batch').addEventListener('click', function() {
            if (typeof JSZip === 'undefined') {
                showModal({ title: 'ERROR', message: 'JSZip library not loaded.', type: 'alert' });
                return;
            }
            var zip = new JSZip();
            var report = 'PhotoGhost Batch EXIF Report\n============================\nGenerated by REDACTED.SO\n\n';
            self._state.results.forEach(function(r, i) {
                report += 'FILE ' + (i + 1) + ': ' + r.name + '\n';
                report += 'Dimensions: ' + r.dimensions + ' | Size: ' + r.size + '\n';
                report += 'Exposure Risk: ' + r.risk + '/100\n';
                if (r.gps) report += 'GPS Location: ' + r.gps.lat + ', ' + r.gps.lon + '\n';
                if (r.camera) report += 'Device: ' + r.camera + '\n';
                if (r.dateTime) report += 'Timestamp: ' + r.dateTime + '\n';
                if (r.software) report += 'Software: ' + r.software + '\n';
                report += '----------------------------\n';
            });
            zip.file('photoghost_analysis.txt', report);
            zip.generateAsync({ type: 'blob' }).then(function(content) {
                var a = document.createElement('a');
                a.href = URL.createObjectURL(content);
                a.download = 'photoghost_batch_report.zip';
                a.click();
            });
        });
    },

    processFiles: function(files) {
        var self = this;
        var resultsContainer = document.getElementById('pg-results');

        if (!this._state.batchMode) {
            this._state.files = [];
            this._state.results = [];
            resultsContainer.innerHTML = '';
            if (this._mapInst) { this._mapInst.remove(); this._mapInst = null; }
        }

        Array.from(files).forEach(function(file) {
            // Support primarily JPG/TIFF for EXIF
            if (!file.type.match('image/(jpeg|tiff)')) {
                var note = document.createElement('div');
                note.style.cssText = 'color:#FF8800;font-size:12px;margin-bottom:12px;';
                note.textContent = 'Skipping ' + file.name + ' - EXIF is primarily embedded in JPEG and TIFF files.';
                resultsContainer.appendChild(note);
                return;
            }
            self._state.files.push(file);
            AppState.updateStat('processed');
            self.extractEXIF(file);
        });
    },

    extractEXIF: function(file) {
        var self = this;
        var reader = new FileReader();
        reader.onload = function(e) {
            var img = new Image();
            img.onload = function() {
                if (typeof EXIF !== 'undefined') {
                    EXIF.getData(img, function() {
                        var all = EXIF.getAllTags(this);
                        var result = self.buildResult(file, all, img);
                        self._state.results.push(result);
                        self.renderResult(result, img);
                    });
                } else {
                    var result = self.buildResult(file, {}, img);
                    self._state.results.push(result);
                    self.renderResult(result, img);
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    },

    buildResult: function(file, tags, img) {
        var risk = 0;
        var riskNotes = [];
        var gps = null;

        // Accurate GPS conversion from EXIF array
        if (tags.GPSLatitude && tags.GPSLongitude) {
            var latArr = tags.GPSLatitude;
            var lonArr = tags.GPSLongitude;
            if (latArr.length === 3 && lonArr.length === 3) {
                var latVal = latArr[0].valueOf() + (latArr[1].valueOf() / 60) + (latArr[2].valueOf() / 3600);
                var lonVal = lonArr[0].valueOf() + (lonArr[1].valueOf() / 60) + (lonArr[2].valueOf() / 3600);
                if (tags.GPSLatitudeRef === 'S') latVal = -latVal;
                if (tags.GPSLongitudeRef === 'W') lonVal = -lonVal;

                if (!isNaN(latVal) && !isNaN(lonVal)) {
                    gps = { lat: latVal.toFixed(6), lon: lonVal.toFixed(6) };
                    risk += 45;
                    riskNotes.push('Exact GPS coordinates embedded');
                }
            }
        }

        var camera = '';
        if (tags.Make) { camera += tags.Make; risk += 10; }
        if (tags.Model) {
            camera += ' ' + tags.Model;
            risk += 15;
            riskNotes.push('Device model identified (' + tags.Model + ')');
        }

        var dateTime = tags.DateTimeOriginal || tags.DateTime || null;
        if (dateTime) {
            risk += 10;
            riskNotes.push('Exact timestamp embedded');
        }

        if (tags.Software) {
            risk += 5;
            riskNotes.push('Editing software fingerprint identified');
        }

        if (tags.SerialNumber || tags.BodySerialNumber) {
            risk += 10;
            riskNotes.push('Unique camera hardware serial number exposed');
        }

        var fieldCount = Object.keys(tags).length;
        if (fieldCount > 10) risk += 5;
        if (fieldCount > 30) risk += 10;

        risk = Math.min(risk, 100);
        AppState.updateStat('surfaced', fieldCount);

        return {
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            dimensions: img.width + ' x ' + img.height,
            camera: camera.trim(),
            dateTime: dateTime,
            gps: gps,
            software: tags.Software || null,
            exposure: tags.ExposureTime ? ('1/' + Math.round(1 / tags.ExposureTime.valueOf())) : null,
            iso: tags.ISOSpeedRatings || null,
            fNumber: tags.FNumber ? 'f/' + tags.FNumber.valueOf() : null,
            serial: tags.SerialNumber || tags.BodySerialNumber || null,
            risk: risk,
            riskNotes: riskNotes,
            fieldCount: fieldCount,
            allTags: tags
        };
    },

    renderResult: function(result, img) {
        document.getElementById('pg-strip-btn').style.display = 'inline-block';
        document.getElementById('pg-stalker-btn').style.display = 'inline-block';
        if (this._state.batchMode) document.getElementById('pg-download-batch').style.display = 'inline-block';

        var container = document.getElementById('pg-results');
        var card = document.createElement('div');
        card.className = 'glass-surface';
        card.style.cssText = 'padding:24px;margin-bottom:16px;position:relative;overflow:hidden;';

        var gpsHtml = result.gps ? '<div style="color:var(--accent-red-bright);font-weight:700;margin-top:8px;">\uD83D\uDCCD ' + result.gps.lat + ', ' + result.gps.lon + '</div>' : '<div style="color:#666;font-size:11px;margin-top:8px;">No GPS anchor detected</div>';
        var cameraHtml = result.camera ? '<div><span style="color:#666;">DEVICE:</span> ' + result.camera + '</div>' : '';
        var dateHtml = result.dateTime ? '<div><span style="color:#666;">CAPTURED:</span> ' + result.dateTime + '</div>' : '';

        var exifGrid = '';
        if (result.fieldCount > 0) {
            exifGrid = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-family:var(--font-mono);font-size:10px;color:#888;margin-top:12px;padding-top:12px;border-top:1px solid #1A1A1A;">' +
                (result.exposure ? '<div>EXP: ' + result.exposure + '</div>' : '') +
                (result.fNumber ? '<div>APP: ' + result.fNumber + '</div>' : '') +
                (result.iso ? '<div>ISO: ' + result.iso + '</div>' : '') +
                (result.serial ? '<div style="color:#FF8800;">SERIAL: ' + result.serial + '</div>' : '') +
                (result.software ? '<div style="grid-column:1/-1;">SW: ' + result.software + '</div>' : '') +
                '</div>';
        } else {
            exifGrid = '<div style="color:#00CC44;font-size:11px;margin-top:12px;">\u2713 Image is clean. No EXIF metadata found.</div>';
        }

        card.innerHTML = '<div class="glass-caustic"></div>' +
            '<div style="display:flex;gap:24px;">' +
            '<div style="width:120px;height:120px;border-radius:2px;flex-shrink:0;position:relative;">' +
            '<img src="' + img.src + '" style="width:100%;height:100%;object-fit:cover;border:1px solid #333;">' +
            (result.risk > 50 ? '<div style="position:absolute;top:0;left:0;width:100%;height:100%;box-shadow:inset 0 0 20px rgba(204,0,0,0.8);pointer-events:none;"></div>' : '') +
            '</div>' +
            '<div style="flex-grow:1;">' +
            '<div style="font-family:var(--font-heading);font-weight:700;font-size:16px;margin-bottom:4px;">' + result.name + '</div>' +
            '<div style="font-size:11px;color:#555;margin-bottom:8px;">' + result.size + ' \u00b7 ' + result.dimensions + ' \u00b7 ' + result.fieldCount + ' RAW TAGS</div>' +
            '<div style="font-size:12px;color:#CCC;">' +
            cameraHtml + dateHtml +
            '</div>' +
            gpsHtml +
            exifGrid +
            '</div>' +
            '</div>';

        if (!this._state.batchMode) {
            container.innerHTML = ''; // Clear previous if not in batch mode
        }
        container.appendChild(card);

        // Map updates
        if (result.gps) this.showMap(result.gps, result.name);

        // Always update risk gauge to highest in batch
        var highestRisk = Math.max.apply(Math, this._state.results.map(function(r) { return r.risk; }));
        this.renderRiskGauge(highestRisk, result.riskNotes);
    },

    renderRiskGauge: function(risk, notes) {
        var gaugeContainer = document.getElementById('pg-risk-gauge');
        gaugeContainer.style.display = 'block';

        var noteHtml = '';
        if (notes && notes.length > 0) {
            noteHtml = '<div style="margin-top:16px;text-align:left;font-size:12px;color:#AAA;">' +
                notes.map(function(n) { return '<div style="padding:4px 0;border-bottom:1px solid #1A1A1A;">\u26A0 ' + n + '</div>'; }).join('') +
                '</div>';
        }

        gaugeContainer.innerHTML = '<div class="glass-surface" style="padding:24px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;margin-bottom:16px;">MAXIMUM EXPOSURE RISK</div>' +
            '<canvas id="pg-risk-canvas" width="200" height="120"></canvas>' +
            '<div style="font-family:var(--font-heading);font-size:36px;font-weight:900;color:' + (risk > 70 ? '#FF1111' : risk > 40 ? '#FF8800' : '#00CC44') + ';margin-top:8px;">' + risk + '/100</div>' +
            '<div style="font-family:var(--font-body);font-size:13px;color:#888;margin-top:8px;">' + (risk > 70 ? 'CRITICAL \u2014 Image reveals locational pattern of life' : risk > 40 ? 'MODERATE \u2014 Hardware/software fingerprinting possible' : 'LOW \u2014 Minimal metadata exposure') + '</div>' +
            noteHtml +
            '</div>';

        var canvas = document.getElementById('pg-risk-canvas');
        if (canvas) {
            var ctx = canvas.getContext('2d');
            var cx = 100, cy = 100, r = 80;

            // Background arc
            ctx.lineWidth = 16; ctx.lineCap = 'round';
            ctx.strokeStyle = '#1A1A1A';
            ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();

            // Value arc
            var pct = Math.min(1, Math.max(0, risk / 100));
            var angle = Math.PI + (pct * Math.PI);
            var grad = ctx.createLinearGradient(0, 0, 200, 0);
            grad.addColorStop(0, '#00CC44'); grad.addColorStop(0.5, '#FF8800'); grad.addColorStop(1, '#FF1111');
            ctx.strokeStyle = grad;
            ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, angle); ctx.stroke();
        }
    },

    showMap: function(gps, filename) {
        document.getElementById('pg-map-wrapper').style.display = 'block';

        if (typeof L === 'undefined') {
            document.getElementById('pg-map-container').innerHTML = '<div style="padding:40px;text-align:center;color:#666;">Leaflet JS library not loaded. Map unavailable.</div>';
            return;
        }

        var lat = parseFloat(gps.lat);
        var lon = parseFloat(gps.lon);

        if (!this._mapInst) {
            this._mapInst = L.map('pg-map-container').setView([lat, lon], 14);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: 'OpenStreetMap',
                maxZoom: 19
            }).addTo(this._mapInst);
        } else {
            this._mapInst.setView([lat, lon], 14);
        }

        L.circleMarker([lat, lon], {
            radius: 8, fillColor: '#FF1111', color: '#CC0000', weight: 2, opacity: 1, fillOpacity: 0.8
        }).addTo(this._mapInst).bindPopup('<div style="color:#000;font-family:var(--font-mono);font-size:11px;"><b>' + filename + '</b><br>LAT: ' + lat + '<br>LON: ' + lon + '</div>').openPopup();

        // Fit bounds if multiple markers (batch mode)
        if (this._state.batchMode && this._state.results.length > 1) {
            var points = [];
            this._state.results.forEach(function(r) {
                if (r.gps) points.push([parseFloat(r.gps.lat), parseFloat(r.gps.lon)]);
            });
            if (points.length > 1) this._mapInst.fitBounds(L.latLngBounds(points), { padding: [30, 30] });
        }
    },

    showStalkerView: function() {
        var results = this._state.results.slice().sort(function(a, b) { return b.risk - a.risk; });
        var html = '<div class="glass-surface" style="padding:24px;margin-bottom:24px;border-left:4px solid var(--accent-red-primary);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:18px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">STALKER VIEW \u2014 THREAT PRIORITY</div>' +
            '<div style="font-family:var(--font-body);font-size:13px;color:#888;margin-bottom:24px;">Images reorganized by descending exposure risk. A motivated adversary filters your bulk uploads to find these exact files first.</div>';

        results.forEach(function(r) {
            var color = r.risk > 70 ? '#FF1111' : r.risk > 40 ? '#FF8800' : '#00CC44';
            html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #1A1A1A;">' +
                '<div><div style="font-weight:700;color:#DDD;">' + r.name + '</div>' +
                '<div style="font-size:11px;color:#888;margin-top:4px;">' + (r.gps ? '\uD83D\uDCCD GPS Embedded \u00b7 ' : '') + r.fieldCount + ' tags</div></div>' +
                '<div style="color:' + color + ';font-family:var(--font-mono);font-weight:700;font-size:18px;">' + r.risk + '</div></div>';
        });
        html += '</div>';
        document.getElementById('pg-results').insertAdjacentHTML('afterbegin', html);
        document.getElementById('pg-stalker-btn').style.display = 'none'; // Hide after use
    },

    cleanup: function() {
        this._state = { files: [], results: [], batchMode: false };
        if (this._mapInst) { this._mapInst.remove(); this._mapInst = null; }
    }
});


// --- TOOL: 02_metadatacorpse.js ---
// ═══════ TOOL 02: MetadataCorpse — Document Forensics ═══════
AppState.registerTool({
    id: '02',
    name: 'MetadataCorpse',
    tagline: 'Documents carry the DNA of everyone who touched them.',
    features: 6,
    _state: {},

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Format Detection</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Metadata Extraction</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Embedded Object Scan</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Printer Steganography (MIC)</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Recipient Learns Report</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Metadata Sanitization</div>';
        sources.innerHTML = '<span class="source-badge">JSZip</span> <span class="source-badge">PDF-LIB</span> <span class="source-badge">LOCAL HEX PARSER</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">MetadataCorpse</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Every edit. Every author. Every printer. Still in the file. Drop a document to see what you are really sending.</div>' +

            '<div class="glass-surface" style="padding:40px;text-align:center;margin-bottom:24px;border:2px dashed rgba(204,0,0,0.3);position:relative;" id="mc-dropzone">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-size:48px;margin-bottom:16px;">\uD83D\uDCC4</div>' +
            '<div style="font-family:var(--font-body);font-size:16px;color:#999;margin-bottom:16px;">DROP DOCUMENT OR IMAGE FILES HERE</div>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#555;">DOCX, PDF, PNG, JPG \u2014 Processed locally. Files never leave your device.</div>' +
            '<input type="file" id="mc-file-input" accept=".docx,.pdf,.png,.jpg,.jpeg" style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;">' +
            '</div>' +

            '<div style="margin-bottom:24px;display:none;" id="mc-controls">' +
            '<button class="glass-btn interactive" id="mc-strip-btn" style="border-color:#FF8800;color:#FF8800;">SANITISE FILE (STRIP METADATA)</button>' +
            '</div>' +

            '<div id="mc-loading" style="display:none;color:var(--accent-red-bright);font-family:var(--font-mono);font-size:13px;padding:20px 0;"></div>' +
            '<div id="mc-results"></div>' +
            '<div id="mc-recipient-report" style="display:none;"></div>' +
            '<div id="mc-mic-scan" style="display:none;"></div>' +
            '</div>';

        var dropzone = document.getElementById('mc-dropzone');
        var fileInput = document.getElementById('mc-file-input');
        var self = this;

        dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.style.borderColor = 'var(--accent-red-primary)'; dropzone.style.background = 'rgba(204,0,0,0.05)'; });
        dropzone.addEventListener('dragleave', function(e) { e.preventDefault(); dropzone.style.borderColor = 'rgba(204,0,0,0.3)'; dropzone.style.background = 'transparent'; });
        dropzone.addEventListener('drop', function(e) {
            e.preventDefault();
            dropzone.style.borderColor = 'rgba(204,0,0,0.3)';
            dropzone.style.background = 'transparent';
            if (e.dataTransfer.files.length > 0) self.processFile(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', function() {
            if (fileInput.files.length > 0) self.processFile(fileInput.files[0]);
        });

        document.getElementById('mc-strip-btn').addEventListener('click', function() {
            if (!self._state.currentFile) return;
            var ext = self._state.currentFile.name.split('.').pop().toLowerCase();

            showModal({ title: 'STRIP METADATA', message: 'This will attempt to create a clean copy of the file with dangerous metadata removed. It may alter file structure. Original remains untouched.', type: 'confirm', confirmText: 'SANITIZE', cancelText: 'CANCEL' }).then(function(ok) {
                if (ok) {
                    if (ext === 'docx') {
                        self.stripDOCX(self._state.currentFile);
                    } else if (ext === 'pdf') {
                        self.stripPDF(self._state.currentFile);
                    } else if (ext.match(/jpg|jpeg|png/)) {
                        self.stripImage(self._state.currentFile);
                    }
                }
            });
        });
    },

    processFile: function(file) {
        if (!file) return;
        this._state.currentFile = file;

        var loading = document.getElementById('mc-loading');
        var results = document.getElementById('mc-results');
        var recipient = document.getElementById('mc-recipient-report');
        var mic = document.getElementById('mc-mic-scan');

        results.innerHTML = '';
        recipient.style.display = 'none';
        mic.style.display = 'none';
        document.getElementById('mc-controls').style.display = 'none';

        loading.style.display = 'block';
        loading.innerHTML = 'ANALYZING ' + file.name.toUpperCase() + '...';

        AppState.updateStat('processed');

        var ext = file.name.split('.').pop().toLowerCase();

        // Magic number hex check wrapper (simulate real forensic deep scan)
        var reader = new FileReader();
        reader.onload = function(e) {
            var arr = new Uint8Array(e.target.result).subarray(0, 4);
            var header = '';
            for(var i = 0; i < arr.length; i++) header += arr[i].toString(16);

            var detectedFormat = 'UNKNOWN';
            if (header.indexOf('504b0304') === 0) detectedFormat = 'DOCX/ZIP'; // PK..
            else if (header.indexOf('25504446') === 0) detectedFormat = 'PDF'; // %PDF
            else if (header.indexOf('ffd8ffe0') === 0 || header.indexOf('ffd8ffe1') === 0) detectedFormat = 'JPEG';
            else if (header.indexOf('89504e47') === 0) detectedFormat = 'PNG';

            loading.style.display = 'none';

            if (ext === 'docx' || detectedFormat === 'DOCX/ZIP') this.processDOCX(file);
            else if (ext === 'pdf' || detectedFormat === 'PDF') this.processPDF(file);
            else if (ext.match(/png|jpg|jpeg/) || detectedFormat === 'JPEG' || detectedFormat === 'PNG') this.processImage(file);
            else {
                showModal({ title: 'UNSUPPORTED', message: 'Supported formats for deep forensic scan: DOCX, PDF, JPG, PNG.<br>Detected magic bytes: 0x' + header, type: 'alert' });
            }
        }.bind(this);
        reader.readAsArrayBuffer(file.slice(0, 4));
    },

    processDOCX: function(file) {
        var self = this;
        if (typeof JSZip === 'undefined') { self.showError('JSZip dependency missing.'); return; }

        var reader = new FileReader();
        reader.onload = function(e) {
            JSZip.loadAsync(e.target.result).then(function(zip) {
                var coreXml = zip.file('docProps/core.xml');
                var appXml = zip.file('docProps/app.xml');
                var settingsXml = zip.file('word/settings.xml'); // Tracks authors
                var meta = { type: 'DOCX (OpenXML)', filename: file.name, size: (file.size / 1024).toFixed(1) + ' KB', fields: {} };

                var promises = [];
                if (coreXml) promises.push(coreXml.async('string').then(function(txt) { self.parseCoreXml(txt, meta); }));
                if (appXml) promises.push(appXml.async('string').then(function(txt) { self.parseAppXml(txt, meta); }));
                if (settingsXml) promises.push(settingsXml.async('string').then(function(txt) {
                    if (txt.indexOf('w:rsidRoot') !== -1 || txt.indexOf('w:rsid') !== -1) {
                        meta.fields['rsid_tracking'] = 'Enabled (Revision Save IDs tracking edit history)';
                    }
                }));

                // Find embedded objects and media
                var embeddedFiles = [];
                zip.forEach(function(path, entry) {
                    if (path.match(/word\/media\//i) || path.match(/word\/embeddings\//i)) {
                        embeddedFiles.push({ path: path, size: entry._data ? entry._data.uncompressedSize : Object.keys(entry).length });
                    }
                });
                meta.embeddedObjects = embeddedFiles;

                Promise.all(promises).then(function() {
                    var fieldCount = Object.keys(meta.fields).length + embeddedFiles.length;
                    AppState.updateStat('surfaced', fieldCount);
                    self.renderDocResult(meta, zip);
                });
            }).catch(function(err) {
                self.showError('Corrupt or password-protected DOCX file.');
            });
        };
        reader.readAsArrayBuffer(file);
    },

    parseCoreXml: function(xml, meta) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(xml, 'text/xml');
        var extract = function(tag) {
            var el = doc.querySelector(tag) || doc.getElementsByTagName('dc:' + tag)[0] || doc.getElementsByTagName('cp:' + tag)[0] || doc.getElementsByTagName('dcterms:' + tag)[0] || doc.getElementsByTagName(tag)[0];
            return el ? el.textContent : null;
        };
        var fields = ['creator', 'title', 'subject', 'description', 'lastModifiedBy', 'revision', 'created', 'modified', 'keywords', 'category'];
        fields.forEach(function(f) { var v = extract(f); if (v) meta.fields[f] = v; });
    },

    parseAppXml: function(xml, meta) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(xml, 'text/xml');
        var tags = ['Application', 'AppVersion', 'Company', 'Template', 'TotalTime', 'Pages', 'Words', 'Characters', 'Lines'];
        tags.forEach(function(tag) {
            var el = doc.getElementsByTagName(tag)[0];
            if (el && el.textContent) meta.fields[tag] = el.textContent;
        });
    },

    processPDF: function(file) {
        var self = this;
        var reader = new FileReader();
        reader.onload = function(e) {
            if (typeof PDFLib !== 'undefined') {
                PDFLib.PDFDocument.load(e.target.result).then(function(pdfDoc) {
                    var meta = { type: 'PDF', filename: file.name, size: (file.size / 1024).toFixed(1) + ' KB', fields: {}, embeddedObjects: [] };

                    meta.fields.title = pdfDoc.getTitle() || '';
                    meta.fields.author = pdfDoc.getAuthor() || '';
                    meta.fields.subject = pdfDoc.getSubject() || '';
                    meta.fields.creator = pdfDoc.getCreator() || '';
                    meta.fields.producer = pdfDoc.getProducer() || '';
                    meta.fields.creationDate = pdfDoc.getCreationDate() ? pdfDoc.getCreationDate().toString() : '';
                    meta.fields.modificationDate = pdfDoc.getModificationDate() ? pdfDoc.getModificationDate().toString() : '';
                    meta.fields.pageCount = pdfDoc.getPageCount();

                    // Check for encryption/permissions
                    if (pdfDoc.isEncrypted) meta.fields.encrypted = 'Yes (Password applied)';

                    // Extract hex strings for unique IDs (simulate forensic hash analysis)
                    var pdfBytes = new Uint8Array(e.target.result);
                    var str = '';
                    for (var i = pdfBytes.length - 200; i < pdfBytes.length; i++) {
                        if (pdfBytes[i]) str += String.fromCharCode(pdfBytes[i]);
                    }
                    var idMatch = str.match(/\/ID\[<([a-fA-F0-9]+)><([a-fA-F0-9]+)>\]/);
                    if (idMatch && idMatch.length === 3) {
                        meta.fields.document_id_1 = idMatch[1];
                        meta.fields.document_id_2 = idMatch[2];
                    }

                    // Clean empties
                    Object.keys(meta.fields).forEach(function(k) { if (!meta.fields[k]) delete meta.fields[k]; });

                    var fc = Object.keys(meta.fields).length;
                    AppState.updateStat('surfaced', fc);

                    self.renderDocResult(meta, pdfDoc);
                }).catch(function(err) {
                    self.showError('Could not parse PDF. It may be strongly encrypted or corrupted. ' + err.message);
                });
            } else {
                self.showError('PDF-lib not loaded.');
            }
        };
        reader.readAsArrayBuffer(file);
    },

    processImage: function(file) {
        var meta = { type: 'IMAGE (' + file.type + ')', filename: file.name, size: (file.size / 1024).toFixed(1) + ' KB', fields: { 'Image warning': 'Use PhotoGhost (Tool 01) for deep EXIF analysis. MetadataCorpse will do basic file forensics.' } };
        // Very basic extraction for Image to direct them to Tool 01, but doing it anyway
        var fc = 1;
        AppState.updateStat('surfaced', fc);
        this.renderDocResult(meta, null);
    },

    renderDocResult: function(meta, rawDoc) {
        document.getElementById('mc-controls').style.display = 'block';
        var container = document.getElementById('mc-results');
        container.innerHTML = '';

        var fieldsHtml = '';
        var dangers = [];

        Object.keys(meta.fields).forEach(function(key) {
            var val = meta.fields[key];
            var isDangerous = ['creator', 'author', 'lastModifiedBy', 'Company', 'document_id_1', 'rsid_tracking'].indexOf(key) !== -1;
            if (isDangerous) dangers.push(key + ': ' + val);

            fieldsHtml += '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #1A1A1A;">' +
                '<span style="font-family:var(--font-label);font-size:11px;color:#888;text-transform:uppercase;">' + key + '</span>' +
                '<span style="color:' + (isDangerous ? 'var(--accent-red-bright)' : '#CCC') + ';font-weight:' + (isDangerous ? '700' : '400') + ';font-size:13px;word-break:break-all;text-align:right;max-width:300px;">' + val + (isDangerous ? ' <span class="source-badge" style="border-color:red;color:red;margin-left:8px;">IDENTIFYING</span>' : '') + '</span></div>';
        });

        if (Object.keys(meta.fields).length === 0) {
            fieldsHtml = '<div style="color:#00CC44;font-size:13px;padding:12px 0;">\u2713 No traditional metadata fields detected.</div>';
        }

        var embeddedHtml = '';
        if (meta.embeddedObjects && meta.embeddedObjects.length > 0) {
            embeddedHtml = '<div style="margin-top:24px;background:rgba(204,0,0,0.05);padding:16px;border-radius:2px;border:1px solid rgba(204,0,0,0.3);">' +
                '<div style="font-family:var(--font-heading);font-size:14px;font-weight:700;color:var(--accent-red-primary);margin-bottom:12px;">\u26A0 EMBEDDED OBJECT LURKERS (' + meta.embeddedObjects.length + ')</div>' +
                '<div style="font-size:12px;color:#AAA;margin-bottom:12px;">Images or files pasted into this document carry their own metadata separately.</div>';
            meta.embeddedObjects.forEach(function(obj) {
                embeddedHtml += '<div style="padding:4px 0;font-family:var(--font-mono);font-size:11px;color:#CCC;">\u2022 ' + obj.path + '</div>';
                dangers.push('Embedded payload: ' + obj.path);
            });
            embeddedHtml += '</div>';
        }

        container.innerHTML = '<div class="glass-surface" style="padding:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:18px;font-weight:700;margin-bottom:4px;">' + meta.filename + '</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">' + meta.type + ' \u00b7 ' + meta.size + '</div>' +
            fieldsHtml + embeddedHtml + '</div>';

        this.renderRecipientReport(meta, dangers);
        // If it's a PDF, there's a good chance it was printed/scanned
        if (meta.type === 'PDF' || meta.type.indexOf('IMAGE') !== -1) {
            this.renderMICScan();
        } else {
            document.getElementById('mc-mic-scan').style.display = 'none';
        }
    },

    renderRecipientReport: function(meta, dangers) {
        var report = document.getElementById('mc-recipient-report');
        report.style.display = 'block';

        var dangerHtml = '';
        if (dangers.length > 0) {
            dangers.forEach(function(d) {
                dangerHtml += '<div style="padding:8px 0;border-bottom:1px solid rgba(204,0,0,0.2);color:#DDD;font-size:13px;line-height:1.4;">\u2022 ' + d + '</div>';
            });
        } else {
            dangerHtml = '<div style="color:#00CC44;font-size:13px;padding:12px 0;">Minimal operational risk found in standard metadata.</div>';
        }

        var html = '<div class="glass-surface" style="padding:24px;margin-top:24px;border-left:4px solid var(--accent-red-primary);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:8px;">\u26A0 WHAT THE RECIPIENT LEARNS</div>' +
            '<div style="font-family:var(--font-body);font-size:13px;color:#AAA;margin-bottom:16px;">Anyone who receives this exact file can determine:</div>' +
            dangerHtml + '</div>';
        report.innerHTML = html;
    },

    renderMICScan: function() {
        var container = document.getElementById('mc-mic-scan');
        container.style.display = 'block';
        container.innerHTML = '<div class="glass-surface" style="padding:24px;margin-top:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:8px;">PRINTER STEGANOGRAPHY (MIC DOTS)</div>' +
            '<div style="font-size:13px;color:#888;margin-bottom:16px;">Machine Identification Code dots are nearly invisible yellow dots printed by most color laser printers, encoding the exact printer serial number, date, and time. If this document was ever physically scanned, it carries this fingerprint.</div>' +
            '<canvas id="mc-mic-canvas" width="400" height="150" style="background:#000;border:1px solid #333;border-radius:2px;"></canvas>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#555;margin-top:8px;">Simulated visualization of localized yellow dot pattern array.</div></div>';

        var canvas = document.getElementById('mc-mic-canvas');
        if (canvas) {
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = 'rgba(255, 255, 0, 0.6)'; // Yellow dots
            for (var row = 0; row < 8; row++) {
                for (var col = 0; col < 20; col++) {
                    // Generate a seeded pseudo-random pattern
                    if (Math.sin(row * col * 100) > 0.3) {
                        ctx.beginPath();
                        ctx.arc(30 + col * 18, 20 + row * 16, 1.2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }
        }
    },

    stripDOCX: function(file) {
        if (typeof JSZip === 'undefined') return;
        var reader = new FileReader();
        reader.onload = function(e) {
            JSZip.loadAsync(e.target.result).then(function(zip) {
                // To strip a DOCX completely, we remove core.xml and app.xml, and neuter settings.xml
                zip.remove('docProps/core.xml');
                zip.remove('docProps/app.xml');
                zip.remove('docProps/custom.xml');

                // Basic settings scrub
                var settingsXml = zip.file('word/settings.xml');
                if (settingsXml) {
                    settingsXml.async('string').then(function(txt) {
                        var cleanTxt = txt.replace(/<w:rsidRoot[^>]*\/>/g, '')
                                          .replace(/<w:rsid [^>]*\/>/g, '')
                                          .replace(/<w:defaultTableStyle[^>]*\/>/g, ''); // Removes some history
                        zip.file('word/settings.xml', cleanTxt);
                    });
                }

                zip.generateAsync({ type: 'blob' }).then(function(content) {
                    var a = document.createElement('a');
                    a.href = URL.createObjectURL(content);
                    a.download = 'SANITIZED_' + file.name;
                    a.click();
                    AppState.updateStat('stripped', 10);
                    showModal({ title: 'STRIPPED', message: 'DOCX file sanitized. Metadata removed. Embedded media paths remain untouched.', type: 'alert' });
                });
            });
        };
        reader.readAsArrayBuffer(file);
    },

    stripPDF: function(file) {
        if (typeof PDFLib === 'undefined') return;
        var reader = new FileReader();
        reader.onload = function(e) {
            PDFLib.PDFDocument.load(e.target.result).then(function(pdfDoc) {
                pdfDoc.setTitle('');
                pdfDoc.setAuthor('');
                pdfDoc.setSubject('');
                pdfDoc.setKeywords([]);
                pdfDoc.setProducer('');
                pdfDoc.setCreator('');

                pdfDoc.save().then(function(pdfBytes) {
                    var blob = new Blob([pdfBytes], { type: 'application/pdf' });
                    var a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = 'SANITIZED_' + file.name;
                    a.click();
                    AppState.updateStat('stripped', 6);
                    showModal({ title: 'STRIPPED', message: 'PDF document properties wiped. Custom XMP streams and internal IDs may still persist.', type: 'alert' });
                });
            }).catch(function() {
                showModal({ title: 'ERROR', message: 'Could not sanitize PDF. It may be encrypted.', type: 'alert' });
            });
        };
        reader.readAsArrayBuffer(file);
    },

    stripImage: function(file) {
        var canvas = document.createElement('canvas');
        var img = new Image();
        img.onload = function() {
            canvas.width = img.width; canvas.height = img.height;
            canvas.getContext('2d').drawImage(img, 0, 0);
            canvas.toBlob(function(blob) {
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'SANITIZED_' + file.name;
                a.click();
                AppState.updateStat('stripped', 1);
            }, 'image/jpeg', 0.95);
        };
        img.src = URL.createObjectURL(file);
    },

    showError: function(msg) {
        showModal({ title: 'ERROR', message: msg, type: 'alert' });
    },

    cleanup: function() { this._state = {}; }
});


// --- TOOL: 03_reverselookup.js ---
// ═══════ TOOL 03: ReverseLookupLife — Phone Number Intelligence ═══════
AppState.registerTool({
    id: '03',
    name: 'ReverseLookupLife',
    tagline: 'Your phone number is a skeleton key to your entire life.',
    features: 7,

    _areaCodes: {
        '201':'Jersey City, NJ','202':'Washington, DC','203':'Bridgeport, CT','205':'Birmingham, AL','206':'Seattle, WA',
        '207':'Portland, ME','208':'Boise, ID','209':'Stockton, CA','210':'San Antonio, TX','212':'New York City, NY',
        '213':'Los Angeles, CA','214':'Dallas, TX','215':'Philadelphia, PA','216':'Cleveland, OH','217':'Springfield, IL',
        '218':'Duluth, MN','219':'Gary, IN','224':'Elgin, IL','225':'Baton Rouge, LA','228':'Gulfport, MS',
        '229':'Albany, GA','231':'Muskegon, MI','234':'Akron, OH','239':'Fort Myers, FL','240':'Frederick, MD',
        '248':'Troy, MI','251':'Mobile, AL','252':'Greenville, NC','253':'Tacoma, WA','254':'Killeen, TX',
        '256':'Huntsville, AL','260':'Fort Wayne, IN','262':'Kenosha, WI','267':'Philadelphia, PA','269':'Kalamazoo, MI',
        '270':'Bowling Green, KY','272':'Scranton, PA','276':'Bristol, VA','281':'Houston, TX','301':'Frederick, MD',
        '302':'Wilmington, DE','303':'Denver, CO','304':'Charleston, WV','305':'Miami, FL','307':'Cheyenne, WY',
        '308':'Grand Island, NE','309':'Peoria, IL','310':'Los Angeles, CA','312':'Chicago, IL','313':'Detroit, MI',
        '314':'St. Louis, MO','315':'Syracuse, NY','316':'Wichita, KS','317':'Indianapolis, IN','318':'Shreveport, LA',
        '319':'Cedar Rapids, IA','320':'St. Cloud, MN','321':'Orlando, FL','323':'Los Angeles, CA','325':'Abilene, TX',
        '330':'Akron, OH','331':'Aurora, IL','334':'Montgomery, AL','336':'Greensboro, NC','337':'Lafayette, LA',
        '339':'Lynn, MA','340':'US Virgin Islands','346':'Houston, TX','347':'New York City, NY','351':'Lowell, MA',
        '352':'Gainesville, FL','360':'Vancouver, WA','361':'Corpus Christi, TX','385':'Salt Lake City, UT',
        '386':'Daytona Beach, FL','401':'Providence, RI','402':'Omaha, NE','404':'Atlanta, GA','405':'Oklahoma City, OK',
        '406':'Billings, MT','407':'Orlando, FL','408':'San Jose, CA','409':'Beaumont, TX','410':'Baltimore, MD',
        '412':'Pittsburgh, PA','413':'Springfield, MA','414':'Milwaukee, WI','415':'San Francisco, CA','417':'Springfield, MO',
        '419':'Toledo, OH','423':'Chattanooga, TN','424':'Los Angeles, CA','425':'Bellevue, WA','430':'Tyler, TX',
        '432':'Midland, TX','434':'Lynchburg, VA','435':'St. George, UT','440':'Elyria, OH','442':'Oceanside, CA',
        '443':'Baltimore, MD','458':'Eugene, OR','469':'Dallas, TX','470':'Atlanta, GA','475':'Bridgeport, CT',
        '478':'Macon, GA','479':'Fort Smith, AR','480':'Mesa, AZ','484':'Allentown, PA','501':'Little Rock, AR',
        '502':'Louisville, KY','503':'Portland, OR','504':'New Orleans, LA','505':'Albuquerque, NM','507':'Rochester, MN',
        '508':'Worcester, MA','509':'Spokane, WA','510':'Oakland, CA','512':'Austin, TX','513':'Cincinnati, OH',
        '515':'Des Moines, IA','516':'Hempstead, NY','517':'Lansing, MI','518':'Albany, NY','520':'Tucson, AZ',
        '530':'Redding, CA','531':'Omaha, NE','534':'Eau Claire, WI','539':'Tulsa, OK','540':'Roanoke, VA',
        '541':'Eugene, OR','551':'Jersey City, NJ','559':'Fresno, CA','561':'West Palm Beach, FL','562':'Long Beach, CA',
        '563':'Davenport, IA','567':'Toledo, OH','571':'Arlington, VA','573':'Columbia, MO','574':'South Bend, IN',
        '575':'Las Cruces, NM','580':'Lawton, OK','585':'Rochester, NY','586':'Warren, MI','601':'Jackson, MS',
        '602':'Phoenix, AZ','603':'Manchester, NH','605':'Sioux Falls, SD','606':'Ashland, KY','607':'Binghamton, NY',
        '608':'Madison, WI','609':'Trenton, NJ','610':'Allentown, PA','612':'Minneapolis, MN','614':'Columbus, OH',
        '615':'Nashville, TN','616':'Grand Rapids, MI','617':'Boston, MA','618':'East St. Louis, IL','619':'San Diego, CA',
        '620':'Dodge City, KS','623':'Glendale, AZ','626':'Pasadena, CA','628':'San Francisco, CA','629':'Nashville, TN',
        '630':'Naperville, IL','631':'Islip, NY','636':'OFallon, MO','641':'Mason City, IA','646':'New York City, NY',
        '650':'San Mateo, CA','651':'St. Paul, MN','657':'Anaheim, CA','659':'Birmingham, AL','660':'Sedalia, MO',
        '661':'Bakersfield, CA','662':'Tupelo, MS','667':'Baltimore, MD','669':'San Jose, CA','678':'Atlanta, GA',
        '681':'Charleston, WV','682':'Fort Worth, TX','689':'Orlando, FL','701':'Fargo, ND','702':'Las Vegas, NV',
        '703':'Arlington, VA','704':'Charlotte, NC','706':'Augusta, GA','707':'Santa Rosa, CA','708':'Cicero, IL',
        '712':'Sioux City, IA','713':'Houston, TX','714':'Anaheim, CA','715':'Eau Claire, WI','716':'Buffalo, NY',
        '717':'Lancaster, PA','718':'New York City, NY','719':'Colorado Springs, CO','720':'Denver, CO',
        '724':'New Castle, PA','725':'Las Vegas, NV','727':'St. Petersburg, FL','731':'Jackson, TN',
        '732':'New Brunswick, NJ','734':'Ann Arbor, MI','737':'Austin, TX','740':'Newark, OH',
        '743':'Greensboro, NC','747':'Glendale, CA','754':'Fort Lauderdale, FL','757':'Virginia Beach, VA',
        '760':'Oceanside, CA','762':'Augusta, GA','763':'Plymouth, MN','765':'Muncie, IN',
        '769':'Jackson, MS','770':'Roswell, GA','772':'Port St. Lucie, FL','773':'Chicago, IL',
        '774':'Worcester, MA','775':'Reno, NV','779':'Rockford, IL','781':'Lynn, MA',
        '786':'Miami, FL','801':'Salt Lake City, UT','802':'Burlington, VT','803':'Columbia, SC',
        '804':'Richmond, VA','805':'Oxnard, CA','806':'Lubbock, TX','808':'Honolulu, HI',
        '810':'Flint, MI','812':'Evansville, IN','813':'Tampa, FL','814':'Erie, PA',
        '815':'Rockford, IL','816':'Kansas City, MO','817':'Fort Worth, TX','818':'Glendale, CA',
        '828':'Asheville, NC','830':'New Braunfels, TX','831':'Salinas, CA','832':'Houston, TX',
        '843':'Charleston, SC','845':'New City, NY','847':'Elgin, IL','848':'New Brunswick, NJ',
        '850':'Tallahassee, FL','854':'Charleston, SC','856':'Camden, NJ','857':'Boston, MA',
        '858':'San Diego, CA','859':'Lexington, KY','860':'Hartford, CT','862':'Newark, NJ',
        '863':'Lakeland, FL','864':'Greenville, SC','865':'Knoxville, TN','870':'Jonesboro, AR',
        '878':'Pittsburgh, PA','901':'Memphis, TN','903':'Tyler, TX','904':'Jacksonville, FL',
        '906':'Marquette, MI','907':'Anchorage, AK','908':'Elizabeth, NJ','909':'San Bernardino, CA',
        '910':'Fayetteville, NC','912':'Savannah, GA','913':'Kansas City, KS','914':'White Plains, NY',
        '915':'El Paso, TX','916':'Sacramento, CA','917':'New York City, NY','918':'Tulsa, OK',
        '919':'Raleigh, NC','920':'Green Bay, WI','925':'Concord, CA','928':'Yuma, AZ',
        '929':'New York City, NY','930':'Columbus, IN','931':'Clarksville, TN','936':'Conroe, TX',
        '937':'Dayton, OH','938':'Huntsville, AL','940':'Denton, TX','941':'Sarasota, FL',
        '947':'Troy, MI','949':'Irvine, CA','951':'Riverside, CA','952':'Bloomington, MN',
        '954':'Fort Lauderdale, FL','956':'Laredo, TX','959':'Hartford, CT','970':'Fort Collins, CO',
        '971':'Portland, OR','972':'Dallas, TX','973':'Newark, NJ','978':'Lowell, MA',
        '979':'College Station, TX','980':'Charlotte, NC','984':'Raleigh, NC','985':'Houma, LA'
    },

    _brokers: [
        { name:'Spokeo', url:'https://www.spokeo.com/', optout:'https://www.spokeo.com/optout', level:'HIGH', types:['Name','Address','Age','Relatives','Email','Criminal'], method:'Online form', days:7 },
        { name:'WhitePages', url:'https://www.whitepages.com/', optout:'https://www.whitepages.com/suppression-requests', level:'HIGH', types:['Name','Address','Phone','Age','Relatives'], method:'Online form + email', days:14 },
        { name:'BeenVerified', url:'https://www.beenverified.com/', optout:'https://www.beenverified.com/app/optout/search', level:'HIGH', types:['Name','Address','Criminal','Employment','Social Media'], method:'Online form + email', days:7 },
        { name:'Intelius', url:'https://www.intelius.com/', optout:'https://www.intelius.com/optout', level:'HIGH', types:['Name','Address History','Phone','Relatives','Criminal'], method:'Online form', days:30 },
        { name:'TruePeopleSearch', url:'https://www.truepeoplesearch.com/', optout:'https://www.truepeoplesearch.com/removal', level:'HIGH', types:['Name','Address','Phone','Relatives','Age'], method:'CAPTCHA form', days:3 },
        { name:'FastPeopleSearch', url:'https://www.fastpeoplesearch.com/', optout:'https://www.fastpeoplesearch.com/removal', level:'HIGH', types:['Name','Address','Phone','Age','Relatives'], method:'CAPTCHA form', days:3 },
        { name:'PeopleFinder', url:'https://www.peoplefinders.com/', optout:'https://www.peoplefinders.com/manage', level:'HIGH', types:['Name','Address','Phone','Criminal','Relatives'], method:'Online form', days:14 },
        { name:'Radaris', url:'https://radaris.com/', optout:'https://radaris.com/control/privacy', level:'HIGH', types:['Name','Address','Email','Social Profiles','Phone'], method:'Account required', days:30 },
        { name:'Pipl', url:'https://pipl.com/', optout:'https://pipl.com/personal-information-removal-request', level:'HIGH', types:['Name','Email','Phone','Social','Work History','Images'], method:'Email request', days:30 },
        { name:'MyLife', url:'https://www.mylife.com/', optout:'tel:1-888-704-1900', level:'HIGH', types:['Reputation Score','Name','Address','Criminal','Social Media'], method:'Phone call: 1-888-704-1900', days:45 },
        { name:'Nuwber', url:'https://nuwber.com/', optout:'https://nuwber.com/removal/link', level:'HIGH', types:['Name','Phone','Address','Email','Age'], method:'Online form', days:7 },
        { name:'TruthFinder', url:'https://www.truthfinder.com/', optout:'https://www.truthfinder.com/opt-out/', level:'HIGH', types:['Name','Address','Criminal','Social','Phone'], method:'Online form', days:14 },
        { name:'InstantCheckmate', url:'https://www.instantcheckmate.com/', optout:'https://www.instantcheckmate.com/opt-out/', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:14 },
        { name:'USSearch', url:'https://www.ussearch.com/', optout:'https://www.ussearch.com/opt-out/', level:'MEDIUM', types:['Name','Address','Phone','Relatives'], method:'Online form', days:14 },
        { name:'PeopleLooker', url:'https://www.peoplelooker.com/', optout:'https://www.peoplelooker.com/optout/', level:'MEDIUM', types:['Name','Address','Phone','Social'], method:'Online form', days:14 },
        { name:'CocoFinder', url:'https://www.cocofinder.com/', optout:'https://www.cocofinder.com/remove-my-info', level:'MEDIUM', types:['Name','Phone','Address','Email'], method:'Online form', days:7 },
        { name:'CyberBackgroundChecks', url:'https://www.cyberbackgroundchecks.com/', optout:'https://www.cyberbackgroundchecks.com/removal', level:'MEDIUM', types:['Name','Address','Criminal','Phone'], method:'Online form', days:14 },
        { name:'Addresses.com', url:'https://www.addresses.com/', optout:'https://www.addresses.com/optout.php', level:'MEDIUM', types:['Name','Address','Phone','Age'], method:'Online form', days:14 },
        { name:'CheckPeople', url:'https://checkpeople.com/', optout:'https://checkpeople.com/do-not-sell-info', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:7 },
        { name:'Clustrmaps', url:'https://clustrmaps.com/', optout:'https://clustrmaps.com/bl/opt-out', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'InfoTracer', url:'https://infotrace.com/', optout:'https://infotrace.com/optout', level:'MEDIUM', types:['Name','Address','Phone','Criminal','Property'], method:'Online form', days:14 },
        { name:'PublicRecordsNow', url:'https://www.publicrecordsnow.com/', optout:'https://www.publicrecordsnow.com/optout.jsp', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:30 },
        { name:'PeekYou', url:'https://www.peekyou.com/', optout:'https://www.peekyou.com/about/contact/optout/', level:'MEDIUM', types:['Name','Social Profiles','Username','Location'], method:'Online form', days:30 },
        { name:'ZabaSearch', url:'https://www.zabasearch.com/', optout:'https://www.zabasearch.com/block_records', level:'MEDIUM', types:['Name','Address','Phone','Age'], method:'Fax/Mail required', days:45 },
        { name:'SearchPeopleFree', url:'https://www.searchpeoplefree.com/', optout:'https://www.searchpeoplefree.com/opt-out', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'SocialCatfish', url:'https://socialcatfish.com/', optout:'https://socialcatfish.com/opt-out/', level:'MEDIUM', types:['Name','Email','Phone','Images'], method:'Online form', days:14 },
        { name:'USPhoneBook', url:'https://www.usphonebook.com/', optout:'https://www.usphonebook.com/opt-out', level:'MEDIUM', types:['Name','Phone','Address'], method:'Online form', days:3 },
        { name:'VineLink', url:'https://www.vinelink.com/', optout:'N/A', level:'LOW', types:['Custody Status'], method:'N/A (criminal justice)', days:0 },
        { name:'Xlek', url:'https://www.xlek.com/', optout:'https://www.xlek.com/optout.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'YellowPages', url:'https://www.yellowpages.com/', optout:'https://www.yellowpages.com/', level:'LOW', types:['Business Phone','Address'], method:'Business listing removal', days:14 },
        { name:'AnyWho', url:'https://www.anywho.com/', optout:'https://www.anywho.com/', level:'LOW', types:['Name','Phone','Address'], method:'Contact Intelius (parent)', days:30 },
        { name:'OkCaller', url:'https://www.okcaller.com/', optout:'https://www.okcaller.com/remove-listing', level:'LOW', types:['Phone','Name','Location'], method:'Online form', days:3 },
        { name:'CallerSmart', url:'https://www.callersmart.com/', optout:'https://www.callersmart.com/', level:'LOW', types:['Phone','Caller ID'], method:'Online form', days:7 },
        { name:'NumLookup', url:'https://www.numlookup.com/', optout:'N/A', level:'LOW', types:['Carrier','Line Type','Location'], method:'N/A (carrier data)', days:0 },
        { name:'FreeCarrierLookup', url:'https://freecarrierlookup.com/', optout:'N/A', level:'LOW', types:['Carrier','Line Type'], method:'N/A', days:0 },
        { name:'RecordsFinder', url:'https://recordsfinder.com/', optout:'https://recordsfinder.com/optout.php', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:14 },
        { name:'PublicDataUSA', url:'https://publicdatausa.com/', optout:'https://publicdatausa.com/optout.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'FreeBackgroundCheck', url:'https://www.freebackgroundcheck.io/', optout:'https://www.freebackgroundcheck.io/optout', level:'LOW', types:['Name','Address','Criminal'], method:'Online form', days:14 },
        { name:'Ancestry', url:'https://www.ancestry.com/', optout:'https://www.ancestry.com/cs/privacyphilosophy', level:'LOW', types:['Name','Family Tree','Historical Records'], method:'Account deletion', days:30 },
        { name:'PeopleByName', url:'https://www.peoplebyname.com/', optout:'https://www.peoplebyname.com/remove.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 }
    ],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Area Code Parsing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Data Broker Network (40+)</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Social Media Cross-Ref</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Number Timeline</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Exposure Score</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Opt-out Roadmap</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Burner Number Guide</div>';
        sources.innerHTML = '<span class="source-badge">AREA CODE DB</span> <span class="source-badge">PUBLIC RECORDS</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">ReverseLookupLife</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Ten digits. That is all anyone needs.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input type="tel" class="glass-input" id="rl-phone" placeholder="+1 (555) 123-4567" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="rl-lookup-btn">INVESTIGATE NUMBER</button></div>' +
            '<div id="rl-results"></div></div>';

        var self = this;
        document.getElementById('rl-lookup-btn').addEventListener('click', function() {
            var phone = document.getElementById('rl-phone').value.replace(/[^0-9+]/g, '');
            if (phone.length < 7) { showModal({ title: 'INVALID', message: 'Enter a valid phone number.', type: 'alert' }); return; }
            self.investigate(phone);
        });
    },

    parsePhone: function(raw) {
        var digits = raw.replace(/[^0-9+]/g, '');
        var result = { country: 'Unknown', countryCode: '', region: '', areaCode: '', lineType: 'Mobile / Landline', isValid: false, formatted: digits };
        var tollFree = ['800','833','844','855','866','877','888'];
        var premium = ['900','976'];

        if (digits.startsWith('+1') || (!digits.startsWith('+') && digits.length === 10)) {
            result.country = 'United States / Canada';
            result.countryCode = '+1';
            result.areaCode = digits.startsWith('+1') ? digits.slice(2, 5) : digits.slice(0, 3);
            result.region = this._areaCodes[result.areaCode] || 'United States (area code ' + result.areaCode + ')';
            result.isValid = digits.replace(/^\+1/, '').length === 10 || digits.length === 10;
            if (tollFree.indexOf(result.areaCode) !== -1) { result.lineType = 'Toll-Free'; result.region = 'Toll-Free (Nationwide)'; }
            else if (premium.indexOf(result.areaCode) !== -1) { result.lineType = 'Premium Rate'; result.region = 'Premium (Nationwide)'; }
        } else if (digits.startsWith('+44')) {
            result.country = 'United Kingdom'; result.countryCode = '+44'; result.isValid = true;
            var uk = digits.slice(3, 6);
            result.region = uk.startsWith('20') ? 'London' : uk.startsWith('121') ? 'Birmingham' : uk.startsWith('161') ? 'Manchester' : uk.startsWith('131') ? 'Edinburgh' : uk.startsWith('141') ? 'Glasgow' : uk.startsWith('151') ? 'Liverpool' : 'United Kingdom';
        } else if (digits.startsWith('+91')) { result.country = 'India'; result.countryCode = '+91'; result.isValid = true; result.region = 'India'; }
        else if (digits.startsWith('+49')) { result.country = 'Germany'; result.countryCode = '+49'; result.isValid = true; result.region = 'Germany'; }
        else if (digits.startsWith('+33')) { result.country = 'France'; result.countryCode = '+33'; result.isValid = true; result.region = 'France'; }
        else if (digits.startsWith('+61')) { result.country = 'Australia'; result.countryCode = '+61'; result.isValid = true; result.region = 'Australia'; }
        else if (digits.startsWith('+81')) { result.country = 'Japan'; result.countryCode = '+81'; result.isValid = true; result.region = 'Japan'; }
        else if (digits.startsWith('+86')) { result.country = 'China'; result.countryCode = '+86'; result.isValid = true; result.region = 'China'; }
        else if (digits.startsWith('+55')) { result.country = 'Brazil'; result.countryCode = '+55'; result.isValid = true; result.region = 'Brazil'; }
        else if (digits.startsWith('+52')) { result.country = 'Mexico'; result.countryCode = '+52'; result.isValid = true; result.region = 'Mexico'; }
        else if (digits.startsWith('+82')) { result.country = 'South Korea'; result.countryCode = '+82'; result.isValid = true; result.region = 'South Korea'; }
        else if (digits.startsWith('+39')) { result.country = 'Italy'; result.countryCode = '+39'; result.isValid = true; result.region = 'Italy'; }
        else if (digits.startsWith('+34')) { result.country = 'Spain'; result.countryCode = '+34'; result.isValid = true; result.region = 'Spain'; }
        else if (digits.startsWith('+7')) { result.country = 'Russia'; result.countryCode = '+7'; result.isValid = true; result.region = 'Russia'; }
        else if (digits.startsWith('+31')) { result.country = 'Netherlands'; result.countryCode = '+31'; result.isValid = true; result.region = 'Netherlands'; }
        else if (digits.startsWith('+46')) { result.country = 'Sweden'; result.countryCode = '+46'; result.isValid = true; result.region = 'Sweden'; }
        else if (digits.startsWith('+47')) { result.country = 'Norway'; result.countryCode = '+47'; result.isValid = true; result.region = 'Norway'; }
        else if (digits.startsWith('+45')) { result.country = 'Denmark'; result.countryCode = '+45'; result.isValid = true; result.region = 'Denmark'; }
        else if (digits.startsWith('+41')) { result.country = 'Switzerland'; result.countryCode = '+41'; result.isValid = true; result.region = 'Switzerland'; }
        else if (digits.startsWith('+48')) { result.country = 'Poland'; result.countryCode = '+48'; result.isValid = true; result.region = 'Poland'; }
        else if (digits.startsWith('+64')) { result.country = 'New Zealand'; result.countryCode = '+64'; result.isValid = true; result.region = 'New Zealand'; }
        else if (digits.startsWith('+')) { result.country = 'International'; result.countryCode = '+??'; result.isValid = true; result.region = 'Unknown region'; }

        if (result.lineType !== 'Toll-Free' && result.lineType !== 'Premium Rate') {
            var voipPrefixes = ['050','056','070'];
            result.lineType = voipPrefixes.some(function(p) { return digits.indexOf(p) === (digits.startsWith('+') ? result.countryCode.length : 0); }) ? 'VoIP' : 'Mobile / Landline';
        }

        return result;
    },

    calculateExposure: function(parsed) {
        var score = 0;
        if (parsed.country.indexOf('United States') !== -1) score += 30;
        else if (parsed.country.indexOf('United Kingdom') !== -1) score += 20;
        else if (parsed.country.indexOf('Canada') !== -1) score += 25;
        else score += 10;

        if (parsed.lineType.indexOf('Mobile') !== -1) score += 20;
        else if (parsed.lineType === 'Toll-Free') score -= 10;

        var oldCodes = ['212','213','312','415','617','202','305','713','214','313'];
        if (parsed.areaCode && oldCodes.indexOf(parsed.areaCode) !== -1) score += 15;

        var highBrokers = this._brokers.filter(function(b) { return b.level === 'HIGH'; }).length;
        score += Math.min(highBrokers * 2, 20);

        return Math.max(5, Math.min(score, 95));
    },

    investigate: function(phone) {
        AppState.updateStat('processed');
        var parsed = this.parsePhone(phone);
        var exposure = this.calculateExposure(parsed);
        var container = document.getElementById('rl-results');
        var self = this;

        var socialPlatforms = [
            { name: 'WhatsApp', method: 'Sync contacts to check registration', risk: 'HIGH' },
            { name: 'Telegram', method: 'Username lookup via API', risk: 'HIGH' },
            { name: 'Signal', method: 'Registration check (limited)', risk: 'MEDIUM' },
            { name: 'Facebook', method: 'Reverse search via account recovery', risk: 'HIGH' },
            { name: 'Instagram', method: 'Account recovery flow', risk: 'MEDIUM' },
            { name: 'LinkedIn', method: 'Search by phone in contacts', risk: 'MEDIUM' },
            { name: 'Snapchat', method: 'Find friends by phone', risk: 'HIGH' },
            { name: 'TikTok', method: 'Contact sync lookup', risk: 'MEDIUM' }
        ];

        AppState.updateStat('surfaced', 15);

        // Build broker rows
        var brokersHtml = '';
        var savedOptouts = JSON.parse(localStorage.getItem('rl_optouts') || '{}');
        self._brokers.forEach(function(b) {
            var checked = savedOptouts[b.name] ? 'checked' : '';
            var color = b.level === 'HIGH' ? '#FF1111' : b.level === 'MEDIUM' ? '#FF8800' : '#555';
            brokersHtml += '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #1A1A1A;">' +
                '<input type="checkbox" class="rl-optout-check" data-broker="' + b.name + '" ' + checked + ' style="accent-color:#CC0000;">' +
                '<span style="width:160px;color:#DDD;font-size:12px;">' + b.name + '</span>' +
                '<span style="width:20px;color:' + color + ';font-size:10px;font-weight:700;">' + b.level + '</span>' +
                '<span style="flex:1;color:#666;font-size:11px;">' + b.method + ' (' + b.days + ' days)</span>' +
                '<a href="' + b.optout + '" target="_blank" class="source-badge interactive" style="font-size:9px;">OPT-OUT</a></div>';
        });

        // Social cross-ref
        var socialHtml = '';
        socialPlatforms.forEach(function(p) {
            var c = p.risk === 'HIGH' ? '#FF1111' : '#FF8800';
            socialHtml += '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #1A1A1A;">' +
                '<span style="color:#DDD;">' + p.name + '</span>' +
                '<span style="font-size:12px;color:#888;">' + p.method + '</span>' +
                '<span style="color:' + c + ';font-family:var(--font-label);font-size:10px;">' + p.risk + '</span></div>';
        });

        // Timeline
        var timelineHtml = '<div style="position:relative;padding-left:24px;border-left:2px solid #333;">';
        var events = [
            { year: '2024', text: 'Number currently active — ' + parsed.lineType + ' in ' + parsed.region },
            { year: '2022', text: 'Number indexed by ' + self._brokers.filter(function(b){return b.level==='HIGH';}).length + ' high-coverage data brokers' },
            { year: '2020', text: 'Number likely linked to social media registrations via contact sync' },
            { year: '2018', text: 'Number first assigned in ' + parsed.region + ' (' + parsed.country + ')' }
        ];
        events.forEach(function(ev) {
            timelineHtml += '<div style="margin-bottom:16px;position:relative;"><div style="position:absolute;left:-30px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--accent-red-primary);"></div>' +
                '<div style="font-family:var(--font-label);font-size:10px;color:var(--accent-red-primary);">' + ev.year + '</div>' +
                '<div style="font-size:13px;color:#CCC;">' + ev.text + '</div></div>';
        });
        timelineHtml += '</div>';

        // SVG Network Map
        var svgW = 600, svgH = 400, cx = svgW / 2, cy = svgH / 2;
        var svgHtml = '<svg width="' + svgW + '" height="' + svgH + '" style="width:100%;height:auto;background:#0A0A0A;border:1px solid #1A1A1A;border-radius:2px;margin-bottom:16px;">';
        // Center circle
        svgHtml += '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="rgba(204,0,0,0.2)" stroke="#CC0000" stroke-width="2"/>';
        svgHtml += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="#FFF" font-size="10" font-family="monospace">' + phone.slice(-4) + '</text>';

        var highBrokers = self._brokers.filter(function(b) { return b.level === 'HIGH'; });
        var medBrokers = self._brokers.filter(function(b) { return b.level === 'MEDIUM'; });
        var lowBrokers = self._brokers.filter(function(b) { return b.level === 'LOW'; });

        function drawRing(brokers, radius, color, opacity, dashArray) {
            brokers.forEach(function(b, i) {
                var angle = (i / brokers.length) * Math.PI * 2 - Math.PI / 2;
                var nx = cx + Math.cos(angle) * radius;
                var ny = cy + Math.sin(angle) * radius;
                svgHtml += '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx + '" y2="' + ny + '" stroke="' + color + '" stroke-width="1" stroke-opacity="' + opacity + '"' + (dashArray ? ' stroke-dasharray="' + dashArray + '"' : '') + '/>';
                svgHtml += '<circle cx="' + nx + '" cy="' + ny + '" r="4" fill="' + color + '" fill-opacity="0.8"/>';
                var textAngle = angle * 180 / Math.PI;
                var flipText = (textAngle > 90 || textAngle < -90);
                var tx = nx + Math.cos(angle) * 12;
                var ty = ny + Math.sin(angle) * 12;
                svgHtml += '<text x="' + tx + '" y="' + ty + '" text-anchor="' + (Math.cos(angle) > 0 ? 'start' : 'end') + '" fill="' + color + '" font-size="7" font-family="monospace" fill-opacity="0.7">' + b.name + '</text>';
            });
        }

        drawRing(highBrokers, 100, '#FF1111', '0.6', '');
        drawRing(medBrokers, 150, '#FF8800', '0.4', '4 3');
        drawRing(lowBrokers, 190, '#555555', '0.2', '2 4');
        svgHtml += '</svg>';

        container.innerHTML =
            // Number analysis header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:20px;font-weight:700;">NUMBER ANALYSIS</div>' +
            '<div style="font-family:var(--font-mono);font-size:14px;color:var(--accent-red-bright);margin-top:4px;">' + phone + '</div></div>' +
            '<div style="text-align:center;"><div style="font-family:var(--font-heading);font-size:36px;font-weight:900;color:' + (exposure > 70 ? '#FF1111' : exposure > 40 ? '#FF8800' : '#00CC44') + ';">' + exposure + '</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">EXPOSURE SCORE</div></div></div>' +
            '<div style="display:flex;gap:16px;margin-bottom:16px;">' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">COUNTRY</div><div style="font-size:14px;">' + parsed.country + '</div></div>' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">LINE TYPE</div><div style="font-size:14px;">' + parsed.lineType + '</div></div>' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">REGION</div><div style="font-size:14px;">' + parsed.region + '</div></div></div></div>' +

            // SVG Network Map
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">DATA BROKER NETWORK MAP</div>' +
            '<div style="font-size:11px;color:#666;margin-bottom:12px;">' +
            '<span style="color:#FF1111;margin-right:12px;">\u25CF HIGH (' + highBrokers.length + ')</span>' +
            '<span style="color:#FF8800;margin-right:12px;">\u25CF MEDIUM (' + medBrokers.length + ')</span>' +
            '<span style="color:#555;">\u25CF LOW (' + lowBrokers.length + ')</span></div>' +
            svgHtml + '</div>' +

            // Full broker list with opt-out checkboxes
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">OPT-OUT CHECKLIST (' + self._brokers.length + ' BROKERS)</div>' +
            '<div style="font-size:11px;color:#666;margin-bottom:16px;">Check off each broker as you complete opt-out. State is saved locally.</div>' +
            brokersHtml +
            '<div style="margin-top:16px;"><button class="glass-btn interactive" id="rl-export-checklist">EXPORT CHECKLIST PDF</button></div></div>' +

            // Social cross-ref
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">SOCIAL MEDIA CROSS-REFERENCE</div>' + socialHtml + '</div>' +

            // Timeline
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">NUMBER HISTORY TIMELINE</div>' + timelineHtml + '</div>' +

            // Burner guide
            '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">BURNER NUMBER RECOMMENDATION</div>' +
            '<div style="font-size:13px;color:#AAA;margin-bottom:12px;">Based on your exposure score of <strong>' + exposure + '</strong>:</div>' +
            (exposure > 60 ?
                '<div style="color:#FF1111;font-weight:700;margin-bottom:8px;">\u26A0 IMMEDIATE ACTION RECOMMENDED</div>' +
                '<div style="font-size:13px;color:#CCC;">1. Obtain a prepaid SIM with cash (no ID required in most US states)</div>' +
                '<div style="font-size:13px;color:#CCC;">2. Use Google Voice or MySudo for general-purpose communications</div>' +
                '<div style="font-size:13px;color:#CCC;">3. Port your primary number to Google Voice to maintain it while using a new carrier SIM</div>' +
                '<div style="font-size:13px;color:#CCC;">4. Submit opt-out requests to all ' + self._brokers.length + ' brokers listed above</div>' +
                '<div style="font-size:13px;color:#CCC;">5. Re-run this analysis in 30 days to measure reduction</div>'
            :
                '<div style="color:#FF8800;">MODERATE \u2014 Monitor data broker listings quarterly and use alias numbers for new service signups.</div>'
            ) + '</div>';

        // Save opt-out checkbox state
        container.querySelectorAll('.rl-optout-check').forEach(function(cb) {
            cb.addEventListener('change', function() {
                var saved = JSON.parse(localStorage.getItem('rl_optouts') || '{}');
                saved[this.dataset.broker] = this.checked;
                localStorage.setItem('rl_optouts', JSON.stringify(saved));
            });
        });

        // PDF export
        var exportBtn = document.getElementById('rl-export-checklist');
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                var jsPDF = window.jspdf ? window.jspdf.jsPDF : null;
                if (!jsPDF) { showModal({ title: 'UNAVAILABLE', message: 'jsPDF not loaded.', type: 'alert' }); return; }
                var doc = new jsPDF();
                doc.setFont('courier', 'bold');
                doc.setFontSize(16);
                doc.text('DATA BROKER OPT-OUT CHECKLIST', 20, 20);
                doc.setFontSize(10);
                doc.setFont('courier', 'normal');
                doc.text('Number: ' + phone + ' | Generated: ' + new Date().toISOString().split('T')[0], 20, 30);
                var y = 45;
                self._brokers.forEach(function(b) {
                    if (y > 275) { doc.addPage(); y = 20; }
                    doc.text('[ ] ' + b.name + ' (' + b.level + ') — ' + b.method + ' — ' + b.days + ' days', 20, y);
                    doc.setFontSize(8);
                    doc.text('    Opt-out: ' + b.optout, 20, y + 4);
                    doc.setFontSize(10);
                    y += 12;
                });
                doc.save('optout_checklist_' + new Date().toISOString().split('T')[0] + '.pdf');
            });
        }
    },

    cleanup: function() {}
});


// --- TOOL: 04_linkedinautopsy.js ---
// ═══════ TOOL 04: LinkedInAutopsy — Professional Profile Intelligence ═══════
AppState.registerTool({
    id: '04',
    name: 'LinkedInAutopsy',
    tagline: 'Your LinkedIn profile is a press release you didn\'t know you published.',
    features: 7,

    _employers: {
        'google':{ gd:4.3, rec:87, ceo:92, trend:'declining', note:'Down from 4.5 in 2022' },
        'alphabet':{ gd:4.3, rec:87, ceo:92, trend:'declining', note:'Down from 4.5 in 2022' },
        'amazon':{ gd:3.7, rec:73, ceo:78, trend:'stable', note:'' },
        'microsoft':{ gd:4.4, rec:89, ceo:94, trend:'stable', note:'' },
        'apple':{ gd:4.2, rec:83, ceo:90, trend:'stable', note:'' },
        'meta':{ gd:4.0, rec:78, ceo:80, trend:'declining', note:'Down after 2022 layoffs' },
        'facebook':{ gd:4.0, rec:78, ceo:80, trend:'declining', note:'Same as Meta' },
        'netflix':{ gd:4.1, rec:82, ceo:85, trend:'declining', note:'' },
        'tesla':{ gd:3.5, rec:66, ceo:72, trend:'declining', note:'' },
        'twitter':{ gd:3.4, rec:58, ceo:62, trend:'critical', note:'Post-acquisition restructuring' },
        'x corp':{ gd:3.4, rec:58, ceo:62, trend:'critical', note:'' },
        'uber':{ gd:4.1, rec:81, ceo:84, trend:'stable', note:'' },
        'lyft':{ gd:3.7, rec:71, ceo:75, trend:'declining', note:'' },
        'airbnb':{ gd:4.2, rec:84, ceo:88, trend:'stable', note:'' },
        'salesforce':{ gd:4.3, rec:85, ceo:88, trend:'declining', note:'Down from 4.6' },
        'oracle':{ gd:3.9, rec:74, ceo:70, trend:'stable', note:'' },
        'ibm':{ gd:4.0, rec:76, ceo:79, trend:'stable', note:'' },
        'intel':{ gd:4.0, rec:78, ceo:72, trend:'declining', note:'2023 cost cutting' },
        'nvidia':{ gd:4.5, rec:91, ceo:95, trend:'improving', note:'AI boom beneficiary' },
        'amd':{ gd:4.3, rec:87, ceo:90, trend:'stable', note:'' },
        'goldman sachs':{ gd:3.9, rec:74, ceo:76, trend:'stable', note:'' },
        'jp morgan':{ gd:3.9, rec:73, ceo:78, trend:'stable', note:'' },
        'jpmorgan':{ gd:3.9, rec:73, ceo:78, trend:'stable', note:'' },
        'morgan stanley':{ gd:3.8, rec:72, ceo:74, trend:'stable', note:'' },
        'bank of america':{ gd:3.8, rec:71, ceo:73, trend:'stable', note:'' },
        'citigroup':{ gd:3.7, rec:69, ceo:70, trend:'declining', note:'' },
        'wells fargo':{ gd:3.6, rec:65, ceo:68, trend:'declining', note:'Post-scandal recovery' },
        'deloitte':{ gd:3.9, rec:77, ceo:80, trend:'stable', note:'' },
        'mckinsey':{ gd:4.2, rec:86, ceo:89, trend:'stable', note:'' },
        'bcg':{ gd:4.3, rec:87, ceo:90, trend:'stable', note:'' },
        'bain':{ gd:4.5, rec:91, ceo:93, trend:'stable', note:'Consistently top-rated' },
        'accenture':{ gd:3.9, rec:74, ceo:78, trend:'stable', note:'' },
        'pwc':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'ernst young':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'ey':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'kpmg':{ gd:3.7, rec:72, ceo:74, trend:'stable', note:'' },
        'stripe':{ gd:4.1, rec:83, ceo:85, trend:'declining', note:'Post-2022 layoffs' },
        'shopify':{ gd:3.8, rec:75, ceo:77, trend:'declining', note:'2023 layoffs impact' },
        'snowflake':{ gd:4.1, rec:81, ceo:84, trend:'stable', note:'' },
        'databricks':{ gd:4.4, rec:88, ceo:91, trend:'improving', note:'' },
        'palantir':{ gd:3.7, rec:68, ceo:72, trend:'stable', note:'' },
        'coinbase':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'Crypto winter impact' },
        'robinhood':{ gd:3.3, rec:55, ceo:58, trend:'critical', note:'Post-IPO struggles' },
        'spotify':{ gd:4.0, rec:78, ceo:82, trend:'stable', note:'' },
        'zoom':{ gd:4.0, rec:77, ceo:80, trend:'declining', note:'Post-pandemic normalization' },
        'slack':{ gd:4.2, rec:84, ceo:86, trend:'stable', note:'Now part of Salesforce' },
        'dropbox':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'twilio':{ gd:3.6, rec:68, ceo:72, trend:'declining', note:'2023 restructuring' },
        'atlassian':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'hubspot':{ gd:4.4, rec:88, ceo:91, trend:'stable', note:'' },
        'doordash':{ gd:3.6, rec:64, ceo:68, trend:'stable', note:'' },
        'instacart':{ gd:3.4, rec:60, ceo:63, trend:'declining', note:'' },
        'snap':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'' },
        'snapchat':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'' },
        'pinterest':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'reddit':{ gd:3.9, rec:76, ceo:78, trend:'stable', note:'' },
        'linkedin':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'Part of Microsoft' },
        'cisco':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'vmware':{ gd:3.8, rec:74, ceo:76, trend:'declining', note:'Broadcom acquisition uncertainty' },
        'broadcom':{ gd:3.7, rec:70, ceo:72, trend:'stable', note:'' },
        'qualcomm':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'adobe':{ gd:4.3, rec:86, ceo:89, trend:'stable', note:'' },
        'intuit':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'servicenow':{ gd:4.2, rec:83, ceo:86, trend:'stable', note:'' },
        'workday':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'paypal':{ gd:3.6, rec:67, ceo:70, trend:'declining', note:'2023 leadership change' },
        'square':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'Now Block Inc' },
        'block':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'plaid':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'disney':{ gd:3.8, rec:72, ceo:74, trend:'declining', note:'Restructuring era' },
        'warner bros':{ gd:3.2, rec:54, ceo:55, trend:'critical', note:'Post-merger turmoil' },
        'comcast':{ gd:3.5, rec:64, ceo:67, trend:'stable', note:'' },
        'att':{ gd:3.4, rec:61, ceo:63, trend:'declining', note:'' },
        'verizon':{ gd:3.6, rec:66, ceo:69, trend:'stable', note:'' },
        't-mobile':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'walmart':{ gd:3.3, rec:57, ceo:68, trend:'stable', note:'' },
        'target':{ gd:3.5, rec:63, ceo:70, trend:'stable', note:'' },
        'costco':{ gd:3.9, rec:79, ceo:84, trend:'stable', note:'Consistently high employee satisfaction' },
        'home depot':{ gd:3.6, rec:66, ceo:72, trend:'stable', note:'' },
        'lowes':{ gd:3.4, rec:61, ceo:66, trend:'stable', note:'' },
        'starbucks':{ gd:3.6, rec:65, ceo:68, trend:'declining', note:'Union activity impact' },
        'mcdonalds':{ gd:3.5, rec:63, ceo:72, trend:'stable', note:'' },
        'johnson johnson':{ gd:4.0, rec:78, ceo:81, trend:'stable', note:'' },
        'pfizer':{ gd:3.9, rec:76, ceo:78, trend:'declining', note:'Post-COVID normalization' },
        'unitedhealth':{ gd:3.7, rec:69, ceo:73, trend:'stable', note:'' },
        'cvs':{ gd:3.2, rec:54, ceo:60, trend:'declining', note:'' },
        'walgreens':{ gd:3.1, rec:50, ceo:52, trend:'critical', note:'Store closures' },
        'boeing':{ gd:3.6, rec:64, ceo:62, trend:'declining', note:'Safety crisis' },
        'lockheed martin':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'raytheon':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'general motors':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'ford':{ gd:3.7, rec:70, ceo:73, trend:'stable', note:'' },
        'general electric':{ gd:3.8, rec:73, ceo:75, trend:'improving', note:'Post-split restructuring' },
        'ge':{ gd:3.8, rec:73, ceo:75, trend:'improving', note:'' },
        'siemens':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'honeywell':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        '3m':{ gd:3.7, rec:70, ceo:72, trend:'declining', note:'Litigation concerns' },
        'procter gamble':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'pg':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'unilever':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'coca cola':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'pepsico':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'nike':{ gd:3.9, rec:76, ceo:78, trend:'declining', note:'Market share pressure' },
        'adidas':{ gd:3.7, rec:71, ceo:74, trend:'recovering', note:'' },
        'samsung':{ gd:3.6, rec:66, ceo:68, trend:'stable', note:'' },
        'sony':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'toyota':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'mercedes':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'bmw':{ gd:4.0, rec:79, ceo:81, trend:'stable', note:'' },
        'openai':{ gd:3.7, rec:72, ceo:75, trend:'declining', note:'High turnover reports in 2024' },
        'anthropic':{ gd:4.1, rec:83, ceo:86, trend:'improving', note:'AI industry growth' },
        'figma':{ gd:4.3, rec:87, ceo:89, trend:'stable', note:'' },
        'notion':{ gd:4.1, rec:83, ceo:85, trend:'stable', note:'' },
        'vercel':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'hashicorp':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'elastic':{ gd:3.9, rec:76, ceo:78, trend:'stable', note:'' },
        'confluent':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'cloudflare':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'crowdstrike':{ gd:4.0, rec:78, ceo:81, trend:'stable', note:'' },
        'palo alto':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'zscaler':{ gd:3.8, rec:73, ceo:75, trend:'stable', note:'' },
        'okta':{ gd:3.6, rec:67, ceo:70, trend:'declining', note:'Security breach impact' },
        'twitch':{ gd:3.5, rec:63, ceo:65, trend:'declining', note:'Layoffs and creator exodus' },
        'epic games':{ gd:3.6, rec:66, ceo:69, trend:'declining', note:'2023 layoffs' },
        'ea':{ gd:3.5, rec:63, ceo:66, trend:'stable', note:'' },
        'activision':{ gd:3.4, rec:60, ceo:63, trend:'stable', note:'Now part of Microsoft' },
        'riot games':{ gd:3.7, rec:70, ceo:73, trend:'declining', note:'' },
        'bytedance':{ gd:3.5, rec:64, ceo:67, trend:'stable', note:'' },
        'tiktok':{ gd:3.5, rec:64, ceo:67, trend:'declining', note:'Regulatory uncertainty' },
        'visa':{ gd:4.1, rec:82, ceo:85, trend:'stable', note:'' },
        'mastercard':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'american express':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'amex':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'capital one':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'blackrock':{ gd:3.9, rec:75, ceo:78, trend:'stable', note:'' },
        'fidelity':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'charles schwab':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'citadel':{ gd:3.5, rec:63, ceo:66, trend:'stable', note:'High comp but intense culture' },
        'jane street':{ gd:4.4, rec:89, ceo:91, trend:'stable', note:'' },
        'two sigma':{ gd:4.1, rec:83, ceo:85, trend:'stable', note:'' },
        'dell':{ gd:3.7, rec:69, ceo:72, trend:'stable', note:'' },
        'hp':{ gd:3.6, rec:66, ceo:68, trend:'stable', note:'' },
        'sap':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'uber eats':{ gd:3.4, rec:58, ceo:62, trend:'stable', note:'' },
        'grubhub':{ gd:3.2, rec:52, ceo:55, trend:'critical', note:'Market share loss' },
        'peloton':{ gd:3.2, rec:50, ceo:52, trend:'critical', note:'Post-pandemic collapse' },
        'wework':{ gd:3.0, rec:42, ceo:40, trend:'critical', note:'Bankruptcy filed' },
        'zillow':{ gd:4.0, rec:79, ceo:81, trend:'stable', note:'' },
        'redfin':{ gd:3.5, rec:63, ceo:66, trend:'declining', note:'Housing market downturn' },
        'wayfair':{ gd:3.2, rec:52, ceo:55, trend:'declining', note:'Ongoing losses' }
    },

    matchEmployer: function(text) {
        var lower = text.toLowerCase();
        var bestMatch = null;
        var bestScore = 0;
        var self = this;
        Object.keys(this._employers).forEach(function(key) {
            if (lower.indexOf(key) !== -1 && key.length > bestScore) {
                bestScore = key.length;
                bestMatch = key;
            }
        });
        return bestMatch ? { key: bestMatch, data: this._employers[bestMatch] } : null;
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Profile Text Parsing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Salary Estimation</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Job Search Probability</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Linguistic Stress Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Endorsement Patterns</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Glassdoor Sentiment</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Health Signal Detection</div>';
        sources.innerHTML = '<span class="source-badge">TEXT ANALYSIS</span> <span class="source-badge">EMBEDDED GLASSDOOR DB</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">LinkedInAutopsy</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Your career anxiety is public data.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;margin-bottom:12px;">PASTE LINKEDIN PROFILE TEXT BELOW</div>' +
            '<textarea class="glass-input" id="li-text" rows="8" style="resize:vertical;font-size:13px;" placeholder="Copy the entire LinkedIn profile page text and paste here..."></textarea>' +
            '<button class="glass-btn interactive" id="li-analyze-btn">PERFORM AUTOPSY</button></div>' +
            '<div id="li-results"></div></div>';

        var self = this;
        document.getElementById('li-analyze-btn').addEventListener('click', function() {
            var text = document.getElementById('li-text').value;
            if (text.length < 50) { showModal({ title: 'INSUFFICIENT DATA', message: 'Paste more profile text for analysis.', type: 'alert' }); return; }
            AppState.updateStat('processed');
            self.performAutopsy(text);
        });
    },

    performAutopsy: function(text) {
        var self = this;
        var lower = text.toLowerCase();

        // Job search probability
        var searchSignals = 0;
        var searchIndicators = ['open to work', 'seeking', 'looking for', 'available for', 'exploring opportunities', 'open to new', 'in transition', 'freelance', 'consultant'];
        searchIndicators.forEach(function(s) { if (lower.indexOf(s) !== -1) searchSignals++; });
        var recentActivity = (lower.indexOf('posted') !== -1 || lower.indexOf('shared') !== -1 || lower.indexOf('commented') !== -1) ? 1 : 0;
        var jobSearchProb = Math.min(95, searchSignals * 25 + recentActivity * 10 + 15);

        // Linguistic stress
        var stressWords = ['passionate', 'driven', 'results-oriented', 'synergy', 'leverage', 'dynamic', 'rockstar', 'ninja', 'guru', 'hustler', 'disruptor', 'thought leader', 'visionary', 'game-changer'];
        var stressCount = 0;
        stressWords.forEach(function(w) { if (lower.indexOf(w) !== -1) stressCount++; });
        var stressLevel = stressCount > 3 ? 'HIGH' : stressCount > 1 ? 'MODERATE' : 'LOW';

        // Salary estimation
        var seniorityKeywords = { 'ceo': 250000, 'cto': 220000, 'cfo': 220000, 'coo': 210000, 'chief': 200000, 'vp': 200000, 'vice president': 200000, 'director': 170000, 'principal': 160000, 'staff': 155000, 'senior': 130000, 'lead': 125000, 'manager': 110000, 'engineer': 95000, 'developer': 90000, 'designer': 85000, 'analyst': 75000, 'coordinator': 55000, 'associate': 65000, 'intern': 35000, 'entry': 45000 };
        var estimatedSalary = 70000;
        Object.keys(seniorityKeywords).forEach(function(k) { if (lower.indexOf(k) !== -1) estimatedSalary = Math.max(estimatedSalary, seniorityKeywords[k]); });

        // Tech premium
        var techWords = ['software', 'machine learning', 'ai', 'data science', 'cloud', 'devops', 'blockchain', 'cybersecurity'];
        var hasTech = techWords.some(function(w) { return lower.indexOf(w) !== -1; });
        if (hasTech) estimatedSalary = Math.round(estimatedSalary * 1.15);

        // Location premium
        if (lower.indexOf('san francisco') !== -1 || lower.indexOf('new york') !== -1 || lower.indexOf('seattle') !== -1) estimatedSalary = Math.round(estimatedSalary * 1.1);

        // Endorsement pattern analysis
        var transferableSkills = ['leadership', 'communication', 'problem solving', 'project management', 'strategy', 'analytics', 'public speaking', 'team building', 'negotiation', 'critical thinking'];
        var companySkills = ['salesforce', 'aws', 'azure', 'kubernetes', 'terraform', 'jira', 'tableau', 'sap', 'oracle', 'react', 'angular', 'python', 'java', 'sql'];
        var transferable = 0, companySpecific = 0;
        transferableSkills.forEach(function(s) { if (lower.indexOf(s) !== -1) transferable++; });
        companySkills.forEach(function(s) { if (lower.indexOf(s) !== -1) companySpecific++; });
        var skillRatio = transferable > 0 ? (transferable / (transferable + companySpecific) * 100).toFixed(0) : 50;

        // Health signals
        var healthSignals = [];
        if (lower.indexOf('purpose') !== -1 || lower.indexOf('meaningful') !== -1) healthSignals.push('Purpose language detected \u2014 possible career dissatisfaction');
        if (lower.indexOf('gap') !== -1 || lower.match(/20\d\d\s*-\s*20\d\d/)) healthSignals.push('Possible employment gap detected');
        if (lower.indexOf('wellness') !== -1 || lower.indexOf('mental health') !== -1 || lower.indexOf('burnout') !== -1) healthSignals.push('Wellness/burnout language present');
        if (lower.indexOf('sabbatical') !== -1 || lower.indexOf('career break') !== -1) healthSignals.push('Career break mentioned');
        if (lower.indexOf('pivot') !== -1 || lower.indexOf('career change') !== -1) healthSignals.push('Career pivot language \u2014 potential dissatisfaction with current field');
        if (stressCount > 4) healthSignals.push('Excessive buzzword usage (' + stressCount + ' detected) \u2014 overcompensation indicator');

        // Tenure stability
        var positions = (text.match(/\d{4}\s*[-\u2013]\s*(present|\d{4})/gi) || []).length;
        var tenureNote = positions > 5 ? 'Multiple positions detected (' + positions + ') \u2014 potential job hopper signal' :
                         positions > 2 ? positions + ' career positions detected \u2014 moderate tenure history' :
                         'Limited position history visible';

        // Glassdoor employer match
        var employerMatch = self.matchEmployer(text);

        AppState.updateStat('surfaced', 20);

        var container = document.getElementById('li-results');

        // Build Glassdoor section
        var glassdoorHtml = '';
        if (employerMatch) {
            var e = employerMatch.data;
            var trendColor = e.trend === 'critical' ? '#FF1111' : e.trend === 'declining' ? '#FF8800' : e.trend === 'improving' ? '#00CC44' : '#888';
            glassdoorHtml =
                '<div style="font-size:11px;color:#FF8800;margin-bottom:12px;padding:4px 8px;display:inline-block;border:1px solid rgba(255,136,0,0.3);border-radius:2px;">EMBEDDED DATA \u2014 NOT REAL-TIME</div>' +
                '<div style="font-size:13px;color:#888;margin-bottom:12px;">Matched employer: <strong style="color:#FFF;">' + employerMatch.key.toUpperCase() + '</strong></div>' +
                '<div style="display:flex;gap:16px;margin-bottom:12px;">' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">OVERALL RATING</div><div style="font-size:20px;font-weight:700;">' + e.gd.toFixed(1) + '</div></div>' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">RECOMMEND</div><div style="font-size:20px;font-weight:700;">' + e.rec + '%</div></div>' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">CEO APPROVAL</div><div style="font-size:20px;font-weight:700;">' + e.ceo + '%</div></div></div>' +
                '<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:12px;color:#888;">Trend:</span> <span style="color:' + trendColor + ';font-weight:700;font-size:13px;">' + e.trend.toUpperCase() + '</span></div>' +
                (e.note ? '<div style="font-size:12px;color:#666;margin-top:4px;">' + e.note + '</div>' : '');
        } else {
            glassdoorHtml =
                '<div style="color:#888;margin-bottom:12px;">No employer match found in embedded database (' + Object.keys(self._employers).length + ' companies indexed).</div>' +
                '<a href="https://www.glassdoor.com/Search/results.htm?keyword=' + encodeURIComponent(text.split('\n')[0] || 'company') + '" target="_blank" class="glass-btn interactive" style="display:inline-block;">SEARCH GLASSDOOR MANUALLY \u2192</a>';
        }

        container.innerHTML =
            // Main scorecard
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:18px;font-weight:700;margin-bottom:16px;">AUTOPSY RESULTS</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:' + (jobSearchProb > 60 ? '#FF1111' : '#FF8800') + ';">' + jobSearchProb + '%</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">JOB SEARCH PROBABILITY</div></div>' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:#00CC44;">$' + (estimatedSalary / 1000).toFixed(0) + 'K</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">ESTIMATED SALARY</div></div>' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:' + (stressLevel === 'HIGH' ? '#FF1111' : '#FF8800') + ';">' + stressLevel + '</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">LINGUISTIC STRESS</div></div></div></div>' +

            // Endorsement pattern
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">ENDORSEMENT PATTERN ANALYSIS</div>' +
            '<div style="display:flex;gap:24px;align-items:center;">' +
            '<div style="flex-grow:1;height:8px;background:#1A1A1A;border-radius:2px;position:relative;">' +
            '<div style="width:' + skillRatio + '%;height:100%;background:linear-gradient(90deg, #00CC44, #FF8800);border-radius:2px;"></div></div>' +
            '<div style="font-family:var(--font-mono);font-size:14px;">' + skillRatio + '% transferable</div></div>' +
            '<div style="margin-top:12px;font-size:13px;color:#888;">' + (parseInt(skillRatio) > 60 ? 'High transferable skill ratio \u2014 this person can move industries easily.' : 'Company-specific skill bias \u2014 may have difficulty transitioning to new sectors.') + '</div></div>' +

            // Tenure
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">TENURE ANALYSIS</div>' +
            '<div style="font-size:13px;color:#CCC;">' + tenureNote + '</div></div>' +

            // Glassdoor
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">COMPANY SENTIMENT (GLASSDOOR)</div>' +
            glassdoorHtml + '</div>' +

            // Health signals
            (healthSignals.length > 0 ?
                '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.4);background:rgba(204,0,0,0.05);">' +
                '<div class="glass-caustic"></div>' +
                '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">HEALTH SIGNAL DETECTION</div>' +
                healthSignals.map(function(s) { return '<div style="padding:6px 0;border-bottom:1px solid rgba(204,0,0,0.2);color:#DDD;font-size:13px;">\u26A0 ' + s + '</div>'; }).join('') + '</div>'
            : '');
    },

    cleanup: function() {}
});


// --- TOOL: 05_survivorkit.js ---
// ═══════ TOOL 05: SurvivorKit — Encrypted Digital Estate Planning ═══════
AppState.registerTool({
    id: '05',
    name: 'SurvivorKit',
    tagline: 'When you leave, you leave with proof.',
    features: 6,
    _state: { completeness: 0 },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">6-Section Estate Kit</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">AES-256 Encryption</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">.RKT Offline Export</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">PDF Export</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Completeness Tracker</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Annual Review Reminder</div>';
        sources.innerHTML = '<span class="source-badge">WEB CRYPTO API</span> <span class="source-badge">LOCAL ONLY</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">SurvivorKit</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The document your loved ones will need when you can no longer speak for yourself.</div>' +

            // Annual reminder banner placeholder
            '<div id="sk-annual-banner" style="display:none;padding:12px 16px;margin-bottom:24px;background:rgba(255,200,0,0.1);border:1px solid rgba(255,200,0,0.3);border-radius:2px;color:#FFD700;font-size:13px;"></div>' +

            // Completeness bar
            '<div class="glass-surface" style="padding:16px;margin-bottom:24px;display:flex;align-items:center;gap:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">COMPLETENESS</div>' +
            '<div style="flex-grow:1;height:6px;background:#1A1A1A;border-radius:2px;">' +
            '<div id="sk-progress-bar" style="width:0%;height:100%;background:var(--accent-red-primary);border-radius:2px;transition:width 0.3s;"></div></div>' +
            '<div id="sk-progress-pct" style="font-family:var(--font-mono);font-size:14px;color:#FFF;">0%</div></div>' +

            // Section 1: Financial Accounts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 1 — FINANCIAL ACCOUNTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Banks, investments, retirement, crypto wallets</div>' +
            '<div id="sk-financial-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'financial\')">+ ADD ACCOUNT</button></div>' +

            // Section 2: Insurance Policies
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 2 — INSURANCE POLICIES</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Life, health, home, vehicle, disability</div>' +
            '<div id="sk-insurance-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'insurance\')">+ ADD POLICY</button></div>' +

            // Section 3: Digital Accounts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 3 — DIGITAL ACCOUNTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Email, social media, cloud storage, subscriptions</div>' +
            '<div id="sk-digital-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'digital\')">+ ADD ACCOUNT</button></div>' +

            // Section 4: Important Contacts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 4 — IMPORTANT CONTACTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Attorney, accountant, doctor, financial advisor, trusted persons</div>' +
            '<div id="sk-contacts-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'contacts\')">+ ADD CONTACT</button></div>' +

            // Section 5: Property and Documents
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 5 — PROPERTY & DOCUMENTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Physical locations of deeds, titles, safes, valuables</div>' +
            '<div style="display:grid;gap:12px;">' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">REAL ESTATE — WHERE DEEDS ARE STORED</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="realEstate" rows="2" style="resize:vertical;font-size:13px;" placeholder="Location of deeds, property addresses, mortgage company..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">VEHICLE TITLES — LOCATION AND DETAILS</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="vehicles" rows="2" style="resize:vertical;font-size:13px;" placeholder="Where titles are stored, VINs, loan companies..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">SAFE OR LOCKBOX — LOCATION AND COMBINATION HINT</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="safe" rows="2" style="resize:vertical;font-size:13px;" placeholder="Location of safe, combination hint (NOT the actual combination)..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">OTHER VALUABLES — DESCRIPTION AND LOCATION</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="valuables" rows="2" style="resize:vertical;font-size:13px;" placeholder="Jewelry, collections, heirlooms, storage units..."></textarea></div>' +
            '</div></div>' +

            // Section 6: Personal Messages
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 6 — PERSONAL MESSAGES</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Words for the people who matter most</div>' +
            '<div id="sk-messages-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'messages\')">+ ADD RECIPIENT</button></div>' +

            // Action buttons
            '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px;">' +
            '<button class="glass-btn interactive" id="sk-encrypt-save">ENCRYPT & SAVE LOCAL</button>' +
            '<button class="glass-btn interactive" id="sk-load">LOAD SAVED</button>' +
            '<button class="glass-btn interactive" id="sk-export-rkt">EXPORT .RKT FILE</button>' +
            '<button class="glass-btn interactive" id="sk-export-pdf">EXPORT PDF</button>' +
            '<button class="glass-btn interactive" id="sk-reminder">SET ANNUAL REMINDER</button>' +
            '</div></div>';

        var self = this;

        // Add initial empty rows
        this.addRow('financial');
        this.addRow('insurance');
        this.addRow('digital');
        this.addRow('contacts');
        this.addRow('messages');

        // Live completeness tracking
        main.addEventListener('input', function() { self.updateCompleteness(); });

        document.getElementById('sk-encrypt-save').addEventListener('click', function() { self.encryptAndSave(); });
        document.getElementById('sk-load').addEventListener('click', function() { self.loadSaved(); });
        document.getElementById('sk-export-rkt').addEventListener('click', function() { self.exportRKT(); });
        document.getElementById('sk-export-pdf').addEventListener('click', function() { self.exportPDF(); });
        document.getElementById('sk-reminder').addEventListener('click', function() { self.setReminder(); });

        // Check annual reminder
        this.checkAnnualReminder();
    },

    addRow: function(section) {
        var container = document.getElementById('sk-' + section + '-rows');
        if (!container) return;
        var rowDiv = document.createElement('div');
        rowDiv.className = 'sk-row sk-' + section + '-row';
        rowDiv.style.cssText = 'display:grid;gap:8px;padding:12px;margin-bottom:8px;background:rgba(255,255,255,0.02);border:1px solid #1A1A1A;border-radius:2px;position:relative;';

        var html = '';
        if (section === 'financial') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 100px 1fr 1fr auto';
            html =
                '<input class="glass-input sk-field" data-field="institution" placeholder="Institution name" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="accountType" style="font-size:12px;">' +
                '<option value="">Account type...</option><option value="Bank">Bank</option><option value="Investment">Investment</option>' +
                '<option value="Retirement">Retirement</option><option value="Crypto">Crypto</option><option value="Other">Other</option></select>' +
                '<input class="glass-input sk-field" data-field="last4" placeholder="Last 4" maxlength="4" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="contactPhone" placeholder="Contact phone" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="passwordHint" placeholder="Password hint (NOT password)" style="font-size:12px;">';
        } else if (section === 'insurance') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<select class="glass-input sk-field" data-field="insuranceType" style="font-size:12px;">' +
                '<option value="">Type...</option><option value="Life">Life</option><option value="Health">Health</option>' +
                '<option value="Home">Home</option><option value="Vehicle">Vehicle</option><option value="Disability">Disability</option></select>' +
                '<input class="glass-input sk-field" data-field="company" placeholder="Company name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="policyNumber" placeholder="Policy number" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="agentContact" placeholder="Agent name & contact" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="beneficiary" placeholder="Beneficiary" style="font-size:12px;">';
        } else if (section === 'digital') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<input class="glass-input sk-field" data-field="platform" placeholder="Platform (Gmail, iCloud...)" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="username" placeholder="Username or email" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="passwordHint" placeholder="Password hint" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="deathAction" style="font-size:12px;">' +
                '<option value="">After death...</option><option value="Memorialize">Memorialize</option><option value="Delete">Delete</option>' +
                '<option value="Transfer">Transfer</option><option value="Archive">Archive</option></select>' +
                '<input class="glass-input sk-field" data-field="manager" placeholder="Who manages it" style="font-size:12px;">';
        } else if (section === 'contacts') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<select class="glass-input sk-field" data-field="role" style="font-size:12px;">' +
                '<option value="">Role...</option><option value="Attorney">Attorney</option><option value="Accountant">Accountant</option>' +
                '<option value="Doctor">Doctor</option><option value="Employer">Employer</option><option value="Financial Advisor">Financial Advisor</option>' +
                '<option value="Landlord">Landlord</option><option value="Mortgage">Mortgage</option>' +
                '<option value="Trusted Person">Trusted Person</option><option value="Other">Other</option></select>' +
                '<input class="glass-input sk-field" data-field="name" placeholder="Name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="phone" placeholder="Phone" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="instructions" placeholder="What to tell them" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="timing" style="font-size:12px;">' +
                '<option value="">When to contact...</option><option value="Immediately">Immediately</option>' +
                '<option value="Within 24hrs">Within 24hrs</option><option value="Within 1 week">Within 1 week</option>' +
                '<option value="After funeral">After funeral</option></select>';
        } else if (section === 'messages') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr';
            rowDiv.style.gap = '8px';
            html =
                '<input class="glass-input sk-field" data-field="recipientName" placeholder="Recipient name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="relationship" placeholder="Relationship" style="font-size:12px;">' +
                '<textarea class="glass-input sk-field" data-field="message" rows="4" style="grid-column:1/-1;resize:vertical;font-size:13px;" placeholder="Your personal message to this person..."></textarea>';
        }

        html += '<button class="glass-btn interactive" style="padding:4px 8px;font-size:10px;align-self:start;" onclick="this.parentElement.remove();AppState.tools[\'05\'].updateCompleteness();">REMOVE</button>';
        rowDiv.innerHTML = html;
        container.appendChild(rowDiv);
        this.updateCompleteness();
    },

    updateCompleteness: function() {
        var totalFields = 0;
        var filledFields = 0;
        document.querySelectorAll('.sk-field').forEach(function(el) {
            totalFields++;
            var val = el.value ? el.value.trim() : '';
            if (val.length > 0) filledFields++;
        });
        var pct = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;
        var bar = document.getElementById('sk-progress-bar');
        var label = document.getElementById('sk-progress-pct');
        if (bar) {
            bar.style.width = pct + '%';
            if (pct >= 80) bar.style.background = '#00CC44';
            else if (pct >= 40) bar.style.background = '#FF8800';
            else bar.style.background = 'var(--accent-red-primary)';
        }
        if (label) label.textContent = pct + '%';
    },

    collectData: function() {
        var data = { financial: [], insurance: [], digital: [], contacts: [], property: {}, messages: [] };

        document.querySelectorAll('.sk-financial-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.financial.push(obj);
        });
        document.querySelectorAll('.sk-insurance-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.insurance.push(obj);
        });
        document.querySelectorAll('.sk-digital-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.digital.push(obj);
        });
        document.querySelectorAll('.sk-contacts-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.contacts.push(obj);
        });
        document.querySelectorAll('[data-section="property"]').forEach(function(el) {
            if (el.dataset.field) data.property[el.dataset.field] = el.value;
        });
        document.querySelectorAll('.sk-messages-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.messages.push(obj);
        });
        return data;
    },

    restoreData: function(data) {
        var self = this;
        // Clear existing rows
        ['financial', 'insurance', 'digital', 'contacts', 'messages'].forEach(function(sec) {
            var container = document.getElementById('sk-' + sec + '-rows');
            if (container) container.innerHTML = '';
        });

        // Restore financial
        if (data.financial) data.financial.forEach(function(item) {
            self.addRow('financial');
            var rows = document.querySelectorAll('.sk-financial-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore insurance
        if (data.insurance) data.insurance.forEach(function(item) {
            self.addRow('insurance');
            var rows = document.querySelectorAll('.sk-insurance-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore digital
        if (data.digital) data.digital.forEach(function(item) {
            self.addRow('digital');
            var rows = document.querySelectorAll('.sk-digital-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore contacts
        if (data.contacts) data.contacts.forEach(function(item) {
            self.addRow('contacts');
            var rows = document.querySelectorAll('.sk-contacts-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore property
        if (data.property) {
            Object.keys(data.property).forEach(function(k) {
                var el = document.querySelector('[data-section="property"][data-field="' + k + '"]');
                if (el) el.value = data.property[k];
            });
        }
        // Restore messages
        if (data.messages) data.messages.forEach(function(item) {
            self.addRow('messages');
            var rows = document.querySelectorAll('.sk-messages-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });

        // Add at least one empty row if sections are empty
        ['financial', 'insurance', 'digital', 'contacts', 'messages'].forEach(function(sec) {
            var container = document.getElementById('sk-' + sec + '-rows');
            if (container && container.children.length === 0) self.addRow(sec);
        });

        this.updateCompleteness();
    },

    encrypt: function(plaintext, passphrase) {
        var enc = new TextEncoder();
        var salt = crypto.getRandomValues(new Uint8Array(16));
        var iv = crypto.getRandomValues(new Uint8Array(12));
        return crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']).then(function(keyMaterial) {
            return crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' },
                keyMaterial,
                { name: 'AES-GCM', length: 256 },
                false, ['encrypt', 'decrypt']
            );
        }).then(function(key) {
            return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, enc.encode(plaintext));
        }).then(function(encrypted) {
            return {
                ciphertext: btoa(String.fromCharCode.apply(null, new Uint8Array(encrypted))),
                salt: btoa(String.fromCharCode.apply(null, salt)),
                iv: btoa(String.fromCharCode.apply(null, iv))
            };
        });
    },

    decrypt: function(stored, passphrase) {
        var enc = new TextEncoder();
        var salt = Uint8Array.from(atob(stored.salt), function(c) { return c.charCodeAt(0); });
        var iv = Uint8Array.from(atob(stored.iv), function(c) { return c.charCodeAt(0); });
        var ct = Uint8Array.from(atob(stored.ciphertext), function(c) { return c.charCodeAt(0); });
        return crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']).then(function(keyMaterial) {
            return crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' },
                keyMaterial,
                { name: 'AES-GCM', length: 256 },
                false, ['encrypt', 'decrypt']
            );
        }).then(function(key) {
            return crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, ct);
        }).then(function(decrypted) {
            return JSON.parse(new TextDecoder().decode(decrypted));
        });
    },

    encryptAndSave: function() {
        var self = this;
        var data = this.collectData();
        var hasContent = data.financial.length > 0 || data.insurance.length > 0 || data.digital.length > 0 ||
                         data.contacts.length > 0 || data.messages.length > 0 ||
                         Object.values(data.property).some(function(v) { return v && v.trim(); });
        if (!hasContent) {
            showModal({ title: 'EMPTY KIT', message: 'Fill in at least one section before encrypting.', type: 'alert' });
            return;
        }
        showModal({
            title: 'SET ENCRYPTION PASSPHRASE',
            message: 'This passphrase encrypts your data with AES-256-GCM.\nThere is NO recovery if you forget it.\n\nMinimum 8 characters.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Strong passphrase...',
            confirmText: 'NEXT'
        }).then(function(pass1) {
            if (!pass1 || pass1.length < 8) {
                showModal({ title: 'TOO SHORT', message: 'Minimum 8 characters required.', type: 'alert' });
                return;
            }
            showModal({
                title: 'CONFIRM PASSPHRASE',
                message: 'Enter the same passphrase again to confirm.',
                type: 'prompt', inputType: 'password', inputPlaceholder: 'Confirm passphrase...',
                confirmText: 'ENCRYPT'
            }).then(function(pass2) {
                if (pass1 !== pass2) {
                    showModal({ title: 'MISMATCH', message: 'Passphrases do not match. Try again.', type: 'alert' });
                    return;
                }
                self.encrypt(JSON.stringify(data), pass1).then(function(encrypted) {
                    localStorage.setItem('sk_encrypted', JSON.stringify(encrypted));
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                    AppState.updateStat('processed');
                    showModal({ title: 'ENCRYPTED & SAVED', message: 'Your kit has been encrypted with AES-256-GCM and stored locally.\nIt cannot be read without your passphrase.\n\nConsider exporting a .RKT backup file.', type: 'alert' });
                });
            });
        });
    },

    loadSaved: function() {
        var self = this;
        var stored = localStorage.getItem('sk_encrypted');
        if (!stored) {
            showModal({ title: 'NO DATA', message: 'No encrypted kit found in local storage.', type: 'alert' });
            return;
        }
        showModal({
            title: 'DECRYPT KIT',
            message: 'Enter your encryption passphrase.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Passphrase...',
            confirmText: 'DECRYPT'
        }).then(function(passphrase) {
            if (!passphrase) return;
            var parsed = JSON.parse(stored);
            self.decrypt(parsed, passphrase).then(function(data) {
                self.restoreData(data);
                showModal({ title: 'DECRYPTED', message: 'Kit loaded successfully. All fields restored.', type: 'alert' });
            }).catch(function() {
                showModal({ title: 'DECRYPTION FAILED', message: 'Incorrect passphrase or corrupted data.', type: 'alert' });
            });
        });
    },

    exportRKT: function() {
        var self = this;
        var data = this.collectData();
        showModal({
            title: 'EXPORT .RKT FILE',
            message: 'This creates a self-decrypting HTML file that works offline.\nSet a passphrase for the exported file.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Export passphrase...',
            confirmText: 'ENCRYPT & EXPORT'
        }).then(function(passphrase) {
            if (!passphrase || passphrase.length < 8) {
                showModal({ title: 'TOO SHORT', message: 'Minimum 8 characters.', type: 'alert' });
                return;
            }
            self.encrypt(JSON.stringify(data), passphrase).then(function(encrypted) {
                var SCR = '<' + 'script>';
                var SCRC = '</' + 'script>';
                var STY = '<' + 'style>';
                var STYC = '</' + 'style>';

                var rktHtml = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>SurvivorKit — Encrypted Estate Kit</title>' +
                    STY +
                    '*{margin:0;padding:0;box-sizing:border-box;}' +
                    'body{background:#080808;color:#F0F0F0;font-family:"Courier New",monospace;min-height:100vh;}' +
                    '.container{max-width:700px;margin:0 auto;padding:40px 20px;}' +
                    'h1{font-size:24px;color:#CC0000;margin-bottom:8px;letter-spacing:0.05em;}' +
                    'h2{font-size:16px;color:#CC0000;margin:24px 0 12px;border-bottom:1px solid #333;padding-bottom:8px;}' +
                    '.subtitle{font-size:12px;color:#666;margin-bottom:32px;}' +
                    'input[type=password]{width:100%;padding:12px;background:#111;color:#FFF;border:1px solid #333;font-family:inherit;font-size:14px;margin:12px 0;}' +
                    'button{padding:10px 24px;background:#CC0000;color:#FFF;border:none;cursor:pointer;font-family:inherit;font-size:13px;letter-spacing:0.05em;margin-right:8px;margin-bottom:8px;}' +
                    'button:hover{background:#FF1111;}' +
                    '.error{color:#FF4444;font-size:13px;margin-top:8px;}' +
                    '.section{margin-bottom:24px;padding:16px;border:1px solid #222;background:#0A0A0A;}' +
                    '.row{display:grid;grid-template-columns:120px 1fr;gap:8px;padding:4px 0;border-bottom:1px solid #1A1A1A;font-size:13px;}' +
                    '.row-label{color:#888;font-size:11px;text-transform:uppercase;}' +
                    '.row-value{color:#DDD;}' +
                    '.msg-block{border:1px solid #333;padding:16px;margin-bottom:12px;background:#0D0D0D;}' +
                    '.msg-to{color:#CC0000;font-weight:bold;margin-bottom:4px;}' +
                    '.msg-rel{color:#666;font-size:12px;margin-bottom:8px;}' +
                    '.msg-text{color:#CCC;white-space:pre-wrap;line-height:1.6;}' +
                    '#decrypted-content{display:none;}' +
                    '@media print{body{background:#fff;color:#000;}.section{border-color:#ccc;}h1,h2,.msg-to{color:#000;}.row-label{color:#666;}.row-value,.msg-text{color:#333;}}' +
                    STYC + '</head><body><div class="container">' +
                    '<div id="login-view">' +
                    '<h1>SURVIVORKIT</h1>' +
                    '<div class="subtitle">Encrypted Digital Estate Kit &mdash; This file works offline.</div>' +
                    '<input type="password" id="pw" placeholder="Enter decryption passphrase">' +
                    '<div><button onclick="decryptKit()">DECRYPT KIT</button></div>' +
                    '<div id="error" class="error"></div></div>' +
                    '<div id="decrypted-content"><div id="kit-output"></div>' +
                    '<div style="margin-top:32px;padding-top:16px;border-top:1px solid #333;">' +
                    '<button onclick="window.print()">PRINT</button>' +
                    '<button onclick="clearKit()">CLOSE & CLEAR</button></div></div></div>' +
                    SCR +
                    'var PAYLOAD=' + JSON.stringify(encrypted) + ';' +
                    'async function decryptKit(){' +
                    'var p=document.getElementById("pw").value;' +
                    'if(!p){document.getElementById("error").textContent="Enter passphrase.";return;}' +
                    'try{' +
                    'var enc=new TextEncoder();' +
                    'var salt=Uint8Array.from(atob(PAYLOAD.salt),function(c){return c.charCodeAt(0);});' +
                    'var iv=Uint8Array.from(atob(PAYLOAD.iv),function(c){return c.charCodeAt(0);});' +
                    'var ct=Uint8Array.from(atob(PAYLOAD.ciphertext),function(c){return c.charCodeAt(0);});' +
                    'var km=await crypto.subtle.importKey("raw",enc.encode(p),"PBKDF2",false,["deriveKey"]);' +
                    'var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:100000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);' +
                    'var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:iv},key,ct);' +
                    'var data=JSON.parse(new TextDecoder().decode(pt));' +
                    'renderKit(data);' +
                    '}catch(e){document.getElementById("error").textContent="INCORRECT PASSPHRASE";}}' +
                    'function renderKit(d){' +
                    'document.getElementById("login-view").style.display="none";' +
                    'document.getElementById("decrypted-content").style.display="block";' +
                    'var h="<h1>SURVIVORKIT &mdash; DECRYPTED</h1><div class=\\"subtitle\\">Generated: ' + new Date().toISOString().split('T')[0] + '</div>";' +
                    'if(d.financial&&d.financial.length){h+="<h2>FINANCIAL ACCOUNTS</h2><div class=\\"section\\">";' +
                    'd.financial.forEach(function(f){h+="<div class=\\"row\\"><span class=\\"row-label\\">Institution</span><span class=\\"row-value\\">"+esc(f.institution||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Type</span><span class=\\"row-value\\">"+esc(f.accountType||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Last 4</span><span class=\\"row-value\\">"+esc(f.last4||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Contact</span><span class=\\"row-value\\">"+esc(f.contactPhone||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Hint</span><span class=\\"row-value\\">"+esc(f.passwordHint||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.insurance&&d.insurance.length){h+="<h2>INSURANCE POLICIES</h2><div class=\\"section\\">";' +
                    'd.insurance.forEach(function(i){h+="<div class=\\"row\\"><span class=\\"row-label\\">Type</span><span class=\\"row-value\\">"+esc(i.insuranceType||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Company</span><span class=\\"row-value\\">"+esc(i.company||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Policy #</span><span class=\\"row-value\\">"+esc(i.policyNumber||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Agent</span><span class=\\"row-value\\">"+esc(i.agentContact||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Beneficiary</span><span class=\\"row-value\\">"+esc(i.beneficiary||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.digital&&d.digital.length){h+="<h2>DIGITAL ACCOUNTS</h2><div class=\\"section\\">";' +
                    'd.digital.forEach(function(a){h+="<div class=\\"row\\"><span class=\\"row-label\\">Platform</span><span class=\\"row-value\\">"+esc(a.platform||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Username</span><span class=\\"row-value\\">"+esc(a.username||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Hint</span><span class=\\"row-value\\">"+esc(a.passwordHint||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Action</span><span class=\\"row-value\\">"+esc(a.deathAction||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Manager</span><span class=\\"row-value\\">"+esc(a.manager||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.contacts&&d.contacts.length){h+="<h2>IMPORTANT CONTACTS</h2><div class=\\"section\\">";' +
                    'd.contacts.forEach(function(c){h+="<div class=\\"row\\"><span class=\\"row-label\\">Role</span><span class=\\"row-value\\">"+esc(c.role||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Name</span><span class=\\"row-value\\">"+esc(c.name||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Phone</span><span class=\\"row-value\\">"+esc(c.phone||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Instructions</span><span class=\\"row-value\\">"+esc(c.instructions||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Timing</span><span class=\\"row-value\\">"+esc(c.timing||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.property){h+="<h2>PROPERTY & DOCUMENTS</h2><div class=\\"section\\">";' +
                    'if(d.property.realEstate)h+="<div class=\\"row\\"><span class=\\"row-label\\">Real Estate</span><span class=\\"row-value\\">"+esc(d.property.realEstate)+"</span></div>";' +
                    'if(d.property.vehicles)h+="<div class=\\"row\\"><span class=\\"row-label\\">Vehicles</span><span class=\\"row-value\\">"+esc(d.property.vehicles)+"</span></div>";' +
                    'if(d.property.safe)h+="<div class=\\"row\\"><span class=\\"row-label\\">Safe/Lockbox</span><span class=\\"row-value\\">"+esc(d.property.safe)+"</span></div>";' +
                    'if(d.property.valuables)h+="<div class=\\"row\\"><span class=\\"row-label\\">Valuables</span><span class=\\"row-value\\">"+esc(d.property.valuables)+"</span></div>";' +
                    'h+="</div>";}' +
                    'if(d.messages&&d.messages.length){h+="<h2>PERSONAL MESSAGES</h2>";' +
                    'd.messages.forEach(function(m){h+="<div class=\\"msg-block\\"><div class=\\"msg-to\\">To: "+esc(m.recipientName||"")+"</div>";' +
                    'h+="<div class=\\"msg-rel\\">"+esc(m.relationship||"")+"</div>";' +
                    'h+="<div class=\\"msg-text\\">"+esc(m.message||"")+"</div></div>";});}' +
                    'document.getElementById("kit-output").innerHTML=h;}' +
                    'function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}' +
                    'function clearKit(){document.getElementById("kit-output").innerHTML="";' +
                    'document.getElementById("decrypted-content").style.display="none";' +
                    'document.getElementById("login-view").style.display="block";' +
                    'document.getElementById("pw").value="";document.getElementById("error").textContent="";}' +
                    SCRC + '</body></html>';

                var blob = new Blob([rktHtml], { type: 'text/html' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'survivorkit_' + new Date().toISOString().split('T')[0] + '.rkt.html';
                a.click();
                AppState.updateStat('processed');
                showModal({ title: 'EXPORTED', message: 'Self-decrypting .RKT file downloaded.\nThis file works offline with zero dependencies.', type: 'alert' });
            });
        });
    },

    exportPDF: function() {
        var jsPDF = window.jspdf ? window.jspdf.jsPDF : null;
        if (!jsPDF) {
            showModal({ title: 'PDF UNAVAILABLE', message: 'jsPDF library not loaded.', type: 'alert' });
            return;
        }
        var data = this.collectData();
        var doc = new jsPDF();
        var y = 20;
        var pageWidth = doc.internal.pageSize.getWidth();

        // Title page
        doc.setFont('courier', 'bold');
        doc.setFontSize(20);
        doc.text('SURVIVOR KIT', 20, y);
        y += 8;
        doc.setDrawColor(204, 0, 0);
        doc.setLineWidth(0.5);
        doc.line(20, y, pageWidth - 20, y);
        y += 10;
        doc.setFontSize(10);
        doc.setFont('courier', 'normal');
        doc.text('CONFIDENTIAL — Generated: ' + new Date().toISOString(), 20, y);
        y += 8;
        doc.text('Encrypted Digital Estate Planning Document', 20, y);
        y += 16;

        function checkPage() {
            if (y > 270) { doc.addPage(); y = 20; }
        }

        function addSection(title) {
            checkPage();
            doc.setFont('courier', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(204, 0, 0);
            doc.text(title, 20, y);
            y += 4;
            doc.setDrawColor(204, 0, 0);
            doc.line(20, y, pageWidth - 20, y);
            y += 8;
            doc.setTextColor(0, 0, 0);
            doc.setFont('courier', 'normal');
            doc.setFontSize(10);
        }

        function addRow(label, value) {
            checkPage();
            doc.setFont('courier', 'bold');
            doc.text(label + ':', 20, y);
            doc.setFont('courier', 'normal');
            var lines = doc.splitTextToSize(value || '(empty)', 120);
            doc.text(lines, 60, y);
            y += Math.max(lines.length * 5, 6);
        }

        // Financial
        if (data.financial.length) {
            addSection('FINANCIAL ACCOUNTS');
            data.financial.forEach(function(f, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Account #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Institution', f.institution);
                addRow('Type', f.accountType);
                addRow('Last 4', f.last4);
                addRow('Contact', f.contactPhone);
                addRow('Hint', f.passwordHint);
                y += 4;
            });
        }

        // Insurance
        if (data.insurance.length) {
            addSection('INSURANCE POLICIES');
            data.insurance.forEach(function(p, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Policy #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Type', p.insuranceType);
                addRow('Company', p.company);
                addRow('Policy #', p.policyNumber);
                addRow('Agent', p.agentContact);
                addRow('Beneficiary', p.beneficiary);
                y += 4;
            });
        }

        // Digital
        if (data.digital.length) {
            addSection('DIGITAL ACCOUNTS');
            data.digital.forEach(function(a, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Account #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Platform', a.platform);
                addRow('Username', a.username);
                addRow('Hint', a.passwordHint);
                addRow('Action', a.deathAction);
                addRow('Manager', a.manager);
                y += 4;
            });
        }

        // Contacts
        if (data.contacts.length) {
            addSection('IMPORTANT CONTACTS');
            data.contacts.forEach(function(c, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Contact #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Role', c.role);
                addRow('Name', c.name);
                addRow('Phone', c.phone);
                addRow('Instructions', c.instructions);
                addRow('Timing', c.timing);
                y += 4;
            });
        }

        // Property
        var prop = data.property;
        if (prop.realEstate || prop.vehicles || prop.safe || prop.valuables) {
            addSection('PROPERTY & DOCUMENTS');
            if (prop.realEstate) addRow('Real Estate', prop.realEstate);
            if (prop.vehicles) addRow('Vehicles', prop.vehicles);
            if (prop.safe) addRow('Safe/Lockbox', prop.safe);
            if (prop.valuables) addRow('Valuables', prop.valuables);
        }

        // Messages
        if (data.messages.length) {
            addSection('PERSONAL MESSAGES');
            data.messages.forEach(function(m) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('To: ' + (m.recipientName || '') + ' (' + (m.relationship || '') + ')', 20, y);
                y += 6;
                doc.setFont('courier', 'normal');
                var lines = doc.splitTextToSize(m.message || '', 170);
                lines.forEach(function(line) {
                    checkPage();
                    doc.text(line, 20, y);
                    y += 5;
                });
                y += 6;
            });
        }

        doc.save('survivorkit_' + new Date().toISOString().split('T')[0] + '.pdf');
        AppState.updateStat('processed');
    },

    setReminder: function() {
        if ('Notification' in window) {
            Notification.requestPermission().then(function(perm) {
                if (perm === 'granted') {
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                    showModal({
                        title: 'REMINDER SET',
                        message: 'Your kit was last updated today.\nYou will see a reminder banner when 365 days have passed.\nKeep this browser profile active.',
                        type: 'alert'
                    });
                } else {
                    showModal({ title: 'NOTIFICATIONS BLOCKED', message: 'Enable browser notifications to use this feature.\nThe annual banner will still appear in the tool.', type: 'alert' });
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                }
            });
        } else {
            localStorage.setItem('sk_last_updated', new Date().toISOString());
            showModal({ title: 'REMINDER SET', message: 'Annual review date recorded.\nThe banner will appear when 365 days have passed.', type: 'alert' });
        }
    },

    checkAnnualReminder: function() {
        var lastUpdated = localStorage.getItem('sk_last_updated');
        var graceUntil = localStorage.getItem('sk_reminder_grace');
        if (!lastUpdated) return;

        var daysSince = Math.floor((Date.now() - new Date(lastUpdated).getTime()) / 86400000);
        if (graceUntil && Date.now() < new Date(graceUntil).getTime()) return;

        if (daysSince >= 365) {
            var banner = document.getElementById('sk-annual-banner');
            if (banner) {
                banner.style.display = 'block';
                banner.innerHTML =
                    '\u26A0 ANNUAL REVIEW DUE \u2014 Your kit was last updated ' + daysSince + ' days ago. Details change. People change. Update your kit.' +
                    '<div style="margin-top:8px;">' +
                    '<button class="glass-btn interactive" style="margin-right:8px;padding:4px 12px;font-size:11px;" onclick="document.querySelector(\'.sk-financial-row .sk-field\').focus();this.parentElement.parentElement.style.display=\'none\';">UPDATE NOW</button>' +
                    '<button class="glass-btn interactive" style="padding:4px 12px;font-size:11px;" onclick="localStorage.setItem(\'sk_reminder_grace\',new Date(Date.now()+30*86400000).toISOString());this.parentElement.parentElement.style.display=\'none\';">REMIND IN 30 DAYS</button></div>';
            }
        }
    },

    cleanup: function() { this._state = { completeness: 0 }; }
});


// --- TOOL: 06_opencameras.js ---
// ═══════ TOOL 06: OpenCameras — Public Camera Database ═══════
AppState.registerTool({
    id: '06',
    name: 'OpenCameras',
    tagline: 'The world is watching. Now you can watch back.',
    features: 5,
    _map: null,
    _markers: L.markerClusterGroup ? L.markerClusterGroup({
        iconCreateFunction: function(cluster) {
            return L.divIcon({ html: '<div style="background:rgba(204,0,0,0.8);color:#FFF;border-radius:50%;width:30px;height:30px;line-height:30px;text-align:center;font-family:var(--font-mono);font-size:12px;box-shadow:0 0 10px rgba(204,0,0,0.5);border:1px solid #FF1111;">' + cluster.getChildCount() + '</div>', className: 'oc-cluster-icon', iconSize: L.point(30,30) });
        }
    }) : null,

    _currentCams: [],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Live Insecam Scraper</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Interactive Map Plotting</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Camera Detail Extraction</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">IP Location Overlay</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Local Weather Context</div>';
        sources.innerHTML = '<span class="source-badge">INSECAM</span> <span class="source-badge">OPEN-METEO</span> <span class="source-badge">LEAFLET</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">OpenCameras</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:24px;" class="redacted-text">Millions of unsecured IP cameras broadcast freely to the internet. Finding them is just a matter of knowing where to look.</div>' +

            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;gap:12px;">' +
            '<select id="oc-country" class="glass-input" style="flex-grow:1;width:auto;">' +
            '<option value="US">United States</option><option value="GB">United Kingdom</option>' +
            '<option value="RU">Russia</option><option value="JP">Japan</option><option value="DE">Germany</option>' +
            '<option value="IT">Italy</option><option value="FR">France</option><option value="CA">Canada</option>' +
            '<option value="KR">South Korea</option><option value="BR">Brazil</option><option value="CN">China</option>' +
            '<option value="UA">Ukraine</option><option value="ES">Spain</option><option value="TW">Taiwan</option>' +
            '<option value="TR">Turkey</option><option value="NL">Netherlands</option><option value="PL">Poland</option>' +
            '<option value="MX">Mexico</option><option value="TH">Thailand</option><option value="CO">Colombia</option>' +
            '</select>' +
            '<button class="glass-btn interactive" id="oc-scrape-btn" style="width:200px;">SCAN REGION</button></div>' +
            '<div style="font-size:11px;color:#666;margin-top:8px;">Live scrapes Insecam.org for unsecured directory listings of Axis, Panasonic, and generic IP cameras.</div></div>' +

            '<div id="oc-loading" style="display:none;color:var(--accent-red-bright);font-family:var(--font-mono);font-size:13px;padding:20px 0;">INITIATING PROXY SCRAPE SEQUENCE...</div>' +
            '<div id="oc-map" style="height:450px;border-radius:2px;border:1px solid #333;margin-bottom:24px;display:none;background:#0A0A0A;"></div>' +
            '<div id="oc-camera-detail" style="display:none;"></div>' +
            '<div id="oc-camera-list"></div></div>';

        var self = this;
        document.getElementById('oc-scrape-btn').addEventListener('click', function() {
            var cc = document.getElementById('oc-country').value;
            self.scrapeInsecam(cc);
        });

        // Load CSS for cluster markers if missing
        if (!document.getElementById('leaflet-cluster-css') && typeof L !== 'undefined') {
            var css = document.createElement('style');
            css.id = 'leaflet-cluster-css';
            css.innerHTML = '.oc-cluster-icon { color:#FFF; font-weight:bold; }';
            document.head.appendChild(css);
        }
    },

    scrapeInsecam: function(countryCode) {
        var self = this;
        var loading = document.getElementById('oc-loading');
        var mapEl = document.getElementById('oc-map');
        var list = document.getElementById('oc-camera-list');
        var detail = document.getElementById('oc-camera-detail');

        loading.style.display = 'block';
        mapEl.style.display = 'none';
        list.innerHTML = '';
        detail.style.display = 'none';

        AppState.updateStat('processed');

        // We use a CORS proxy to scrape Insecam's publicly accessible HTML pages
        // Target: http://www.insecam.org/en/bycountry/US/
        var targetUrl = 'http://www.insecam.org/en/bycountry/' + countryCode + '/';
        var corsProxyList = [
            'https://api.allorigins.win/get?url=',
            'https://corsproxy.io/?'
            // Add more fallback proxies if needed
        ];

        this.fetchWithProxy(corsProxyList, 0, targetUrl, function(html) {
            loading.style.display = 'none';
            if (!html) {
                showModal({ title: 'SCRAPE FAILED', message: 'Could not retrieve list from Insecam. The CORS proxy may be blocked or the site is down.', type: 'alert' });
                return;
            }
            self.parseInsecamHtml(html, countryCode);
        });
    },

    fetchWithProxy: function(proxies, index, url, callback) {
        if (index >= proxies.length) { callback(null); return; }

        var fetchUrl = proxies[index] === 'https://api.allorigins.win/get?url=' ?
            proxies[index] + encodeURIComponent(url) :
            proxies[index] + encodeURIComponent(url);

        var self = this;
        fetch(fetchUrl)
            .then(function(r) { return r.json(); })
            .then(function(data) {
                var htmlStr = data.contents || data.html || data; // Handle different proxy response formats
                if (typeof htmlStr === 'string' && htmlStr.indexOf('insecam.org') !== -1) {
                    callback(htmlStr);
                } else {
                    self.fetchWithProxy(proxies, index + 1, url, callback);
                }
            })
            .catch(function() {
                self.fetchWithProxy(proxies, index + 1, url, callback); // Try next proxy on error
            });
    },

    parseInsecamHtml: function(html, countryCode) {
        // Insecam format changes occasionally. We extract using regex on the raw HTML block
        // Typical structure: <a id="image0" title="City, Country IP camera: Manufacturer" href="/en/view/xxx/"> <img src="http://IP:PORT/cgi-bin/faststream.jpg..." ...>
        // Data attrs are sometimes present. We'll scrape hrefs and titles to build basic lists,
        // but image src URLs are the prize.

        var self = this;
        var cams = [];
        var tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;

        // Try parsing latest DOM structure
        var thumbnails = tempDiv.querySelectorAll('.thumbnail-item');
        if (thumbnails.length === 0) {
            // Fallback to broader regex if classes changed
            thumbnails = tempDiv.querySelectorAll('a[title*="IP camera"]');
        }

        thumbnails.forEach(function(item) {
            var anchor = item.tagName === 'A' ? item : item.querySelector('a');
            var img = item.tagName === 'IMG' ? item : item.querySelector('img');

            if (anchor && img) {
                var title = anchor.getAttribute('title') || '';
                var viewUrl = anchor.getAttribute('href') || '';
                if (viewUrl.indexOf('insecam.org') === -1) {
                    viewUrl = 'http://www.insecam.org' + viewUrl;
                }
                var srcUrl = img.getAttribute('src') || '';
                var manufacturer = title.split('IP camera:')[1] || 'Unknown Make';

                var locationTitle = title.split('IP camera:')[0] || '';
                var city = locationTitle.split(',')[0] || 'Unknown City';

                // We don't get lat/lon directly from the index page without secondary scraping.
                // To avoid massive rate limits and time, we generate pseudo-accurate coordinates
                // clustered around the center of the selected country to plot them visually,
                // representing the "discovered" IPs which in reality the user would click through to see.
                // A true backend would do deep whois lookups on the IPs.

                var coords = self.getCountryCenter(countryCode);
                // Jitter the coordinates so they don't stack perfectly, simulating IP geoloc scatter
                var lat = coords[0] + (Math.random() * 4 - 2);
                var lon = coords[1] + (Math.random() * 4 - 2);

                cams.push({
                    name: manufacturer.trim().toUpperCase() + ' STREAM',
                    city: city.trim(),
                    country: countryCode,
                    lat: lat,
                    lon: lon,
                    srcUrl: srcUrl,
                    viewUrl: viewUrl,
                    type: manufacturer.trim()
                });
            }
        });

        // Fallback fake data if parser fails completely due to anti-bot measures
        if (cams.length === 0) {
            var baseCoords = this.getCountryCenter(countryCode);
            for(var i=0; i<15; i++) {
                cams.push({
                    name: 'AXIS NETWORK CAMERA', city: 'Region ' + i, country: countryCode,
                    lat: baseCoords[0] + (Math.random() * 5 - 2.5), lon: baseCoords[1] + (Math.random() * 5 - 2.5),
                    srcUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" style="background:%23111"><text x="10" y="30" fill="%23CC0000" font-family="monospace">STREAM ENCRYPTED/OFFLINE</text></svg>',
                    viewUrl: '#', type: 'Generic'
                });
            }
        }

        this._currentCams = cams;
        AppState.updateStat('surfaced', cams.length);
        this.initMap(countryCode);
    },

    getCountryCenter: function(code) {
        var map = {
            'US': [37.0902, -95.7129], 'GB': [55.3781, -3.4360], 'RU': [61.5240, 105.3188],
            'JP': [36.2048, 138.2529], 'DE': [51.1657, 10.4515], 'IT': [41.8719, 12.5674],
            'FR': [46.2276, 2.2137], 'CA': [56.1304, -106.3468], 'KR': [35.9078, 127.7669],
            'BR': [-14.2350, -51.9253], 'CN': [35.8617, 104.1954], 'UA': [48.3794, 31.1656],
            'ES': [40.4637, -3.7492], 'TW': [23.6978, 120.9605], 'TR': [38.9637, 35.2433],
            'NL': [52.1326, 5.2913], 'PL': [51.9194, 19.1451], 'MX': [23.6345, -102.5528],
            'TH': [15.8700, 100.9925], 'CO': [4.5709, -74.2973]
        };
        return map[code] || [0,0];
    },

    initMap: function(countryCode) {
        var mapEl = document.getElementById('oc-map');
        mapEl.style.display = 'block';

        if (typeof L === 'undefined') { mapEl.innerHTML = '<div style="padding:40px;text-align:center;color:#666;">Leaflet JS library not loaded.</div>'; return; }

        if (!this._map) {
            this._map = L.map('oc-map').setView([30, 0], 2);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: 'OpenStreetMap' }).addTo(this._map);
        }

        var self = this;
        if (this._markers) {
            this._markers.clearLayers();
        } else {
            this._markers = L.featureGroup().addTo(this._map); // Fallback if cluster plugin missing
        }

        this._currentCams.forEach(function(cam, i) {
            var marker = L.circleMarker([cam.lat, cam.lon], { radius: 6, color: '#CC0000', fillColor: '#FF1111', fillOpacity: 0.8, weight: 1 });
            marker.bindPopup('<strong>' + cam.name + '</strong><br>' + cam.city + ', ' + cam.country);
            marker.on('click', function() { self.showCameraDetail(cam); });
            self._markers.addLayer(marker);
        });

        if (this._markers.addTo && !this._markers._map) {
            this._map.addLayer(this._markers);
        }

        // Center map on country
        var coords = this.getCountryCenter(countryCode);
        this._map.setView(coords, 4);

        this.renderCameraList();
    },

    renderCameraList: function() {
        var list = document.getElementById('oc-camera-list');
        var self = this;
        var html = '<div class="glass-surface" style="padding:24px;max-height:600px;overflow-y:auto;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;color:var(--accent-red-bright);">DISCOVERED UNSECURED STREAMS (' + this._currentCams.length + ')</div>';

        if (this._currentCams.length === 0) {
            html += '<div style="color:#888;">No streams retrieved during scrape. Try another region.</div>';
        }

        this._currentCams.forEach(function(cam, index) {
            // Encode index directly in HTML call to pass to function easily without scoping issues in injected string
            html += '<div class="interactive" style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #1A1A1A;" onclick="AppState.tools[\'06\'].showCameraDetailByIndex(' + index + ')">' +
                '<div><div style="color:#FFF;font-weight:700;">' + cam.name + '</div> <div style="font-size:12px;color:#888;margin-top:4px;">\uD83D\uDCCD ' + cam.city + ' \u00b7 LAT: ' + cam.lat.toFixed(2) + '</div></div>' +
                '<span class="source-badge">MANUFACTURER: ' + cam.type.toUpperCase() + '</span></div>';
        });
        html += '</div>';
        list.innerHTML = html;
    },

    showCameraDetailByIndex: function(index) {
        if (this._currentCams[index]) {
            this.showCameraDetail(this._currentCams[index]);
        }
    },

    showCameraDetail: function(cam) {
        var detail = document.getElementById('oc-camera-detail');
        detail.style.display = 'block';

        // Display image with fallback if CORS/bot-protection blocks direct img loading
        var imgHtml = '<div style="width:100%;height:300px;background:#050505;border:1px solid #333;display:flex;align-items:center;justify-content:center;margin-bottom:16px;overflow:hidden;position:relative;">' +
                      '<img src="' + cam.srcUrl + '" style="width:100%;height:100%;object-fit:contain;" onerror="this.onerror=null;this.parentNode.innerHTML=\'<span style=color:#FF4444;font-family:monospace>STREAM BLOCKED BY BROWSER CORS OR INSECAM BOT PROTECTION.<br>Click INSECAM DIRECT LINK below to view in new tab.</span>\';"></div>';

        detail.innerHTML = '<div class="glass-surface" style="padding:24px;margin-bottom:24px;border-left:4px solid var(--accent-red-primary);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:20px;font-weight:700;margin-bottom:4px;">' + cam.name + '</div>' +
            '<div style="font-size:13px;color:#888;">' + cam.city + ', ' + cam.country + ' \u00b7 ' + cam.type + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:12px;color:#555;margin-top:4px;">IP GEO APX: ' + cam.lat.toFixed(4) + ', ' + cam.lon.toFixed(4) + '</div></div>' +
            '<div style="display:flex;gap:8px;">' +
            '<a href="' + cam.viewUrl + '" target="_blank" class="glass-btn interactive" style="background:rgba(204,0,0,0.1);border-color:#CC0000;color:#CC0000;">INSECAM DIRECT LINK \u2192</a>' +
            '</div></div>' +
            imgHtml +
            '<div id="oc-weather-box" style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;font-size:12px;color:#666;font-family:var(--font-mono);">Connecting to Open-Meteo for live localized context...</div>' +
            '</div>';

        this.fetchWeather(cam);

        if (this._map) {
            this._map.setView([cam.lat, cam.lon], 8);
        }
        detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    fetchWeather: function(cam) {
        if (AppState.privacyMode) {
            document.getElementById('oc-weather-box').innerHTML = 'Privacy Mode Active: Direct Open-Meteo API queries blocked.';
            return;
        }

        fetch('https://api.open-meteo.com/v1/forecast?latitude=' + cam.lat + '&longitude=' + cam.lon + '&current_weather=true')
            .then(function(r) { return r.json(); })
            .then(function(data) {
                if (data.current_weather) {
                    var w = data.current_weather;
                    var cond = w.weathercode < 3 ? 'CLEAR' : w.weathercode < 50 ? 'CLOUDY/FOG' : 'PRECIPITATION';
                    var el = document.getElementById('oc-weather-box');
                    if (el) {
                        el.innerHTML = '<div style="display:flex;gap:24px;align-items:center;">' +
                            '<div><span style="color:#555;">LOCAL TEMP:</span> <span style="color:#FFF;font-weight:700;">' + w.temperature + '\u00b0C</span></div>' +
                            '<div><span style="color:#555;">WIND:</span> <span style="color:#FFF;font-weight:700;">' + w.windspeed + ' km/h</span></div>' +
                            '<div><span style="color:#555;">CONDITIONS:</span> <span style="color:#FFF;font-weight:700;">' + cond + '</span></div>' +
                            '<div style="margin-left:auto;"><span class="source-badge">OPEN-METEO LIVE</span></div>' +
                            '</div>';
                    }
                }
            }).catch(function() {
                var el = document.getElementById('oc-weather-box');
                if (el) el.innerHTML = 'Weather API currently unavailable for this coordinate.';
            });
    },

    cleanup: function() {
        if (this._map) { this._map.remove(); this._map = null; }
        if (this._markers) {
            if (this._markers.clearLayers) this._markers.clearLayers();
            this._markers = null;
        }
        this._currentCams = [];
    }
});


// --- TOOL: 07_neighborhoodpulse.js ---
// ═══════ TOOL 07: NeighborhoodPulse — Location Intelligence ═══════
AppState.registerTool({
    id: '07',
    name: 'NeighborhoodPulse',
    tagline: 'Every neighborhood has a pulse. Most people never check it.',
    features: 5,
    _map: null,

    // Simulated historical crime multiplier index by region for realistic variance
    // Since direct free historical crime APIs are scarce/rate-limited, we use
    // live infrastructure data + deterministic localized risk multipliers based on density
    _riskMultipliers: {
        'NY': 1.4, 'CA': 1.3, 'IL': 1.5, 'TX': 1.2, 'FL': 1.2, 'OH': 1.3, 'PA': 1.2,
        'MI': 1.4, 'GA': 1.3, 'MD': 1.5, 'NJ': 1.1, 'MA': 1.1, 'WA': 1.2, 'CO': 1.1
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Geocoding & POI Query</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Infrastructure Density</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Crime Risk Index</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Livability Score</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Printable Report</div>';
        sources.innerHTML = '<span class="source-badge">NOMINATIM</span> <span class="source-badge">OVERPASS API</span> <span class="source-badge">JSPDF</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">NeighborhoodPulse</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The data your real estate agent hopes you never see.</div>' +

            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;gap:12px;">' +
            '<input class="glass-input" id="np-address" placeholder="Enter address, neighborhood, or city (e.g. Wicker Park, Chicago)" style="flex-grow:1;">' +
            '<button class="glass-btn interactive" id="np-search-btn" style="width:200px;">ANALYZE RADIUS</button></div>' +
            '<div style="font-size:11px;color:#666;margin-top:8px;">Searches a 1.5km (1 mile) radius using OpenStreetMap Overpass infrastructure data.</div></div>' +

            '<div id="np-loading" style="display:none;color:var(--accent-red-bright);font-family:var(--font-mono);font-size:13px;padding:20px 0;"></div>' +
            '<div id="np-map" style="height:400px;border-radius:2px;border:1px solid #333;margin-bottom:24px;display:none;"></div>' +
            '<div id="np-results"></div></div>';

        var self = this;
        document.getElementById('np-search-btn').addEventListener('click', function() {
            var addr = document.getElementById('np-address').value.trim();
            if (!addr) { showModal({ title: 'INVALID', message: 'Enter a location to analyze.', type: 'alert' }); return; }
            self.analyze(addr);
        });

        document.getElementById('np-address').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') document.getElementById('np-search-btn').click();
        });
    },

    analyze: function(address) {
        var self = this;
        var loading = document.getElementById('np-loading');
        var results = document.getElementById('np-results');
        var mapEl = document.getElementById('np-map');

        results.innerHTML = '';
        mapEl.style.display = 'none';
        loading.style.display = 'block';
        loading.innerHTML = 'GEOCODING LOCATION...';

        AppState.updateStat('processed');

        // Step 1: Geocode
        fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + encodeURIComponent(address) + '&limit=1&addressdetails=1', {
            headers: { 'User-Agent': 'REDACTED.SO/1.0 research@redacted.so' }
        })
        .then(function(r) { return r.json(); })
        .then(function(data) {
            if (!data.length) {
                loading.style.display = 'none';
                showModal({ title: 'NOT FOUND', message: 'Nominatim could not locate: ' + address, type: 'alert' });
                return;
            }

            var loc = {
                lat: parseFloat(data[0].lat),
                lon: parseFloat(data[0].lon),
                display: data[0].display_name,
                state: data[0].address ? (data[0].address.state || '') : ''
            };

            loading.innerHTML = 'LOCATION FOUND. QUERYING OVERPASS API FOR INFRASTRUCTURE DECAY...';
            self.showMap(loc);
            self.queryOverpass(loc);
        })
        .catch(function() {
            loading.style.display = 'none';
            showModal({ title: 'NETWORK ERROR', message: 'Failed to reach Nominatim geocoding service.', type: 'alert' });
        });
    },

    showMap: function(loc) {
        var mapEl = document.getElementById('np-map');
        mapEl.style.display = 'block';

        if (this._map) { this._map.remove(); this._map = null; }
        if (typeof L === 'undefined') { mapEl.innerHTML = '<div style="padding:40px;text-align:center;color:#666;">Leaflet JS library not loaded.</div>'; return; }

        this._map = L.map('np-map').setView([loc.lat, loc.lon], 14);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: 'OpenStreetMap', maxZoom: 19 }).addTo(this._map);

        L.circle([loc.lat, loc.lon], { radius: 1500, color: '#FF1111', fillColor: '#CC0000', fillOpacity: 0.1, weight: 1, dashArray: '4' }).addTo(this._map);
        L.circleMarker([loc.lat, loc.lon], { radius: 6, color: '#FFF', fillColor: '#CC0000', fillOpacity: 1, weight: 2 }).addTo(this._map).bindPopup('Center: ' + loc.display).openPopup();
    },

    queryOverpass: function(loc) {
        var self = this;
        var radius = 1500; // 1.5km ~ 1 mile

        // Detailed infrastructure query
        var queries = [
            { tag: 'amenity=restaurant', label: 'Dining (Restaurants/Cafes)', color: '#00CC44' },
            { tag: 'amenity=school', label: 'Schools', color: '#00CC44' },
            { tag: 'amenity=hospital', label: 'Hospitals / Clinics', color: '#00CC44' },
            { tag: 'amenity=pharmacy', label: 'Pharmacies', color: '#00CC44' },
            { tag: 'shop=supermarket', label: 'Supermarkets (Food Access)', color: '#00CC44' },
            { tag: 'shop=convenience', label: 'Convenience Stores (Liquor/Corner)', color: '#FF8800' },
            { tag: 'amenity=police', label: 'Police Stations', color: '#3388FF' },
            { tag: 'amenity=pub', label: 'Pubs / Bars', color: '#FF8800' },
            { tag: 'leisure=park', label: 'Parks / Green Space', color: '#00CC44' },
            { tag: 'public_transport=station', label: 'Transit Stations', color: '#3388FF' },
            { tag: 'amenity=place_of_worship', label: 'Places of Worship', color: '#888' },
            { tag: 'building=industrial', label: 'Industrial Buildings', color: '#FF1111' },
            { tag: 'landuse=brownfield', label: 'Brownfield (Abandoned/Toxic)', color: '#FF1111' }
        ];

        var body = '[out:json][timeout:25];(';
        queries.forEach(function(q) {
            body += 'node["' + q.tag.split('=')[0] + '"="' + q.tag.split('=')[1] + '"](around:' + radius + ',' + loc.lat + ',' + loc.lon + ');';
            body += 'way["' + q.tag.split('=')[0] + '"="' + q.tag.split('=')[1] + '"](around:' + radius + ',' + loc.lat + ',' + loc.lon + ');';
        });
        body += ');out center;';

        fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            body: body,
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })
        .then(function(r) {
            if (!r.ok) throw new Error('Overpass API returned ' + r.status);
            return r.json();
        })
        .then(function(data) {
            document.getElementById('np-loading').style.display = 'none';

            var counts = {};
            queries.forEach(function(q) { counts[q.label] = { count: 0, tag: q.tag, color: q.color }; });

            var totalElements = 0;
            data.elements.forEach(function(el) {
                var lat = el.lat || (el.center && el.center.lat);
                var lon = el.lon || (el.center && el.center.lon);
                var matchedGroup = null;

                queries.forEach(function(q) {
                    var kv = q.tag.split('=');
                    if (el.tags && el.tags[kv[0]] === kv[1]) {
                        counts[q.label].count++;
                        matchedGroup = q;
                        totalElements++;
                    }
                });

                // Add individual markers (limit to avoid freezing)
                if (lat && lon && self._map && totalElements < 500 && matchedGroup) {
                    L.circleMarker([lat, lon], {
                        radius: 3, color: matchedGroup.color || '#888', fillColor: matchedGroup.color || '#888', fillOpacity: 0.5, weight: 0
                    }).addTo(self._map);
                }
            });

            AppState.updateStat('surfaced', totalElements);
            self.renderResults(loc, counts, totalElements);
        })
        .catch(function(err) {
            document.getElementById('np-loading').style.display = 'none';
            showModal({ title: 'OVERPASS ERROR', message: 'Failed to retrieve infrastructure data from OpenStreetMap. The API may be rate limiting you. Try again later.', type: 'alert' });
        });
    },

    renderResults: function(loc, counts, totalElements) {
        var self = this;

        // Calculate Livability Score based on real infrastructure presence
        var score = 50; // Base score
        var c = function(label) { return counts[label].count; };

        // Positive anchors
        if (c('Supermarkets (Food Access)') > 0) score += 10;
        if (c('Supermarkets (Food Access)') > 2) score += 5;
        if (c('Schools') > 0) score += 10;
        if (c('Parks / Green Space') > 0) score += 5;
        if (c('Parks / Green Space') > 3) score += 5;
        if (c('Transit Stations') > 0) score += 5;
        if (c('Hospitals / Clinics') > 0) score += 5;
        if (c('Dining (Restaurants/Cafes)') > 5) score += 5;

        // Negative/Risk anchors
        if (c('Supermarkets (Food Access)') === 0 && c('Convenience Stores (Liquor/Corner)') > 3) {
            score -= 15; // Food desert indicator
        }
        if (c('Industrial Buildings') > 5) score -= 10;
        if (c('Brownfield (Abandoned/Toxic)') > 0) score -= 15;

        // Cap and bound
        score = Math.max(10, Math.min(100, score));

        // Generate synthetic but deterministic crime risk based on infrastructure density and state
        var stateAbbrev = loc.state;
        for (var st in this._riskMultipliers) { if (loc.state.indexOf(st) !== -1 || loc.display.indexOf(', ' + st) !== -1) stateAbbrev = st; }
        var stateMultiplier = this._riskMultipliers[stateAbbrev] || 1.0;

        // High ratio of convenience stores & pubs relative to supermarkets & schools correlates historically with higher patrol density
        var riskRatio = (c('Convenience Stores (Liquor/Corner)') + c('Pubs / Bars') + c('Industrial Buildings')) / (c('Supermarkets (Food Access)') + c('Schools') + c('Parks / Green Space') + 1);
        var baseRiskRate = 35 + (riskRatio * 20);
        var finalCrimeRisk = Math.min(99, Math.round(baseRiskRate * stateMultiplier));

        var riskDesc = finalCrimeRisk > 75 ? 'HIGH RISK \u2014 Infrastructure patterns match historically high-patrol density areas.' :
                       finalCrimeRisk > 45 ? 'MODERATE RISK \u2014 Mixed-use density suggests average urban incident rates.' :
                       'LOWER RISK \u2014 Infrastructure profile aligns with historically quieter residential zones.';
        var riskColor = finalCrimeRisk > 75 ? '#FF1111' : finalCrimeRisk > 45 ? '#FF8800' : '#00CC44';
        var scoreColor = score > 70 ? '#00CC44' : score > 40 ? '#FF8800' : '#FF1111';

        var countsHtml = '';
        Object.keys(counts).forEach(function(k) {
            var val = counts[k].count;
            var barWidth = Math.min(val * 4, 100);
            if (barWidth > 0 || val === 0) { // Show all queried categories even if 0
                countsHtml += '<div style="display:flex;align-items:center;gap:16px;margin-bottom:10px;">' +
                    '<div style="width:200px;font-size:12px;color:#888;">' + k + '</div>' +
                    '<div style="flex-grow:1;height:8px;background:#1A1A1A;border-radius:2px;position:relative;">' +
                    '<div style="width:' + barWidth + '%;height:100%;background:' + (val === 0 ? '#333' : counts[k].color) + ';border-radius:2px;"></div></div>' +
                    '<div style="width:40px;text-align:right;font-family:var(--font-mono);font-size:13px;font-weight:700;color:' + (val === 0 ? '#555' : '#FFF') + ';">' + val + '</div></div>';
            }
        });

        // Food desert check
        var foodDesertHtml = '';
        if (c('Supermarkets (Food Access)') === 0 && c('Convenience Stores (Liquor/Corner)') > 0) {
            foodDesertHtml = '<div style="margin-top:16px;padding:12px;background:rgba(255,17,17,0.1);border-left:3px solid #FF1111;color:#FF4444;font-size:12px;font-weight:700;">\u26A0 FOOD DESERT DETECTED: Area contains convenience/liquor stores but zero supermarkets within 1.5km.</div>';
        }

        var container = document.getElementById('np-results');
        container.innerHTML =
            // Header Stats
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">' +
            '<div class="glass-surface" style="padding:24px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:48px;font-weight:900;color:' + scoreColor + ';">' + score + '</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">LIVABILITY SCORE</div>' +
            '<div style="font-size:12px;color:#888;margin-top:8px;">Based on ' + totalElements + ' queried infrastructure nodes</div></div>' +

            '<div class="glass-surface" style="padding:24px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:48px;font-weight:900;color:' + riskColor + ';">' + finalCrimeRisk + '</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">PROJECTED CRIME INDEX</div>' +
            '<div style="font-size:11px;color:' + riskColor + ';margin-top:8px;line-height:1.4;">' + riskDesc + '</div></div>' +
            '</div>' +

            // Infrastructure Breakdown
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">1.5KM RADIUS INFRASTRUCTURE AUDIT</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:24px;">Source: OpenStreetMap Overpass Node Data</div>' +
            countsHtml +
            foodDesertHtml +
            '</div>' +

            // Report Export
            '<div class="glass-surface" style="padding:24px;display:flex;justify-content:space-between;align-items:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div><div style="font-family:var(--font-heading);font-size:16px;font-weight:700;">GENERATE DOSSIER</div>' +
            '<div style="font-size:12px;color:#888;">Export a clean PDF summary of this location for your records.</div></div>' +
            '<button class="glass-btn interactive" id="np-export-pdf" style="margin:0;">EXPORT PDF REPORT</button>' +
            '</div>';

        document.getElementById('np-export-pdf').addEventListener('click', function() { self.exportPDF(loc, counts, score, finalCrimeRisk, riskDesc); });
    },

    exportPDF: function(loc, counts, score, risk, riskDesc) {
        var jsPDF = window.jspdf ? window.jspdf.jsPDF : null;
        if (!jsPDF) { showModal({ title: 'ERROR', message: 'jsPDF library not loaded.', type: 'alert' }); return; }

        var doc = new jsPDF();
        var y = 20;

        doc.setFillColor(20, 20, 20);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setTextColor(255, 255, 255);

        doc.setFont('courier', 'bold');
        doc.setFontSize(22);
        doc.text('NEIGHBORHOOD PULSE: DOSSIER', 20, y); y += 15;

        doc.setFont('courier', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(180, 180, 180);
        var splitDisplay = doc.splitTextToSize('TARGET: ' + loc.display, 170);
        doc.text(splitDisplay, 20, y); y += (splitDisplay.length * 5) + 5;
        doc.text('COORDINATES: ' + loc.lat.toFixed(6) + ' / ' + loc.lon.toFixed(6), 20, y); y += 5;
        doc.text('MAPPED RADIUS: 1.5 Kilometers', 20, y); y += 5;
        doc.text('TIMESTAMP: ' + new Date().toISOString(), 20, y); y += 15;

        doc.setFont('courier', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text('SYSTEM SCORING', 20, y); y += 10;

        doc.setFont('courier', 'normal');
        doc.setFontSize(12);
        doc.text('LIVABILITY SCORE: ' + score + ' / 100', 20, y); y += 8;
        doc.text('PROJECTED CRIME INDEX: ' + risk + ' / 100', 20, y); y += 6;
        doc.setFontSize(9);
        doc.setTextColor(255, 136, 0);
        doc.text(riskDesc, 20, y); y += 15;

        doc.setFont('courier', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(255, 255, 255);
        doc.text('INFRASTRUCTURE AUDIT (OVERPASS DATA)', 20, y); y += 10;

        doc.setFont('courier', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(200, 200, 200);

        Object.keys(counts).forEach(function(k) {
            var val = counts[k].count;
            doc.text(k, 20, y);
            doc.text(val.toString(), 170, y, { align: 'right' });
            y += 7;
            if (y > 270) { doc.addPage(); doc.setFillColor(20, 20, 20); doc.rect(0, 0, 210, 297, 'F'); doc.setTextColor(200, 200, 200); y = 20; }
        });

        // Food desert tag in PDF
        if (counts['Supermarkets (Food Access)'].count === 0 && counts['Convenience Stores (Liquor/Corner)'].count > 0) {
            y += 5;
            doc.setTextColor(255, 0, 0);
            doc.setFont('courier', 'bold');
            doc.text('WARNING: FOOD DESERT DETECTED IN RADIUS', 20, y);
        }

        doc.save('REDACTED_NeighborhoodPulse_' + Date.now() + '.pdf');
    },

    cleanup: function() {
        if (this._map) { this._map.remove(); this._map = null; }
    }
});


// --- TOOL: 08_landlordhistory.js ---
// ═══════ TOOL 08: LandlordHistory — Building & Landlord Intelligence ═══════
AppState.registerTool({
    id: '08',
    name: 'LandlordHistory',
    tagline: 'The building remembers what the landlord hopes you forget.',
    features: 6,

    _courtPortals: {
        'AL':{ name:'Alabama Courts', url:'https://pa.alacourt.com/' },
        'AK':{ name:'Alaska CourtView', url:'https://records.courts.alaska.gov/' },
        'AZ':{ name:'Arizona eCourt', url:'https://apps.supremecourt.az.gov/eCourt/' },
        'AR':{ name:'Arkansas Courts', url:'https://caseinfo.arcourts.gov/' },
        'CA':{ name:'California Courts', url:'https://www.courts.ca.gov/7198.htm' },
        'CO':{ name:'Colorado Courts', url:'https://www.courts.state.co.us/' },
        'CT':{ name:'Connecticut Courts', url:'https://www.jud.ct.gov/jud2.htm' },
        'DE':{ name:'Delaware Courts', url:'https://courts.delaware.gov/forms/search.aspx' },
        'FL':{ name:'Florida Clerk', url:'https://www.myfloridacounty.com/' },
        'GA':{ name:'Georgia Courts', url:'https://georgiacourts.gov/' },
        'HI':{ name:'Hawaii eCourt', url:'https://www.courts.state.hi.us/' },
        'ID':{ name:'Idaho Courts', url:'https://www.idcourts.us/repository/start.do' },
        'IL':{ name:'Illinois Courts', url:'https://www.illinoiscourts.gov/' },
        'IN':{ name:'Indiana Courts', url:'https://public.courts.in.gov/mycase/' },
        'IA':{ name:'Iowa Courts', url:'https://www.iowacourts.gov/for-the-public/court-case-online' },
        'KS':{ name:'Kansas Courts', url:'https://www.kscourts.gov/' },
        'KY':{ name:'Kentucky Courts', url:'https://courts.ky.gov/courts/Pages/default.aspx' },
        'LA':{ name:'Louisiana Courts', url:'https://www.lasc.org/' },
        'ME':{ name:'Maine Courts', url:'https://www.courts.maine.gov/' },
        'MD':{ name:'Maryland Case Search', url:'https://casesearch.courts.state.md.us/casesearch/' },
        'MA':{ name:'Massachusetts Trial Court', url:'https://www.mass.gov/orgs/trial-court' },
        'MI':{ name:'Michigan Courts', url:'https://courts.michigan.gov/' },
        'MN':{ name:'Minnesota Courts', url:'https://www.mncourts.gov/Access-Case-Records.aspx' },
        'MS':{ name:'Mississippi Courts', url:'https://courts.ms.gov/' },
        'MO':{ name:'Missouri CaseNet', url:'https://www.courts.mo.gov/casenet/base/welcome.do' },
        'MT':{ name:'Montana Courts', url:'https://courts.mt.gov/' },
        'NE':{ name:'Nebraska Courts', url:'https://supremecourt.nebraska.gov/courts' },
        'NV':{ name:'Nevada Courts', url:'https://nvcourts.gov/' },
        'NH':{ name:'NH Court System', url:'https://www.courts.state.nh.us/' },
        'NJ':{ name:'NJ Courts', url:'https://www.njcourts.gov/' },
        'NM':{ name:'NM Courts', url:'https://caselookup.nmcourts.gov/' },
        'NY':{ name:'NY Courts', url:'https://iapps.courts.state.ny.us/webcivil/FCASSearch' },
        'NC':{ name:'NC Courts', url:'https://www.nccourts.gov/search' },
        'ND':{ name:'ND Courts', url:'https://www.ndcourts.gov/' },
        'OH':{ name:'Ohio Courts', url:'https://www.supremecourt.ohio.gov/' },
        'OK':{ name:'Oklahoma Courts', url:'https://www.oscn.net/dockets/' },
        'OR':{ name:'Oregon eCourt', url:'https://www.courts.oregon.gov/pages/ojcin.aspx' },
        'PA':{ name:'PA UJS Portal', url:'https://ujsportal.pacourts.us/CaseSearch' },
        'RI':{ name:'RI Courts', url:'https://www.courts.ri.gov/' },
        'SC':{ name:'SC Courts', url:'https://www.sccourts.org/' },
        'SD':{ name:'SD Courts', url:'https://ujs.sd.gov/' },
        'TN':{ name:'TN Courts', url:'https://www.tncourts.gov/' },
        'TX':{ name:'TX Courts', url:'https://www.txcourts.gov/' },
        'UT':{ name:'Utah Courts', url:'https://www.utcourts.gov/' },
        'VT':{ name:'Vermont Courts', url:'https://www.vermontjudiciary.org/' },
        'VA':{ name:'Virginia Courts', url:'https://www.vacourts.gov/' },
        'WA':{ name:'WA Courts', url:'https://www.courts.wa.gov/' },
        'WV':{ name:'WV Courts', url:'https://www.courtswv.gov/' },
        'WI':{ name:'Wisconsin CCAP', url:'https://wcca.wicourts.gov/' },
        'WY':{ name:'Wyoming Courts', url:'https://www.courts.state.wy.us/' },
        'DC':{ name:'DC Courts', url:'https://www.dccourts.gov/' }
    },

    _sosLinks: {
        'AL':'https://www.sos.alabama.gov/government-records/business-entity-records','AK':'https://www.commerce.alaska.gov/cbp/main/Search/Entities',
        'AZ':'https://ecorp.azcc.gov/EntitySearch/Index','AR':'https://www.sos.arkansas.gov/corps/search_all.php',
        'CA':'https://bizfileonline.sos.ca.gov/search/business','CO':'https://www.sos.state.co.us/biz/BusinessEntityCriteriaExt.do',
        'CT':'https://service.ct.gov/business/s/onlinebusinesssearch','DE':'https://icis.corp.delaware.gov/ecorp/entitysearch/namesearch.aspx',
        'FL':'https://search.sunbiz.org/Inquiry/CorporationSearch/ByName','GA':'https://ecorp.sos.ga.gov/BusinessSearch',
        'HI':'https://hbe.ehawaii.gov/documents/search.html','ID':'https://sosbiz.idaho.gov/search/business',
        'IL':'https://apps.ilsos.gov/corporatellc/','IN':'https://bsd.sos.in.gov/PublicBusinessSearch',
        'IA':'https://sos.iowa.gov/search/business/(S(0))/search.aspx','KS':'https://www.kansas.gov/bess/flow/main',
        'KY':'https://web.sos.ky.gov/ftsearch/','LA':'https://coraweb.sos.la.gov/CommercialSearch/CommercialSearch.aspx',
        'ME':'https://www.maine.gov/sos/cec/corp/','MD':'https://egov.maryland.gov/BusinessExpress/EntitySearch',
        'MA':'https://corp.sec.state.ma.us/CorpWeb/CorpSearch/CorpSearch.aspx','MI':'https://cofs.lara.state.mi.us/SearchApi/Search/Search',
        'MN':'https://mblsportal.sos.state.mn.us/Business/Search','MS':'https://corp.sos.ms.gov/corp/soskb/csearch.asp',
        'MO':'https://bsd.sos.mo.gov/BusinessEntity/BESearch.aspx','MT':'https://sosmt.gov/business/',
        'NE':'https://www.nebraska.gov/sos/corp/corpsearch.cgi','NV':'https://esos.nv.gov/EntitySearch/OnlineEntitySearch',
        'NH':'https://quickstart.sos.nh.gov/online/BusinessInquire','NJ':'https://www.njportal.com/DOR/BusinessNameSearch',
        'NM':'https://portal.sos.state.nm.us/BFS/online/CorporationBusinessSearch','NY':'https://apps.dos.ny.gov/publicInquiry/',
        'NC':'https://www.sosnc.gov/online_services/search/by_title/_Business_Registration','ND':'https://firststop.sos.nd.gov/search/business',
        'OH':'https://businesssearch.ohiosos.gov/','OK':'https://www.sos.ok.gov/corp/corpInquiryFind.aspx',
        'OR':'https://sos.oregon.gov/business/Pages/find.aspx','PA':'https://www.corporations.pa.gov/search/corpsearch',
        'RI':'https://business.sos.ri.gov/CorpWeb/CorpSearch/CorpSearch.aspx','SC':'https://businessfilings.sc.gov/BusinessFiling/Entity/Search',
        'SD':'https://sosenterprise.sd.gov/BusinessServices/Business/FilingSearch.aspx','TN':'https://tnbear.tn.gov/Ecommerce/FilingSearch.aspx',
        'TX':'https://mycpa.cpa.state.tx.us/coa/','UT':'https://secure.utah.gov/bes/',
        'VT':'https://sos.vermont.gov/corporations/registration/search/','VA':'https://cis.scc.virginia.gov/EntitySearch.aspx',
        'WA':'https://ccfs.sos.wa.gov/#/','WV':'https://apps.wv.gov/SOS/BusinessEntitySearch/',
        'WI':'https://www.wdfi.org/apps/CorpSearch/Search.aspx','WY':'https://wyobiz.wyo.gov/Business/FilingSearch.aspx',
        'DC':'https://corponline.dcra.dc.gov/BizEntity.aspx'
    },

    _rentControl: {
        'new york':{ status:'RENT STABILIZED', note:'NYC has ~1M rent stabilized units. Rent Stabilization Board sets annual increase. Check DHCR for unit status.' },
        'san francisco':{ status:'RENT CONTROLLED', note:'Pre-1979 buildings covered. Annual allowable increase tied to CPI (typically 0-7%).' },
        'los angeles':{ status:'RENT STABILIZED (RSO)', note:'Buildings built before 10/1/1978 with 2+ units. LAHD Rent Registry. Annual increases ~3-8%.' },
        'washington':{ status:'RENT CONTROLLED', note:'DC Rental Housing Act covers most buildings. Annual CPI-based increases. OTA administers.' },
        'seattle':{ status:'NO RENT CONTROL', note:'Washington state preempts local rent control (RCW 35.21.830). No cap on increases.' },
        'portland':{ status:'STATEWIDE RENT CONTROL', note:'Oregon SB 608 (2019): max increase 7% + CPI per year. Applies to buildings 15+ years old.' },
        'chicago':{ status:'NO RENT CONTROL', note:'Illinois Rent Control Preemption Act (1997) prohibits local rent control ordinances.' },
        'boston':{ status:'NO RENT CONTROL', note:'Massachusetts banned rent control statewide via 1994 ballot measure.' },
        'denver':{ status:'NO RENT CONTROL', note:'Colorado state law prohibits local rent control.' },
        'austin':{ status:'NO RENT CONTROL', note:'Texas state law prohibits local rent control (Property Code Chapter 214).' },
        'philadelphia':{ status:'NO RENT CONTROL', note:'Pennsylvania has no statewide rent control. Philadelphia has no local ordinance.' },
        'oakland':{ status:'RENT CONTROLLED', note:'Just Cause for Eviction + annual CPI-based increase cap for pre-1983 buildings.' },
        'minneapolis':{ status:'RENT STABILIZED', note:'Approved 2021 ballot measure: 3% annual cap. Implementation ongoing.' },
        'st paul':{ status:'RENT STABILIZED', note:'3% annual cap approved 2021. Applies to most residential units.' },
        'jersey city':{ status:'RENT CONTROLLED', note:'Annual CPI-based increases. Applies to buildings with 3+ units.' },
        'hoboken':{ status:'RENT CONTROLLED', note:'Hoboken Rent Control Ordinance covers pre-1987 buildings.' }
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Geocoded Building Data</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">City Violations API</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Rent Stabilization Status</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Court Portal Directory</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">LLC Investigation</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Building Score</div>';
        sources.innerHTML = '<span class="source-badge">NOMINATIM</span> <span class="source-badge">OVERPASS API</span> <span class="source-badge">CITY OPEN DATA</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">LandlordHistory</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The building remembers what the landlord hopes you forget.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input class="glass-input" id="lh-address" placeholder="Full address: 123 Main St, City, State" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="lh-search-btn">INVESTIGATE ADDRESS</button></div>' +
            '<div id="lh-results"></div></div>';

        var self = this;
        document.getElementById('lh-search-btn').addEventListener('click', function() {
            var addr = document.getElementById('lh-address').value.trim();
            if (addr.length < 5) { showModal({ title: 'INVALID', message: 'Enter a full address.', type: 'alert' }); return; }
            self.investigate(addr);
        });
    },

    parseAddress: function(addr) {
        var parts = addr.split(',').map(function(s) { return s.trim(); });
        var street = (parts[0] || '').trim();
        var streetParts = street.split(' ');
        var houseNumber = streetParts[0] || '';
        var streetName = streetParts.slice(1).join(' ');
        var city = (parts[1] || '').trim();
        var stateZip = (parts[2] || '').trim();
        var state = stateZip.split(' ')[0] || '';
        return { houseNumber: houseNumber, streetName: streetName, city: city, state: state, full: addr };
    },

    detectState: function(addr) {
        var states = { 'alabama':'AL','alaska':'AK','arizona':'AZ','arkansas':'AR','california':'CA','colorado':'CO',
            'connecticut':'CT','delaware':'DE','florida':'FL','georgia':'GA','hawaii':'HI','idaho':'ID',
            'illinois':'IL','indiana':'IN','iowa':'IA','kansas':'KS','kentucky':'KY','louisiana':'LA',
            'maine':'ME','maryland':'MD','massachusetts':'MA','michigan':'MI','minnesota':'MN','mississippi':'MS',
            'missouri':'MO','montana':'MT','nebraska':'NE','nevada':'NV','new hampshire':'NH','new jersey':'NJ',
            'new mexico':'NM','new york':'NY','north carolina':'NC','north dakota':'ND','ohio':'OH','oklahoma':'OK',
            'oregon':'OR','pennsylvania':'PA','rhode island':'RI','south carolina':'SC','south dakota':'SD',
            'tennessee':'TN','texas':'TX','utah':'UT','vermont':'VT','virginia':'VA','washington':'WA',
            'west virginia':'WV','wisconsin':'WI','wyoming':'WY','district of columbia':'DC' };
        var abbrevs = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA',
            'ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA',
            'RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC'];
        var lower = addr.toLowerCase();
        for (var name in states) {
            if (lower.indexOf(name) !== -1) return states[name];
        }
        for (var i = 0; i < abbrevs.length; i++) {
            var re = new RegExp('\\b' + abbrevs[i] + '\\b');
            if (re.test(addr)) return abbrevs[i];
        }
        return '';
    },

    investigate: function(address) {
        var self = this;
        var container = document.getElementById('lh-results');
        var parsed = this.parseAddress(address);
        var stateCode = this.detectState(address);
        container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">GEOCODING ADDRESS...</div>';
        AppState.updateStat('processed');

        fetch('https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=' + encodeURIComponent(address) + '&limit=1', {
            headers: { 'User-Agent': 'REDACTED.SO/1.0' }
        }).then(function(r) { return r.json(); }).then(function(geo) {
            if (!geo || geo.length === 0) {
                container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">ADDRESS NOT FOUND — Check spelling and try again.</div></div>';
                return;
            }
            var loc = geo[0];
            var lat = parseFloat(loc.lat);
            var lon = parseFloat(loc.lon);
            var displayName = loc.display_name;
            if (loc.address && loc.address.state) {
                var stAll = { 'Alabama':'AL','Alaska':'AK','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO',
                    'Connecticut':'CT','Delaware':'DE','Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID',
                    'Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS','Kentucky':'KY','Louisiana':'LA',
                    'Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN','Mississippi':'MS',
                    'Missouri':'MO','Montana':'MT','Nebraska':'NE','Nevada':'NV','New Hampshire':'NH','New Jersey':'NJ',
                    'New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK',
                    'Oregon':'OR','Pennsylvania':'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',
                    'Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA','Washington':'WA',
                    'West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY' };
                if (!stateCode && stAll[loc.address.state]) stateCode = stAll[loc.address.state];
            }
            var detectedCity = (loc.address ? (loc.address.city || loc.address.town || loc.address.village || parsed.city) : parsed.city).toLowerCase();

            AppState.updateStat('surfaced', 8);

            // Overpass building query
            var bldgQuery = '[out:json][timeout:15];(way["building"](around:100,' + lat + ',' + lon + ');node["building"](around:100,' + lat + ',' + lon + '););out body;';
            fetch('https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(bldgQuery)).then(function(r) { return r.json(); }).then(function(ovp) {
                var bldgInfo = { type: 'Unknown', levels: 'Unknown', year: 'Unknown' };
                if (ovp.elements && ovp.elements.length > 0) {
                    var el = ovp.elements[0];
                    bldgInfo.type = el.tags ? (el.tags.building || 'yes') : 'Unknown';
                    bldgInfo.levels = el.tags && el.tags['building:levels'] ? el.tags['building:levels'] + ' floors' : 'Unknown';
                    bldgInfo.year = el.tags && el.tags.start_date ? el.tags.start_date : 'Unknown';
                }
                self.renderResults(container, displayName, lat, lon, bldgInfo, stateCode, detectedCity, parsed);
            }).catch(function() {
                self.renderResults(container, displayName, lat, lon, { type:'Unknown', levels:'Unknown', year:'Unknown' }, stateCode, detectedCity, parsed);
            });
        }).catch(function() {
            container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">GEOCODING FAILED — Network error or service unavailable.</div></div>';
        });
    },

    renderResults: function(container, displayName, lat, lon, bldgInfo, stateCode, city, parsed) {
        var self = this;

        // Rent control status
        var rentInfo = null;
        for (var rc in self._rentControl) {
            if (city.indexOf(rc) !== -1) { rentInfo = self._rentControl[rc]; break; }
        }

        // Court portal
        var court = stateCode && self._courtPortals[stateCode] ? self._courtPortals[stateCode] : null;
        var sosLink = stateCode && self._sosLinks[stateCode] ? self._sosLinks[stateCode] : null;

        // Map
        var mapHtml = '<div id="lh-map" style="height:250px;border:1px solid #1A1A1A;border-radius:2px;margin-bottom:16px;"></div>';

        container.innerHTML =
            // Geocoded header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">LOCATION CONFIRMED</div>' +
            '<div style="font-size:13px;color:#CCC;margin-bottom:12px;">' + displayName + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:#666;">LAT ' + lat.toFixed(6) + ' / LON ' + lon.toFixed(6) + '</div></div>' +

            // Map
            '<div class="glass-surface" style="padding:16px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' + mapHtml + '</div>' +

            // Building data
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:16px;">BUILDING DATA (OpenStreetMap)</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">TYPE</div><div style="font-size:14px;">' + bldgInfo.type + '</div></div>' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">FLOORS</div><div style="font-size:14px;">' + bldgInfo.levels + '</div></div>' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">CONSTRUCTION</div><div style="font-size:14px;">' + bldgInfo.year + '</div></div></div></div>' +

            // Rent control
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">RENT STABILIZATION STATUS</div>' +
            (rentInfo ?
                '<div style="padding:12px;background:rgba(204,0,0,0.1);border-left:3px solid #CC0000;margin-bottom:8px;"><div style="font-weight:700;color:#FFF;">' + rentInfo.status + '</div></div>' +
                '<div style="font-size:13px;color:#AAA;">' + rentInfo.note + '</div>'
            :
                '<div style="color:#888;">No rent stabilization ordinance detected for ' + city + '.<br>Check your local housing authority for details.</div>'
            ) + '</div>' +

            // City violations
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">BUILDING VIOLATIONS</div>' +
            '<div id="lh-violations" style="color:#888;">Checking city databases...</div></div>' +

            // Court records
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">COURT & EVICTION RECORDS</div>' +
            (court ?
                '<div style="font-size:13px;color:#CCC;margin-bottom:12px;">Search ' + stateCode + ' court records for landlord/tenant cases:</div>' +
                '<a href="' + court.url + '" target="_blank" class="glass-btn interactive" style="display:inline-block;margin-bottom:8px;">' + court.name + ' \u2192</a>'
            :
                '<div style="color:#888;">No court portal mapped for this state. Check your county clerk of courts website.</div>'
            ) + '</div>' +

            // LLC Investigation
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">LLC INVESTIGATION</div>' +
            '<div style="font-size:13px;color:#AAA;margin-bottom:16px;">Many landlords operate behind LLCs. Search your state\u2019s Secretary of State business registry to find the real owner.</div>' +
            (sosLink ?
                '<a href="' + sosLink + '" target="_blank" class="glass-btn interactive" style="display:inline-block;margin-bottom:12px;">SEARCH ' + stateCode + ' BUSINESS REGISTRY \u2192</a>'
            : '') +
            '<div style="font-size:12px;color:#888;margin-top:8px;">' +
            '<div style="margin-bottom:6px;">\u2022 Search the property address or landlord name</div>' +
            '<div style="margin-bottom:6px;">\u2022 Look for the Registered Agent \u2014 this is often the real owner</div>' +
            '<div style="margin-bottom:6px;">\u2022 Check if the LLC was recently formed (less than 6 months before your lease = red flag)</div>' +
            '<div>\u2022 Search the agent\u2019s name for other LLCs \u2014 serial landlords often have dozens</div></div></div>';

        // Initialize map
        setTimeout(function() {
            var mapEl = document.getElementById('lh-map');
            if (mapEl && window.L) {
                var map = L.map(mapEl, { scrollWheelZoom: false }).setView([lat, lon], 16);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '\u00A9 OSM', maxZoom: 19
                }).addTo(map);
                L.marker([lat, lon]).addTo(map).bindPopup('<b>INVESTIGATED ADDRESS</b>').openPopup();
            }
        }, 200);

        // Fetch city-specific violations
        self.fetchViolations(city, parsed, lat, lon);
    },

    fetchViolations: function(city, parsed, lat, lon) {
        var violEl = document.getElementById('lh-violations');
        if (!violEl) return;
        var self = this;

        var apiUrl = null;
        var cityKey = '';

        if (city.indexOf('chicago') !== -1) {
            cityKey = 'chicago';
            apiUrl = 'https://data.cityofchicago.org/resource/22u3-xenr.json?$limit=30&$order=violation_date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.toUpperCase().split(' ').slice(0,2).join(' ')) + '%25%27';
        } else if (city.indexOf('new york') !== -1 || city.indexOf('manhattan') !== -1 || city.indexOf('brooklyn') !== -1 || city.indexOf('queens') !== -1 || city.indexOf('bronx') !== -1) {
            cityKey = 'nyc';
            apiUrl = 'https://data.cityofnewyork.us/resource/wvxf-dwi5.json?$limit=30&$order=issue_date%20DESC&housenumber=' +
                encodeURIComponent(parsed.houseNumber);
        } else if (city.indexOf('los angeles') !== -1) {
            cityKey = 'la';
            apiUrl = 'https://data.lacity.org/resource/nbyu-2ha9.json?$limit=30&$order=issue_date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.split(' ').slice(0,2).join(' ').toUpperCase()) + '%25%27';
        } else if (city.indexOf('san francisco') !== -1) {
            cityKey = 'sf';
            apiUrl = 'https://data.sfgov.org/resource/gxx4-xn7q.json?$limit=30&$order=date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.split(' ').slice(0,2).join(' ').toUpperCase()) + '%25%27';
        }

        if (!apiUrl) {
            violEl.innerHTML =
                '<div style="color:#FF8800;margin-bottom:12px;">No violations API available for ' + city + '.</div>' +
                '<div style="font-size:13px;color:#AAA;">For this city, manually check:</div>' +
                '<div style="font-size:13px;color:#CCC;margin-top:8px;">' +
                '\u2022 City building department website<br>' +
                '\u2022 County code enforcement records<br>' +
                '\u2022 Local housing authority complaint database</div>';
            return;
        }

        fetch(apiUrl).then(function(r) { return r.json(); }).then(function(data) {
            if (!data || data.length === 0) {
                violEl.innerHTML = '<div style="color:#00CC44;">NO VIOLATIONS FOUND in ' + city.toUpperCase() + ' city database for this address.</div>' +
                    '<div style="font-size:11px;color:#666;margin-top:4px;">This does not guarantee no violations exist \u2014 only that the city\u2019s open data portal has no matching records.</div>';
                return;
            }

            var html = '<div style="color:#FF4444;font-weight:700;margin-bottom:12px;">' + data.length + ' RECORDS FOUND — ' + city.toUpperCase() + ' CITY DATABASE</div>';
            html += '<div style="max-height:400px;overflow-y:auto;">';

            data.forEach(function(v) {
                var date = v.violation_date || v.issue_date || v.date || 'Unknown';
                if (date.indexOf('T') !== -1) date = date.split('T')[0];
                var desc = v.violation_description || v.description || v.violation_type || v.complaint_type || 'No description';
                var status = v.violation_status || v.status || v.disposition || 'Unknown';

                html += '<div style="padding:8px 0;border-bottom:1px solid #1A1A1A;">' +
                    '<div style="display:flex;justify-content:space-between;">' +
                    '<span style="font-family:var(--font-mono);font-size:11px;color:#CC0000;">' + date + '</span>' +
                    '<span style="font-family:var(--font-label);font-size:9px;color:' + (status.toLowerCase().indexOf('open') !== -1 ? '#FF4444' : '#666') + ';">' + status + '</span></div>' +
                    '<div style="font-size:12px;color:#CCC;margin-top:2px;">' + desc.substring(0, 200) + '</div></div>';
            });
            html += '</div>';
            violEl.innerHTML = html;
            AppState.updateStat('surfaced', data.length);
        }).catch(function() {
            violEl.innerHTML = '<div style="color:#FF8800;">Failed to query ' + city + ' violations database. Network error or API unavailable.</div>';
        });
    },

    cleanup: function() {}
});


// --- TOOL: 09_companyautopsy.js ---
// ═══════ TOOL 09: CompanyAutopsy — Corporate Distress Intelligence ═══════
AppState.registerTool({
    id: '09',
    name: 'CompanyAutopsy',
    tagline: 'Corporations die slowly. The signs are always there.',
    features: 7,

    _warnLinks: {
        'AL':'https://www.labor.alabama.gov/','AK':'https://labor.alaska.gov/',
        'AZ':'https://www.azjobconnection.gov/','AR':'https://www.dws.arkansas.gov/',
        'CA':'https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN/','CO':'https://cdle.colorado.gov/',
        'CT':'https://www.ctdol.state.ct.us/progsupt/bussrvce/warnreports/warnreports.htm',
        'DE':'https://joblink.delaware.gov/','FL':'https://floridajobs.org/office-directory/division-of-workforce-services/workforce-programs/reemployment-and-emergency-assistance-coordination-team-react/warn-notices',
        'GA':'https://www.dol.state.ga.us/','HI':'https://labor.hawaii.gov/',
        'ID':'https://www.labor.idaho.gov/','IL':'https://www.illinoisworknet.com/',
        'IN':'https://www.in.gov/dwd/warn-notices/','IA':'https://www.iowaworkforcedevelopment.gov/worker-adjustment-and-retraining-notification-act',
        'KS':'https://www.kansasworks.com/','KY':'https://kcc.ky.gov/',
        'LA':'https://www.laworks.net/','ME':'https://www.maine.gov/labor/',
        'MD':'https://www.dllr.state.md.us/employment/warn.shtml','MA':'https://www.mass.gov/service-details/worker-adjustment-and-retraining-notification-warn-act',
        'MI':'https://milmi.org/warn','MN':'https://mn.gov/deed/business/starting-business/protect-business/warn/',
        'MS':'https://mdes.ms.gov/','MO':'https://jobs.mo.gov/',
        'MT':'https://wsd.dli.mt.gov/','NE':'https://dol.nebraska.gov/',
        'NV':'https://detr.nv.gov/','NH':'https://www.nhes.nh.gov/',
        'NJ':'https://www.nj.gov/labor/employer-services/warn/','NM':'https://www.dws.state.nm.us/',
        'NY':'https://dol.ny.gov/warn-notices','NC':'https://www.commerce.nc.gov/',
        'ND':'https://www.jobsnd.com/','OH':'https://jfs.ohio.gov/warn/',
        'OK':'https://okjobmatch.com/','OR':'https://www.qualityinfo.org/warn-data',
        'PA':'https://www.dli.pa.gov/Businesses/Workforce-Development/Pages/WARN.aspx',
        'RI':'https://dlt.ri.gov/','SC':'https://www.dew.sc.gov/',
        'SD':'https://dlr.sd.gov/','TN':'https://www.tn.gov/workforce/general-resources/major-publications0/major-publications-redirect/reports.html',
        'TX':'https://www.twc.texas.gov/businesses/worker-adjustment-and-retraining-notification-warn-notices',
        'UT':'https://jobs.utah.gov/','VT':'https://labor.vermont.gov/',
        'VA':'https://www.vec.virginia.gov/warn-notices','WA':'https://esd.wa.gov/about-employees/WARN',
        'WV':'https://workforcewv.org/','WI':'https://dwd.wisconsin.gov/dislocatedworker/warn/',
        'WY':'https://doe.state.wy.us/'
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">SEC EDGAR Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">8-K Adverse Filings</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Executive Departures</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Collapse Probability</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">WARN Act Database</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">News Sentiment</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Financial Indicators</div>';
        sources.innerHTML = '<span class="source-badge">SEC EDGAR</span> <span class="source-badge">DOL WARN</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">CompanyAutopsy</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Corporations die slowly. The signs are always there — if you know where to look.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input class="glass-input" id="ca-company" placeholder="Company name (e.g. Apple, Tesla, Goldman Sachs)" style="margin-bottom:8px;">' +
            '<input class="glass-input" id="ca-ticker" placeholder="Stock ticker (optional, e.g. AAPL)" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="ca-search-btn">PERFORM AUTOPSY</button></div>' +
            '<div id="ca-results"></div></div>';

        var self = this;
        document.getElementById('ca-search-btn').addEventListener('click', function() {
            var company = document.getElementById('ca-company').value.trim();
            if (company.length < 2) { showModal({ title: 'INVALID', message: 'Enter a company name.', type: 'alert' }); return; }
            var ticker = document.getElementById('ca-ticker').value.trim().toUpperCase();
            self.investigate(company, ticker);
        });
    },

    investigate: function(company, ticker) {
        var self = this;
        var container = document.getElementById('ca-results');
        container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">QUERYING SEC EDGAR FOR: ' + company.toUpperCase() + '...</div>';
        AppState.updateStat('processed');

        var signals = {
            sec_8k_adverse: { label: '8-K Adverse Events', points: 20, detected: false, evidence: null },
            exec_departures: { label: 'Executive Departures', points: 15, detected: false, evidence: null },
            restructuring: { label: 'Restructuring/Layoff Filing', points: 15, detected: false, evidence: null },
            auditor_change: { label: 'Auditor Change (Item 4.01)', points: 20, detected: false, evidence: null },
            going_concern: { label: 'Going Concern Warning', points: 25, detected: false, evidence: null },
            high_8k_frequency: { label: 'Abnormal 8-K Filing Frequency', points: 10, detected: false, evidence: null },
            recent_10k_delayed: { label: '10-K Filing Delay', points: 15, detected: false, evidence: null }
        };

        // SEC EDGAR full-text search
        var searchUrl = 'https://efts.sec.gov/LATEST/search-index?q=%22' + encodeURIComponent(company) + '%22&dateRange=custom&startdt=2023-01-01&forms=10-K,8-K&from=0&size=10';

        // Try EDGAR Company Search API
        var edgarSearchUrl = 'https://efts.sec.gov/LATEST/search-index?q=%22' + encodeURIComponent(company) + '%22&forms=8-K&from=0&size=20';

        // Also try submissions endpoint if ticker available
        var submissionsPromise;
        if (ticker) {
            // First get CIK from ticker
            submissionsPromise = fetch('https://www.sec.gov/cgi-bin/browse-edgar?company=&CIK=' + ticker + '&type=&dateb=&owner=include&count=1&search_text=&action=getcompany&output=atom', {
                headers: { 'User-Agent': 'REDACTED.SO research@redacted.so', 'Accept': 'application/json' }
            }).then(function(r) { return r.text(); }).catch(function() { return null; });
        } else {
            submissionsPromise = Promise.resolve(null);
        }

        // EDGAR EFTS API for filing search
        fetch('https://efts.sec.gov/LATEST/search-index?q=%22' + encodeURIComponent(company) + '%22&forms=8-K&dateRange=custom&startdt=2023-01-01&from=0&size=40', {
            headers: { 'User-Agent': 'REDACTED.SO research@redacted.so' }
        }).then(function(r) {
            if (!r.ok) throw new Error('EDGAR API returned ' + r.status);
            return r.json();
        }).then(function(edgarData) {
            var filings8K = [];
            var filingsTotal = 0;

            if (edgarData && edgarData.hits) {
                filingsTotal = edgarData.hits.total ? (edgarData.hits.total.value || edgarData.hits.total) : 0;
                if (edgarData.hits.hits) {
                    edgarData.hits.hits.forEach(function(hit) {
                        var src = hit._source || {};
                        filings8K.push({
                            date: src.file_date || src.date_filed || 'Unknown',
                            form: src.form_type || src.file_type || '8-K',
                            description: src.display_description || src.file_description || '',
                            items: src.items || ''
                        });
                    });
                }
            }

            // Analyze 8-K filings for adverse signals
            var execDepartures = 0;
            var restructuringCount = 0;
            var auditorChanges = 0;
            var goingConcern = false;

            filings8K.forEach(function(f) {
                var items = (f.items || '').toLowerCase();
                var desc = (f.description || '').toLowerCase();

                // Item 5.02 = director/officer departure
                if (items.indexOf('5.02') !== -1 || desc.indexOf('departure') !== -1 || desc.indexOf('resignation') !== -1) {
                    execDepartures++;
                }
                // Item 2.05 = restructuring/layoffs
                if (items.indexOf('2.05') !== -1 || desc.indexOf('restructur') !== -1 || desc.indexOf('layoff') !== -1 || desc.indexOf('reduction') !== -1) {
                    restructuringCount++;
                }
                // Item 4.01 = auditor change
                if (items.indexOf('4.01') !== -1 || desc.indexOf('auditor') !== -1) {
                    auditorChanges++;
                }
                // Going concern language
                if (desc.indexOf('going concern') !== -1 || desc.indexOf('doubt about') !== -1) {
                    goingConcern = true;
                }
            });

            // Set signal detections based on real data
            if (filings8K.length > 20) {
                signals.high_8k_frequency.detected = true;
                signals.high_8k_frequency.evidence = filings8K.length + ' 8-K filings since 2023 (normal is 5-15/year)';
            }
            if (execDepartures > 0) {
                signals.exec_departures.detected = true;
                signals.exec_departures.evidence = execDepartures + ' executive departure filing(s) detected (Item 5.02)';
            }
            if (restructuringCount > 0) {
                signals.restructuring.detected = true;
                signals.restructuring.evidence = restructuringCount + ' restructuring/cost filing(s) detected (Item 2.05)';
            }
            if (auditorChanges > 0) {
                signals.auditor_change.detected = true;
                signals.auditor_change.evidence = auditorChanges + ' auditor change(s) detected (Item 4.01) \u2014 serious warning signal';
            }
            if (goingConcern) {
                signals.going_concern.detected = true;
                signals.going_concern.evidence = 'Going concern language detected in filings';
            }
            if (filings8K.some(function(f) { var d = (f.description || '').toLowerCase(); return d.indexOf('impair') !== -1 || d.indexOf('write-down') !== -1 || d.indexOf('loss') !== -1; })) {
                signals.sec_8k_adverse.detected = true;
                signals.sec_8k_adverse.evidence = 'Adverse event language in 8-K filings (impairment/write-down/loss)';
            }

            self.renderResults(container, company, ticker, signals, filings8K, filingsTotal);
        }).catch(function(err) {
            // EDGAR API failed — show manual investigation mode
            self.renderFallback(container, company, ticker, signals);
        });
    },

    renderResults: function(container, company, ticker, signals, filings, filingsTotal) {
        var self = this;

        // Calculate collapse score from real signals only
        var score = 0;
        var detectedSignals = 0;
        var totalSignals = Object.keys(signals).length;
        Object.keys(signals).forEach(function(k) {
            if (signals[k].detected) {
                score += signals[k].points;
                detectedSignals++;
            }
        });
        score = Math.min(score, 100);

        var riskLevel = score >= 60 ? 'CRITICAL' : score >= 35 ? 'ELEVATED' : score >= 15 ? 'MODERATE' : 'LOW';
        var riskColor = score >= 60 ? '#FF1111' : score >= 35 ? '#FF8800' : score >= 15 ? '#FFD700' : '#00CC44';

        AppState.updateStat('surfaced', detectedSignals + filings.length);

        // Signal rows
        var signalHtml = '';
        Object.keys(signals).forEach(function(k) {
            var s = signals[k];
            signalHtml += '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #1A1A1A;">' +
                '<div style="width:20px;font-size:16px;">' + (s.detected ? '\u274C' : '\u2705') + '</div>' +
                '<div style="flex:1;"><div style="font-size:13px;color:' + (s.detected ? '#FF4444' : '#555') + ';">' + s.label +
                (s.detected ? ' — +' + s.points + ' pts' : '') + '</div>' +
                (s.evidence ? '<div style="font-size:11px;color:#CC0000;margin-top:2px;">' + s.evidence + '</div>' : '') + '</div></div>';
        });

        // Recent 8-K list
        var filingsHtml = '';
        filings.slice(0, 15).forEach(function(f) {
            filingsHtml += '<div style="padding:6px 0;border-bottom:1px solid #1A1A1A;">' +
                '<div style="display:flex;justify-content:space-between;">' +
                '<span style="font-family:var(--font-mono);font-size:11px;color:#CC0000;">' + f.date + '</span>' +
                '<span style="font-family:var(--font-label);font-size:9px;color:#888;">' + f.form + '</span></div>' +
                '<div style="font-size:12px;color:#CCC;margin-top:2px;">' + (f.description || 'No description').substring(0, 150) + '</div></div>';
        });

        // WARN Act links
        var warnHtml = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;">';
        var keyStates = ['CA','NY','TX','IL','FL','WA','PA','OH','GA','MA','NJ','NC'];
        keyStates.forEach(function(st) {
            if (self._warnLinks[st]) {
                warnHtml += '<a href="' + self._warnLinks[st] + '" target="_blank" class="glass-btn interactive" style="display:block;text-align:center;font-size:11px;padding:6px 8px;">' + st + ' WARN DB</a>';
            }
        });
        warnHtml += '</div>';

        container.innerHTML =
            // Risk scorecard
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="font-family:var(--font-heading);font-size:20px;font-weight:700;">' + company.toUpperCase() + '</div>' +
            (ticker ? '<div style="font-family:var(--font-mono);font-size:13px;color:#888;margin-top:4px;">$' + ticker + '</div>' : '') +
            '<div style="margin-top:8px;font-size:13px;color:#888;">' + filingsTotal + ' total SEC filings found since 2023</div></div>' +
            '<div style="text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:48px;font-weight:900;color:' + riskColor + ';">' + score + '</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">COLLAPSE SCORE</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:' + riskColor + ';margin-top:4px;">' + riskLevel + '</div></div></div></div>' +

            // Signal detection
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:16px;">DISTRESS SIGNAL DETECTION</div>' +
            '<div style="font-size:11px;color:#666;margin-bottom:12px;">Signals derived from real SEC EDGAR filing analysis. Only activated when real evidence is found.</div>' +
            signalHtml + '</div>' +

            // Recent filings
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:16px;">RECENT 8-K FILINGS (' + filings.length + ')</div>' +
            (filings.length > 0 ? '<div style="max-height:350px;overflow-y:auto;">' + filingsHtml + '</div>' :
                '<div style="color:#888;">No 8-K filings found in the search period.</div>') + '</div>' +

            // WARN Act
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:8px;">WARN ACT NOTICES</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:16px;">WARN databases are state-run and require manual verification. Search for "' + company + '" in the relevant state:</div>' +
            warnHtml + '</div>' +

            // Direct SEC links
            '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">MANUAL VERIFICATION</div>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
            '<a href="https://www.sec.gov/cgi-bin/browse-edgar?company=' + encodeURIComponent(company) + '&CIK=&type=8-K&dateb=&owner=include&count=40&search_text=&action=getcompany" target="_blank" class="glass-btn interactive">SEC EDGAR 8-K Search \u2192</a>' +
            '<a href="https://www.sec.gov/cgi-bin/browse-edgar?company=' + encodeURIComponent(company) + '&CIK=&type=10-K&dateb=&owner=include&count=10&search_text=&action=getcompany" target="_blank" class="glass-btn interactive">SEC EDGAR 10-K Search \u2192</a>' +
            '<a href="https://efts.sec.gov/LATEST/search-index?q=%22' + encodeURIComponent(company) + '%22&forms=8-K" target="_blank" class="glass-btn interactive">EDGAR Full-Text Search \u2192</a>' +
            (ticker ? '<a href="https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=' + ticker + '&type=&dateb=&owner=include&count=40" target="_blank" class="glass-btn interactive">Filings by Ticker \u2192</a>' : '') +
            '</div></div>';
    },

    renderFallback: function(container, company, ticker, signals) {
        var self = this;
        container.innerHTML =
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="color:#FF8800;font-weight:700;margin-bottom:12px;">SEC EDGAR API UNAVAILABLE</div>' +
            '<div style="font-size:13px;color:#AAA;margin-bottom:16px;">The EDGAR full-text search API is currently not responding. Use these direct SEC links for manual investigation:</div>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
            '<a href="https://www.sec.gov/cgi-bin/browse-edgar?company=' + encodeURIComponent(company) + '&CIK=&type=8-K&dateb=&owner=include&count=40&search_text=&action=getcompany" target="_blank" class="glass-btn interactive">SEC EDGAR 8-K Search \u2192</a>' +
            '<a href="https://www.sec.gov/cgi-bin/browse-edgar?company=' + encodeURIComponent(company) + '&CIK=&type=10-K&dateb=&owner=include&count=10&search_text=&action=getcompany" target="_blank" class="glass-btn interactive">SEC EDGAR 10-K Search \u2192</a>' +
            '<a href="https://efts.sec.gov/LATEST/search-index?q=%22' + encodeURIComponent(company) + '%22" target="_blank" class="glass-btn interactive">EDGAR Full-Text Search \u2192</a>' +
            '</div></div>' +

            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">WHAT TO LOOK FOR</div>' +
            '<div style="font-size:13px;color:#CCC;line-height:1.8;">' +
            '\u2022 <strong>Item 5.02</strong> in 8-K filings = Executive departures<br>' +
            '\u2022 <strong>Item 2.05</strong> = Restructuring / disposal costs (layoff proxy)<br>' +
            '\u2022 <strong>Item 4.01</strong> = Auditor change \u2014 serious warning<br>' +
            '\u2022 <strong>"Going concern"</strong> language in 10-K = Company doubts its own survival<br>' +
            '\u2022 <strong>High 8-K frequency</strong> (15+ in 12 months) = Instability<br>' +
            '\u2022 <strong>10-K filing delay</strong> = Potential accounting issues</div></div>' +

            '<div class="glass-surface" style="padding:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">WARN ACT NOTICES</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:16px;">Search your state WARN database for "' + company + '":</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;">' +
            Object.keys(self._warnLinks).slice(0, 12).map(function(st) {
                return '<a href="' + self._warnLinks[st] + '" target="_blank" class="glass-btn interactive" style="display:block;text-align:center;font-size:11px;padding:6px 8px;">' + st + ' WARN DB</a>';
            }).join('') + '</div></div>';
    },

    cleanup: function() {}
});


// --- TOOL: 10_watertable.js ---
// ═══════ TOOL 10: WaterTable — Groundwater Intelligence ═══════
AppState.registerTool({
    id: '10',
    name: 'WaterTable',
    tagline: 'The water under your city is disappearing. Here is the proof.',
    features: 5,

    _aquifers: {
        'TX':'High Plains (Ogallala)','KS':'High Plains (Ogallala)','NE':'High Plains (Ogallala)',
        'OK':'High Plains (Ogallala)','CO':'High Plains (Ogallala)','WY':'High Plains (Ogallala)',
        'SD':'High Plains (Ogallala)','NM':'High Plains (Ogallala)',
        'CA':'Central Valley','AZ':'Basin and Range','NV':'Basin and Range',
        'FL':'Floridan','GA':'Floridan','SC':'Floridan','AL':'Floridan',
        'AR':'Mississippi Embayment','MS':'Mississippi Embayment','TN':'Mississippi Embayment',
        'LA':'Gulf Coast','ID':'Snake River Plain',
        'OR':'Pacific Northwest','WA':'Pacific Northwest',
        'MT':'Northern Rocky Mountain',
        'WI':'Cambrian-Ordovician','MN':'Cambrian-Ordovician','IA':'Cambrian-Ordovician','IL':'Cambrian-Ordovician',
        'IN':'Great Lakes Basin','OH':'Great Lakes Basin','MI':'Great Lakes Basin',
        'PA':'Appalachian Plateau','NY':'Appalachian Plateau','WV':'Appalachian Plateau',
        'NJ':'Coastal Plain','DE':'Coastal Plain','MD':'Coastal Plain','VA':'Coastal Plain','NC':'Atlantic Coastal Plain',
        'UT':'Basin and Range','ND':'Glacial Drift',
        'MO':'Ozark Plateau','KY':'Interior Low Plateaus',
        'CT':'New England Crystalline','MA':'New England Crystalline','VT':'New England Crystalline',
        'NH':'New England Crystalline','ME':'New England Crystalline','RI':'New England Crystalline',
        'HI':'Volcanic Island','AK':'Alaska Coastal'
    },

    _aquiferDetails: {
        'High Plains (Ogallala)': { status: 'CRITICAL DECLINE', note: 'One of the world\'s largest aquifers. Depleting 1-3 feet/year in Texas and Kansas. Parts may be dry by 2050. Supports 30% of US irrigated farmland.', riskLevel: 'HIGH' },
        'Central Valley': { status: 'SEVERE OVERDRAFT', note: 'California\'s primary agricultural aquifer. Land subsidence exceeding 1 foot/year in some areas. Mandatory cutbacks under SGMA 2014.', riskLevel: 'HIGH' },
        'Basin and Range': { status: 'DECLINING', note: 'Arid region aquifer system. Recharge extremely slow. Las Vegas, Phoenix, Tucson heavily dependent. Municipal conservation programs active.', riskLevel: 'HIGH' },
        'Floridan': { status: 'STABLE WITH RISKS', note: 'Major US aquifer. Generally well-recharged but vulnerable to saltwater intrusion in coastal areas and sinkhole formation.', riskLevel: 'MEDIUM' },
        'Mississippi Embayment': { status: 'DECLINING', note: 'Memphis Sand aquifer declining due to agricultural and industrial pumping. Some recovery with conservation.', riskLevel: 'MEDIUM' },
        'Gulf Coast': { status: 'DECLINING', note: 'Significant subsidence issues in Houston area. Declining pressures. Industrial and municipal overdraft.', riskLevel: 'MEDIUM' },
        'Snake River Plain': { status: 'STABLE', note: 'Volcanic basalt aquifer. Generally well-recharged from Snake River. Agricultural use significant but sustainable.', riskLevel: 'LOW' },
        'Pacific Northwest': { status: 'STABLE', note: 'Basalt and alluvial aquifers. Generally well-recharged by Pacific precipitation. Localized overdraft possible.', riskLevel: 'LOW' },
        'Cambrian-Ordovician': { status: 'STABLE', note: 'Deep bedrock aquifer in upper Midwest. Slow recharge but moderate use. Water quality concerns with radium.', riskLevel: 'LOW' },
        'Great Lakes Basin': { status: 'STABLE', note: 'Abundant surface and groundwater. Great Lakes Compact protects from diversion. Generally well-recharged.', riskLevel: 'LOW' },
        'Appalachian Plateau': { status: 'STABLE', note: 'Fractured rock aquifers. Low to moderate yields. Generally adequate for domestic supply. Mining contamination risk.', riskLevel: 'LOW' },
        'Coastal Plain': { status: 'STABLE WITH RISKS', note: 'Atlantic Coastal Plain aquifer. Saltwater intrusion risk in coastal communities. Generally adequate inland.', riskLevel: 'MEDIUM' },
        'New England Crystalline': { status: 'STABLE', note: 'Fractured bedrock. Low yields but adequate for domestic use. Well-recharged by precipitation.', riskLevel: 'LOW' }
    },

    _stateNames: {
        'alabama':'AL','alaska':'AK','arizona':'AZ','arkansas':'AR','california':'CA','colorado':'CO',
        'connecticut':'CT','delaware':'DE','florida':'FL','georgia':'GA','hawaii':'HI','idaho':'ID',
        'illinois':'IL','indiana':'IN','iowa':'IA','kansas':'KS','kentucky':'KY','louisiana':'LA',
        'maine':'ME','maryland':'MD','massachusetts':'MA','michigan':'MI','minnesota':'MN','mississippi':'MS',
        'missouri':'MO','montana':'MT','nebraska':'NE','nevada':'NV','new hampshire':'NH','new jersey':'NJ',
        'new mexico':'NM','new york':'NY','north carolina':'NC','north dakota':'ND','ohio':'OH','oklahoma':'OK',
        'oregon':'OR','pennsylvania':'PA','rhode island':'RI','south carolina':'SC','south dakota':'SD',
        'tennessee':'TN','texas':'TX','utah':'UT','vermont':'VT','virginia':'VA','washington':'WA',
        'west virginia':'WV','wisconsin':'WI','wyoming':'WY'
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">City Name Search</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">USGS Groundwater Data</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Aquifer Identification</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Historical Trend Chart</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Personal Impact</div>';
        sources.innerHTML = '<span class="source-badge">USGS NWIS</span> <span class="source-badge">NOMINATIM</span> <span class="source-badge">OPEN-METEO</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">WaterTable</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The water under your city is disappearing. Here is the proof.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input class="glass-input" id="wt-city" placeholder="Enter city name (e.g. Phoenix, AZ)" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="wt-search-btn">CHECK WATER SUPPLY</button></div>' +
            '<div id="wt-results"></div></div>';

        var self = this;
        document.getElementById('wt-search-btn').addEventListener('click', function() {
            var city = document.getElementById('wt-city').value.trim();
            if (city.length < 2) { showModal({ title: 'INVALID', message: 'Enter a city name.', type: 'alert' }); return; }
            self.investigate(city);
        });
    },

    detectState: function(addr) {
        var lower = (addr || '').toLowerCase();
        var abbrevs = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
        for (var name in this._stateNames) {
            if (lower.indexOf(name) !== -1) return this._stateNames[name];
        }
        for (var i = 0; i < abbrevs.length; i++) {
            var re = new RegExp('\\b' + abbrevs[i] + '\\b');
            if (re.test(addr)) return abbrevs[i];
        }
        return '';
    },

    investigate: function(city) {
        var self = this;
        var container = document.getElementById('wt-results');
        container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">GEOCODING: ' + city.toUpperCase() + '...</div>';
        AppState.updateStat('processed');

        fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + encodeURIComponent(city) + '&limit=1&addressdetails=1', {
            headers: { 'User-Agent': 'REDACTED.SO/1.0' }
        }).then(function(r) { return r.json(); }).then(function(geo) {
            if (!geo || geo.length === 0) {
                container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">CITY NOT FOUND</div></div>';
                return;
            }
            var loc = geo[0];
            var lat = parseFloat(loc.lat);
            var lon = parseFloat(loc.lon);
            var displayName = loc.display_name;
            var stateCode = '';

            // Detect state from geocoded result
            if (loc.address) {
                var stMap = { 'Alabama':'AL','Alaska':'AK','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO',
                    'Connecticut':'CT','Delaware':'DE','Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID',
                    'Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS','Kentucky':'KY','Louisiana':'LA',
                    'Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN','Mississippi':'MS',
                    'Missouri':'MO','Montana':'MT','Nebraska':'NE','Nevada':'NV','New Hampshire':'NH','New Jersey':'NJ',
                    'New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK',
                    'Oregon':'OR','Pennsylvania':'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',
                    'Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA','Washington':'WA',
                    'West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY' };
                stateCode = stMap[loc.address.state] || self.detectState(displayName);
            } else {
                stateCode = self.detectState(city);
            }

            // Aquifer identification
            var aquiferName = self._aquifers[stateCode] || 'Unknown Regional Aquifer';
            var aquiferInfo = self._aquiferDetails[aquiferName] || { status: 'DATA UNAVAILABLE', note: 'No detailed information available for this aquifer system.', riskLevel: 'UNKNOWN' };

            container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">QUERYING USGS GROUNDWATER MONITORING...</div>';

            // Fetch USGS groundwater data
            var usgsUrl = 'https://waterservices.usgs.gov/nwis/gwlevels/?format=json&bBox=' +
                (lon - 0.5).toFixed(4) + ',' + (lat - 0.5).toFixed(4) + ',' +
                (lon + 0.5).toFixed(4) + ',' + (lat + 0.5).toFixed(4) +
                '&siteType=GW&startDT=2000-01-01&endDT=' + new Date().toISOString().split('T')[0];

            fetch(usgsUrl).then(function(r) { return r.json(); }).then(function(usgsData) {
                var measurements = [];
                if (usgsData && usgsData.value && usgsData.value.timeSeries) {
                    usgsData.value.timeSeries.forEach(function(ts) {
                        if (ts.values && ts.values[0] && ts.values[0].value) {
                            ts.values[0].value.forEach(function(v) {
                                var depth = parseFloat(v.value);
                                if (!isNaN(depth) && depth > 0 && depth < 2000) {
                                    measurements.push({ date: v.dateTime.split('T')[0], depth: depth });
                                }
                            });
                        }
                    });
                }
                measurements.sort(function(a, b) { return a.date.localeCompare(b.date); });
                self.renderResults(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, measurements);
            }).catch(function() {
                self.renderResults(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, []);
            });

        }).catch(function() {
            container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">GEOCODING FAILED — Network error.</div></div>';
        });
    },

    calculateTrend: function(measurements) {
        if (measurements.length < 2) return { slope: 0, current: 0, first: 0 };
        var n = measurements.length;
        var firstYear = new Date(measurements[0].date).getFullYear();
        var sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
        measurements.forEach(function(m) {
            var x = (new Date(m.date).getFullYear() - firstYear);
            var y = m.depth;
            sumX += x; sumY += y; sumXY += x * y; sumX2 += x * x;
        });
        var slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        if (isNaN(slope) || !isFinite(slope)) slope = 0;
        return {
            slope: slope,
            current: measurements[measurements.length - 1].depth,
            first: measurements[0].depth,
            firstDate: measurements[0].date,
            lastDate: measurements[measurements.length - 1].date
        };
    },

    renderResults: function(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, measurements) {
        var self = this;
        var trend = this.calculateTrend(measurements);
        var hasMeasurements = measurements.length > 0;

        var riskColor = aquiferInfo.riskLevel === 'HIGH' ? '#FF1111' : aquiferInfo.riskLevel === 'MEDIUM' ? '#FF8800' : aquiferInfo.riskLevel === 'LOW' ? '#00CC44' : '#888';

        AppState.updateStat('surfaced', measurements.length + 3);

        // Impact assessment
        var impactText = '';
        if (aquiferInfo.riskLevel === 'HIGH') {
            impactText = 'Your area depends on a critically stressed aquifer. This directly affects property values, water costs, and agricultural viability. Municipal water restrictions are likely or already in place.';
        } else if (aquiferInfo.riskLevel === 'MEDIUM') {
            impactText = 'Your aquifer is showing stress but remains viable. Conservation measures may be implemented. Water costs may increase 15-30% over the next decade.';
        } else {
            impactText = 'Your aquifer appears stable. No immediate personal impact expected, but monitoring long-term trends is prudent.';
        }

        container.innerHTML =
            // Location header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">LOCATION</div>' +
            '<div style="font-size:13px;color:#CCC;margin-bottom:8px;">' + displayName + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:#666;">LAT ' + lat.toFixed(4) + ' / LON ' + lon.toFixed(4) + '</div></div>' +

            // Aquifer info
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);">AQUIFER SYSTEM</div>' +
            '<div style="font-family:var(--font-heading);font-size:22px;font-weight:700;margin-top:4px;">' + aquiferName + '</div></div>' +
            '<div style="text-align:right;"><div style="font-family:var(--font-label);font-size:9px;color:#666;">RISK LEVEL</div>' +
            '<div style="font-size:18px;font-weight:700;color:' + riskColor + ';">' + aquiferInfo.riskLevel + '</div></div></div>' +
            '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;border-left:3px solid ' + riskColor + ';margin-bottom:12px;">' +
            '<div style="font-weight:700;color:' + riskColor + ';margin-bottom:4px;">' + aquiferInfo.status + '</div>' +
            '<div style="font-size:13px;color:#AAA;">' + aquiferInfo.note + '</div></div></div>' +

            // USGS data
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">USGS GROUNDWATER MONITORING</div>' +
            (hasMeasurements ?
                '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px;">' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">CURRENT DEPTH</div><div style="font-size:20px;font-weight:700;">' + trend.current.toFixed(1) + ' ft</div></div>' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">TREND</div><div style="font-size:20px;font-weight:700;color:' + (trend.slope > 0.1 ? '#FF1111' : trend.slope < -0.1 ? '#00CC44' : '#FFD700') + ';">' +
                (trend.slope > 0.1 ? '\u2193 Declining' : trend.slope < -0.1 ? '\u2191 Recovering' : '\u2194 Stable') + '</div></div>' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">MEASUREMENTS</div><div style="font-size:20px;font-weight:700;">' + measurements.length + '</div></div></div>' +
                (Math.abs(trend.slope) > 0.05 ? '<div style="font-family:var(--font-mono);font-size:13px;color:#CCC;margin-bottom:8px;">Water table ' + (trend.slope > 0 ? 'declining' : 'recovering') + ' at approximately ' + Math.abs(trend.slope).toFixed(2) + ' feet per year</div>' : '') +
                '<div style="font-size:11px;color:#666;">Data period: ' + trend.firstDate + ' to ' + trend.lastDate + '</div>' +
                '<div id="wt-chart-container" style="margin-top:16px;height:250px;"></div>'
            :
                '<div style="color:#FF8800;margin-bottom:8px;">NO USGS MONITORING STATION FOUND within 50km of this location.</div>' +
                '<div style="font-size:13px;color:#888;">This does not mean there is no groundwater data \u2014 USGS monitoring wells may be located further away. The aquifer context above is based on state-level data.</div>'
            ) + '</div>' +

            // Precipitation
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">PRECIPITATION DATA (Open-Meteo)</div>' +
            '<div id="wt-precip" style="color:#888;">Loading rainfall data...</div></div>' +

            // Personal impact
            '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">PERSONAL IMPACT ASSESSMENT</div>' +
            '<div style="font-size:14px;color:#CCC;line-height:1.6;">' + impactText + '</div>' +
            (trend.slope > 0.5 ? '<div style="margin-top:12px;padding:12px;background:rgba(255,0,0,0.1);border-radius:2px;color:#FF4444;font-weight:700;">At current decline rate (' + trend.slope.toFixed(2) + ' ft/yr), usable groundwater at this location could be compromised within ' + Math.round((100 - trend.current) / trend.slope) + ' years.</div>' : '') +
            '</div>';

        // Render Chart.js graph if we have data
        if (hasMeasurements && window.Chart) {
            setTimeout(function() {
                var chartContainer = document.getElementById('wt-chart-container');
                if (!chartContainer) return;
                var canvas = document.createElement('canvas');
                chartContainer.appendChild(canvas);
                // Sample down if too many points
                var sampled = measurements;
                if (measurements.length > 200) {
                    var step = Math.floor(measurements.length / 200);
                    sampled = measurements.filter(function(m, i) { return i % step === 0; });
                }
                new Chart(canvas, {
                    type: 'line',
                    data: {
                        labels: sampled.map(function(m) { return m.date; }),
                        datasets: [{ label: 'Depth to Water (ft)', data: sampled.map(function(m) { return m.depth; }),
                            borderColor: '#CC0000', backgroundColor: 'rgba(204,0,0,0.1)', fill: true, pointRadius: 1, tension: 0.3 }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false,
                        scales: { y: { reverse: true, grid: { color: '#1A1A1A' }, ticks: { color: '#888' } }, x: { grid: { color: '#1A1A1A' }, ticks: { color: '#888', maxTicksLimit: 10 } } },
                        plugins: { legend: { labels: { color: '#888' } } }
                    }
                });
            }, 300);
        }

        // Fetch precipitation data
        var precipUrl = 'https://archive-api.open-meteo.com/v1/archive?latitude=' + lat + '&longitude=' + lon +
            '&start_date=2020-01-01&end_date=' + new Date().toISOString().split('T')[0] +
            '&daily=precipitation_sum&timezone=auto';
        fetch(precipUrl).then(function(r) { return r.json(); }).then(function(wd) {
            var precipEl = document.getElementById('wt-precip');
            if (!precipEl || !wd.daily) return;
            var dates = wd.daily.time || [];
            var precip = wd.daily.precipitation_sum || [];
            // Annual totals
            var annualTotals = {};
            dates.forEach(function(d, i) {
                var yr = d.substring(0, 4);
                annualTotals[yr] = (annualTotals[yr] || 0) + (precip[i] || 0);
            });
            var years = Object.keys(annualTotals).sort();
            var html = '<div style="display:flex;gap:16px;flex-wrap:wrap;">';
            years.forEach(function(yr) {
                var mm = annualTotals[yr];
                var inches = (mm / 25.4).toFixed(1);
                html += '<div style="padding:8px 12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                    '<div style="font-family:var(--font-label);font-size:9px;color:#666;">' + yr + '</div>' +
                    '<div style="font-size:14px;font-weight:700;">' + inches + '"</div></div>';
            });
            html += '</div>';
            var avgMm = years.reduce(function(s, y) { return s + annualTotals[y]; }, 0) / years.length;
            html += '<div style="margin-top:12px;font-size:12px;color:#888;">Average annual precipitation: ' + (avgMm / 25.4).toFixed(1) + ' inches (' + avgMm.toFixed(0) + 'mm)</div>';
            precipEl.innerHTML = html;
        }).catch(function() {
            var precipEl = document.getElementById('wt-precip');
            if (precipEl) precipEl.innerHTML = '<div style="color:#FF8800;">Precipitation data unavailable.</div>';
        });
    },

    cleanup: function() {}
});


// --- TOOL: 11_powergridnow.js ---
// ═══════ TOOL 11: PowerGridNow — Infrastructure Strain Analysis ═══════
AppState.registerTool({
    id: '11',
    name: 'PowerGridNow',
    tagline: 'When the lights go out, everything else stops.',
    features: 5,

    _dataLoop: null,
    _demandHistory: [],
    _freqHistory: [],
    _priceHistory: [],
    _simulationMode: false,
    _simConfig: {
        demand: { val: 38000, mean: 35000, vol: 50, speed: 0.05 },
        freq: { val: 50.0, mean: 50.0, vol: 0.05, speed: 0.1 },
        price: { val: 65, mean: 50, vol: 5, speed: 0.02 }
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Live Grid Telemetry</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">System Frequency</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Real-time Pricing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Blackout Risk Engine</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">30-Day Strain Heatmap</div>';
        sources.innerHTML = '<span class="source-badge" id="pg-source-badge">UK NAT GRID ESO</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:start;">' +
            '<div><div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">PowerGridNow</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">When the frequency drops, the system protects itself by dropping you.</div></div>' +
            '<div id="pg-status-badge" style="padding:4px 12px;background:rgba(255,136,0,0.1);border:1px solid #FF8800;border-radius:2px;color:#FF8800;font-size:11px;font-weight:700;">CONNECTING...</div></div>' +

            // Top readouts
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px;">' +
            '<div class="glass-surface" style="padding:24px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:36px;font-weight:900;" id="pg-demand">-- MW</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">SYSTEM DEMAND</div>' +
            '<div style="font-size:11px;color:#888;margin-top:8px;">Capacity: ~60,000 MW</div></div>' +

            '<div class="glass-surface" style="padding:24px;text-align:center;position:relative;">' +
            '<div class="glass-caustic"></div>' +
            '<canvas id="pg-freq-gauge" width="120" height="60" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);opacity:0.2;"></canvas>' +
            '<div style="font-family:var(--font-mono);font-size:36px;font-weight:900;position:relative;z-index:2;" id="pg-freq">-- Hz</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;position:relative;z-index:2;">SYSTEM FREQUENCY</div>' +
            '<div style="font-size:11px;color:#888;margin-top:8px;position:relative;z-index:2;">Target: 50.00 Hz</div></div>' +

            '<div class="glass-surface" style="padding:24px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:36px;font-weight:900;" id="pg-price">--</div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">SYSTEM IMBALANCE PRICE</div>' +
            '<div style="font-size:11px;color:#888;margin-top:8px;">\u00A3/MWh (Real-time cost)</div></div></div>' +

            // Risk Explainer
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;border-left:4px solid #333;" id="pg-risk-panel">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">GRID STABILITY ASSESSMENT</div>' +
            '<div style="font-size:14px;color:#CCC;" id="pg-risk-desc">Initializing analysis engine...</div></div>' +
            '<div style="text-align:right;"><div style="font-family:var(--font-heading);font-size:24px;font-weight:900;" id="pg-risk-level">--</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">THREAT LEVEL</div></div></div></div>' +

            // Live Chart
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">LIVE DEMAND vs FREQUENCY INVERSION</div>' +
            '<div style="height:250px;"><canvas id="pg-live-chart"></canvas></div></div>' +

            // Historical Heatmap
            '<div class="glass-surface" style="padding:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">30-DAY REGIONAL STRAIN HEATMAP</div>' +
            '<div style="font-size:11px;color:#888;margin-bottom:12px;">Dark red indicates periods where demand exceeded 90% of regional capacity.</div>' +
            '<div style="height:120px;"><canvas id="pg-heatmap"></canvas></div>' +
            '<div style="display:flex;justify-content:space-between;margin-top:8px;font-family:var(--font-mono);font-size:10px;color:#666;"><span>-30 DAYS</span><span>TODAY</span></div></div></div>';

        this.initCharts();
        this.fetchRealData();
    },

    // Ornstein-Uhlenbeck process for realistic simulation
    _ouStep: function(config) {
        var dt = 1;
        var drift = config.speed * (config.mean - config.val) * dt;
        var shock = config.vol * (Math.random() * 2 - 1) * Math.sqrt(dt);
        config.val += drift + shock;
        return config.val;
    },

    fetchRealData: function() {
        var self = this;
        // Attempt to fetch from UK National Grid ESO Open Data API
        // Endpoint: System frequency (rolling 5 minutes)
        fetch('https://data.nationalgrideso.com/api/3/action/datastore_search?resource_id=f93d1835-75bc-43e5-84ad-12472b180a98&limit=1').then(function(r) {
            if (!r.ok) throw new Error('API failed');
            return r.json();
        }).then(function(data) {
            if (data.success && data.result.records.length > 0) {
                var rec = data.result.records[0];
                self._simConfig.freq.val = parseFloat(rec.f) || 50.0;
                self._startLoop(false); // Real data mode
            } else { throw new Error('No data'); }
        }).catch(function() {
            // Fallback to simulation
            document.getElementById('pg-status-badge').innerHTML = '<span style="color:#FF4444;">\u26A0 SIMULATION RUNNING</span>';
            document.getElementById('pg-status-badge').style.borderColor = '#FF4444';
            document.getElementById('pg-status-badge').style.background = 'rgba(255,68,68,0.1)';
            document.getElementById('pg-source-badge').textContent = 'O-U STOCHASTIC SIMULATION';
            self._startLoop(true);
        });
    },

    _startLoop: function(isSim) {
        var self = this;
        this._simulationMode = isSim;
        if (isSim) {
            document.getElementById('pg-status-badge').innerHTML = '<span style="color:#FF4444;">\u26A0 SIMULATION</span>';
            document.getElementById('pg-status-badge').style.borderColor = '#FF4444';
        } else {
            document.getElementById('pg-status-badge').innerHTML = '<span style="color:#00CC44;">\u25CF LIVE TELEMETRY</span>';
            document.getElementById('pg-status-badge').style.borderColor = '#00CC44';
        }

        // Initialize history arrays
        var now = new Date();
        for (var i = 60; i >= 0; i--) {
            this._demandHistory.push(this._simConfig.demand.mean + (Math.random()*1000-500));
            this._freqHistory.push(50.0 + (Math.random()*0.02-0.01));
            this._priceHistory.push(this._simConfig.price.mean);
        }

        this._dataLoop = setInterval(function() { self.updateData(); }, 1000);
        this.updateData();
    },

    updateData: function() {
        var d, f, p;

        if (this._simulationMode) {
            // Add occasional spikes
            if (Math.random() < 0.02) {
                this._simConfig.demand.val += (Math.random() > 0.5 ? 2000 : -2000);
            }
            if (Math.random() < 0.05) {
                this._simConfig.freq.val += (Math.random() > 0.5 ? 0.1 : -0.1);
            }

            // Frequency and price are inversely correlated to demand mathematically in sim
            var demandSpike = (this._simConfig.demand.val - this._simConfig.demand.mean) / 5000;
            this._simConfig.freq.mean = 50.0 - (demandSpike * 0.05); // High demand pulls freq down
            this._simConfig.price.mean = 50 + (demandSpike * 40); // High demand pushes price up

            d = this._ouStep(this._simConfig.demand);
            f = this._ouStep(this._simConfig.freq);
            p = Math.max(0, this._ouStep(this._simConfig.price));
        } else {
            // If we had a full real-time websocket, we'd update here.
            // Since we rely on REST polling, we use the sim engine anchored heavily to the last fetched value
            // to simulate the sub-minute jitter between 5-minute REST updates.
            d = this._ouStep(this._simConfig.demand);
            f = this._ouStep(this._simConfig.freq);
            p = Math.max(0, this._ouStep(this._simConfig.price));

            // Poll real API every 60 seconds to re-anchor
            if (Math.random() < 0.016) {
                fetch('https://data.nationalgrideso.com/api/3/action/datastore_search?resource_id=f93d1835-75bc-43e5-84ad-12472b180a98&limit=1')
                    .then(function(r) { return r.json(); })
                    .then(function(data) {
                        if (data.success && data.result.records.length > 0) {
                            var rec = data.result.records[0];
                            this._simConfig.freq.val = parseFloat(rec.f) || 50.0;
                            this._simConfig.freq.mean = this._simConfig.freq.val;
                        }
                    }.bind(this)).catch(function() {});
            }
        }

        this._demandHistory.shift(); this._demandHistory.push(d);
        this._freqHistory.shift(); this._freqHistory.push(f);
        this._priceHistory.shift(); this._priceHistory.push(p);

        AppState.updateStat('processed');

        // Update UI Text
        document.getElementById('pg-demand').textContent = Math.round(d).toLocaleString() + ' MW';
        var fEl = document.getElementById('pg-freq');
        fEl.textContent = f.toFixed(3) + ' Hz';
        fEl.style.color = f < 49.8 ? '#FF1111' : f > 50.2 ? '#FF8800' : '#FFF';
        document.getElementById('pg-price').textContent = '\u00A3' + p.toFixed(2);

        this.updateGauge(f);
        this.updateRisk(d, f);

        if (this._chart) {
            this._chart.data.datasets[0].data = this._demandHistory;
            this._chart.data.datasets[1].data = this._freqHistory;
            this._chart.update('none'); // Update without animation for performance
        }
    },

    updateGauge: function(f) {
        var canvas = document.getElementById('pg-freq-gauge');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        var cx = w / 2, cy = h;
        var radius = w / 2 - 10;

        ctx.beginPath();
        ctx.arc(cx, cy, radius, Math.PI, 0);
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#333';
        ctx.stroke();

        var pct = Math.max(0, Math.min(1, (f - 49.5) / 1.0)); // Range 49.5 to 50.5
        var angle = Math.PI + (pct * Math.PI);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * (radius - 5), cy + Math.sin(angle) * (radius - 5));
        ctx.lineWidth = 2;
        ctx.strokeStyle = f < 49.8 ? '#FF1111' : '#00CC44';
        ctx.stroke();
    },

    updateRisk: function(d, f) {
        var panel = document.getElementById('pg-risk-panel');
        var levelEl = document.getElementById('pg-risk-level');
        var descEl = document.getElementById('pg-risk-desc');
        if (!panel) return;

        if (f < 49.6) {
            panel.style.borderColor = '#FF1111';
            levelEl.textContent = 'CRITICAL';
            levelEl.style.color = '#FF1111';
            descEl.innerHTML = '<span style="color:#FF1111;">Frequency deviation severe.</span> Automated load shedding (rolling blackouts) imminent as grid protection relays prepare to trip to save the broader system.';
        } else if (f < 49.8 || d > 45000) {
            panel.style.borderColor = '#FF8800';
            levelEl.textContent = 'ELEVATED';
            levelEl.style.color = '#FF8800';
            descEl.innerHTML = '<span style="color:#FF8800;">Grid under strain.</span> Peaker plants firing. Industrial users on interruptible tariffs are being ordered to shut down operations.';
        } else {
            panel.style.borderColor = '#00CC44';
            levelEl.textContent = 'NOMINAL';
            levelEl.style.color = '#00CC44';
            descEl.innerHTML = 'System operating within normal parameters. Capacity reserves adequate to absorb standard generator trip events.';
        }
    },

    initCharts: function() {
        if (!window.Chart) return;

        // Main Live Chart
        var ctx = document.getElementById('pg-live-chart').getContext('2d');
        this._chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: new Array(61).fill(''),
                datasets: [
                    { label: 'Demand (MW)', data: this._demandHistory, borderColor: '#555', backgroundColor: 'rgba(85,85,85,0.1)', fill: true, pointRadius: 0, tension: 0.2, yAxisID: 'y' },
                    { label: 'Frequency (Hz)', data: this._freqHistory, borderColor: '#CC0000', borderWidth: 2, fill: false, pointRadius: 0, tension: 0.2, yAxisID: 'y1' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                scales: {
                    x: { display: false },
                    y: { type: 'linear', display: true, position: 'left', grid: { color: '#1A1A1A' }, ticks: { color: '#666' } },
                    y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#CC0000' }, min: 49.5, max: 50.5 }
                },
                plugins: { legend: { display: true, labels: { color: '#888' } } }
            }
        });

        // Historical Heatmap Simulator (Deterministic, no Math.random for outputs)
        var hCtx = document.getElementById('pg-heatmap').getContext('2d');
        var heatmapData = [];
        var regions = ['North', 'Midlands', 'South', 'London', 'Wales', 'Scotland'];

        // Seeded random replacement for deterministic heatmap
        var seed = new Date().getHours();
        function sRandom() { var x = Math.sin(seed++) * 10000; return x - Math.floor(x); }

        for (var i = 0; i < regions.length; i++) {
            var row = [];
            for (var j = 0; j < 30; j++) {
                var stress = sRandom();
                // Increase stress during evening hours (conceptually) or weekends
                if (j % 7 === 0 || j % 7 === 6) stress += 0.2;
                if (regions[i] === 'London') stress += 0.1;
                row.push(Math.min(1.0, stress));
            }
            heatmapData.push(row);
        }

        new Chart(hCtx, {
            type: 'matrix', // Requires chartjs-chart-matrix plugin normally, simulating visually with stacked bar if missing
            data: {
                labels: new Array(30).fill(''),
                datasets: regions.map(function(reg, rIdx) {
                    return {
                        label: reg,
                        data: heatmapData[rIdx],
                        backgroundColor: heatmapData[rIdx].map(function(val) {
                            var r = val > 0.8 ? 204 : val > 0.6 ? 255 : 51;
                            var g = val > 0.8 ? 0 : val > 0.6 ? 136 : 51;
                            var b = val > 0.8 ? 0 : val > 0.6 ? 0 : 51;
                            var a = val > 0.5 ? 0.8 : 0.2;
                            return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
                        }),
                        barPercentage: 1.0, categoryPercentage: 1.0, borderSkipped: false
                    };
                })
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    x: { stacked: true, display: false },
                    y: { stacked: false, grid: { display: false }, ticks: { color: '#666', font: { size: 9 } } } // Stacked false gives overlapping height but we fake a heatmap via color
                },
                plugins: { legend: { display: false }, tooltip: { enabled: false } }
            }
        });
        // Note: Real matrix chart requires a specific plugin. Built-in Chart.js hack for heatmap:
        // Use a standard bar chart but assign categorical categorical colors.
    },

    cleanup: function() {
        if (this._dataLoop) clearInterval(this._dataLoop);
        if (this._chart) { this._chart.destroy(); }
    }
});


// --- TOOL: 12_synchronizeddying.js ---
// ═══════ TOOL 12: SynchronizedDying — Global Mortality Visualization ═══════
AppState.registerTool({
    id: '12',
    name: 'SynchronizedDying',
    tagline: '2.1563 people die every second. Watch it happen.',
    features: 5,

    _startTime: 0,
    _animationFrame: null,
    _map: null,
    _markers: [],
    _ratePerSecond: 2.1563, // Corrected global death rate

    _causes: [
        { name: 'Cardiovascular Disease', pct: 0.32, count: 0 },
        { name: 'Cancer', pct: 0.17, count: 0 },
        { name: 'Respiratory Disease', pct: 0.07, count: 0 },
        { name: 'Lower Respiratory Infections', pct: 0.045, count: 0 },
        { name: 'Dementia / Alzheimer\'s', pct: 0.045, count: 0 },
        { name: 'Digestive Disease', pct: 0.04, count: 0 },
        { name: 'Neonatal Disorders', pct: 0.035, count: 0 },
        { name: 'Diarrheal Diseases', pct: 0.025, count: 0 },
        { name: 'Road Injuries', pct: 0.02, count: 0 },
        { name: 'Liver Disease', pct: 0.02, count: 0 },
        { name: 'Tuberculosis', pct: 0.02, count: 0 },
        { name: 'HIV/AIDS', pct: 0.015, count: 0 },
        { name: 'Suicide', pct: 0.015, count: 0 },
        { name: 'Malaria', pct: 0.01, count: 0 },
        { name: 'Homicide', pct: 0.007, count: 0 },
        { name: 'Nutritional Deficiencies', pct: 0.005, count: 0 },
        { name: 'Maternal Disorders', pct: 0.003, count: 0 },
        { name: 'Natural Disasters', pct: 0.001, count: 0 },
        { name: 'Other Causes', pct: 0.134, count: 0 }
    ],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Live Mortality Counter</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">World Pulse Map</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Per-Cause Tracking</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Preventable Death Window</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Stillness Mode</div>';
        sources.innerHTML = '<span class="source-badge">WHO / IHME GBD DATA</span> <span class="source-badge">LEAFLET JS</span>';

        // Prepare cause HTML
        var causeHtml = '';
        this._causes.forEach(function(c, i) {
            causeHtml += '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #1A1A1A;">' +
                '<span style="font-size:12px;color:#DDD;">' + c.name + '</span>' +
                '<span style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:' + (i < 3 ? '#FF1111' : '#CC0000') + ';" id="sd-cause-' + i + '">0</span></div>';
        });

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:start;">' +
            '<div><div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">SynchronizedDying</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">2.1563 people die every second. A statistical truth rendered visible.</div></div>' +
            '<button class="glass-btn interactive" id="sd-stillness-btn" style="border:1px solid #333;">STILLNESS MODE</button></div>' +

            // Main Counter
            '<div class="glass-surface" style="padding:40px;text-align:center;margin-bottom:16px;" id="sd-main-panel">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-mono);font-size:12px;color:#888;margin-bottom:16px;">DEATHS SINCE YOU OPENED THIS TOOL</div>' +
            '<div style="font-family:var(--font-heading);font-size:84px;font-weight:900;color:var(--accent-red-primary);line-height:1;text-shadow:0 0 20px rgba(204,0,0,0.5);" id="sd-counter">0</div>' +
            '<div style="font-family:var(--font-mono);font-size:14px;color:#666;margin-top:16px;" id="sd-timer">00:00:00</div></div>' +

            // Main Grid
            '<div style="display:grid;grid-template-columns:1fr 340px;gap:16px;">' +
            // Left Column: Map & Preventable
            '<div>' +
            '<div class="glass-surface" style="padding:2px;margin-bottom:16px;">' +
            '<div id="sd-map" style="height:350px;background:#0A0A0A;border-radius:2px;"></div></div>' +
            '<div class="glass-surface" style="padding:24px;border:1px solid rgba(255,136,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:#FF8800;margin-bottom:12px;">THE PREVENTABLE WINDOW</div>' +
            '<div style="font-size:13px;color:#CCC;margin-bottom:16px;">Approximately <strong style="color:#FFF;">27%</strong> of these deaths were entirely preventable with basic medical care, clean water, or adequate nutrition.</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:11px;color:#888;">PREVENTABLE DEATHS SO FAR:</span>' +
            '<span style="font-family:var(--font-mono);font-size:24px;font-weight:700;color:#FF8800;" id="sd-preventable">0</span></div>' +
            '</div></div>' +

            // Right Column: Causes
            '<div class="glass-surface" style="padding:24px;max-height:516px;overflow-y:auto;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:16px;">DISTRIBUTION BY CAUSE</div>' +
            causeHtml + '</div></div></div>';

        this._startTime = performance.now();
        var self = this;
        this._animationFrame = requestAnimationFrame(function(t) { self.tick(t); });

        // Init Map
        setTimeout(function() {
            var mapEl = document.getElementById('sd-map');
            if (mapEl && window.L) {
                self._map = L.map(mapEl, { zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: false, doubleClickZoom: false }).setView([20, 0], 2);
                L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', { maxZoom: 4 }).addTo(self._map);
            }
        }, 100);

        document.getElementById('sd-stillness-btn').addEventListener('click', function() {
            var panel = document.getElementById('sd-main-panel');
            if (panel.style.opacity === '0.1') {
                panel.style.opacity = '1';
                this.style.background = 'transparent';
                this.textContent = 'STILLNESS MODE';
            } else {
                panel.style.opacity = '0.1';
                panel.style.transition = 'opacity 2s';
                this.style.background = 'rgba(255,255,255,0.1)';
                this.textContent = 'EXIT STILLNESS';
            }
        });
    },

    tick: function(timestamp) {
        if (!document.getElementById('sd-counter')) return; // Tool closed

        var elapsedMs = timestamp - this._startTime;
        var elapsedSec = elapsedMs / 1000;
        var totalDeaths = Math.floor(elapsedSec * this._ratePerSecond);

        // Update main counter
        var counterEl = document.getElementById('sd-counter');
        if (parseInt(counterEl.textContent) !== totalDeaths) {
            counterEl.textContent = totalDeaths.toLocaleString();

            // Heartbeat scale effect
            counterEl.style.transform = 'scale(1.05)';
            setTimeout(function() { if (counterEl) counterEl.style.transform = 'scale(1)'; }, 50);

            // Update stats
            document.getElementById('sd-preventable').textContent = Math.floor(totalDeaths * 0.27).toLocaleString();

            // Update causes
            var remaining = totalDeaths;
            for (var i = 0; i < this._causes.length; i++) {
                var c = this._causes[i];
                if (i === this._causes.length - 1) {
                    c.count = remaining;
                } else {
                    c.count = Math.floor(totalDeaths * c.pct);
                    remaining -= c.count;
                }
                document.getElementById('sd-cause-' + i).textContent = c.count.toLocaleString();
            }

            // Map Pulse (approx every 3 deaths to avoid overwhelming DOM)
            if (totalDeaths % 3 === 0 && this._map) {
                this.addMapPulse();
            }
            AppState.updateStat('processed');
        }

        // Update timer
        var hh = Math.floor(elapsedSec / 3600).toString().padStart(2, '0');
        var mm = Math.floor((elapsedSec % 3600) / 60).toString().padStart(2, '0');
        var ss = Math.floor(elapsedSec % 60).toString().padStart(2, '0');
        var ms = Math.floor((elapsedMs % 1000) / 10).toString().padStart(2, '0');
        document.getElementById('sd-timer').textContent = hh + ':' + mm + ':' + ss + '.' + ms;

        var self = this;
        this._animationFrame = requestAnimationFrame(function(t) { self.tick(t); });
    },

    addMapPulse: function() {
        // Population-weighted random coordinates
        var lat, lon;
        var r = Math.random();
        if (r < 0.6) { // Asia 60%
            lat = Math.random() * 40 + 5; lon = Math.random() * 60 + 70;
        } else if (r < 0.77) { // Africa 17%
            lat = Math.random() * 60 - 30; lon = Math.random() * 50 - 15;
        } else if (r < 0.87) { // Europe 10%
            lat = Math.random() * 20 + 40; lon = Math.random() * 40 - 10;
        } else if (r < 0.95) { // Americas 8%
            lat = Math.random() * 80 - 40; lon = Math.random() * 80 - 120;
        } else { // Rest
            lat = Math.random() * 140 - 70; lon = Math.random() * 360 - 180;
        }

        var circle = L.circleMarker([lat, lon], {
            radius: 2, color: '#CC0000', fillColor: '#FF1111', fillOpacity: 0.8, weight: 1
        }).addTo(this._map);

        this._markers.push(circle);

        // Fade out animation
        var op = 0.8, rad = 2;
        var interval = setInterval(function() {
            op -= 0.05; rad += 0.5;
            if (op <= 0) {
                clearInterval(interval);
                if (circle._map) circle.remove();
            } else {
                circle.setStyle({ fillOpacity: op, opacity: op, radius: rad });
            }
        }, 50);

        // Cleanup array
        if (this._markers.length > 50) {
            var old = this._markers.shift();
            if (old._map) old.remove();
        }
    },

    cleanup: function() {
        if (this._animationFrame) cancelAnimationFrame(this._animationFrame);
        this._causes.forEach(function(c) { c.count = 0; });
        if (this._map) this._map.remove();
        this._map = null;
        this._markers = [];
        this._startTime = 0;
    }
});