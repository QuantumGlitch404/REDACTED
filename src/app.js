// --- GLOBAL APP STATE & ORCHESTRATION ---
const AppState = {
    currentRoute: 'home',
    currentCategoryId: null,
    currentToolId: null,
    stats: { stripped: 0, surfaced: 0, processed: 0 },
    privacyMode: false,
    settingsOpen: false,
    tools: {},
    tools: {
        '13': {
            id: '13',
            name: 'RightNowSomeoneJustDied',
            tagline: 'A name. A country. An age. Every 1.8 seconds. Forever.',
            category: '03',
            features: 13,
            init: function(containerId) { return window.currentTool = new RightNowSomeoneJustDied(containerId); }
        },
        '14': {
            id: '14', 
            name: 'TheObserver',
            tagline: 'You are watching yourself from 7 seconds ago.',
            category: '03',
            features: 9,
            requiresCamera: true,
            init: function(containerId) { return window.currentTool = new TheObserver(containerId); }
        },
        '15': {
            id: '15',
            name: 'WhenYouWereConceived', 
            tagline: "You know your birthday. You've never thought about the week you were created.",
            category: '03',
            features: 14,
            init: function(containerId) { return window.currentTool = new WhenYouWereConceived(containerId); }
        },
        '16': {
            id: '16',
            name: 'AliveCounter',
            tagline: 'Your heart has beaten billions of times. Watch it continue.',
            category: '03',
            features: 16,
            init: function(containerId) { return window.currentTool = new AliveCounter(containerId); }
        },
        '17': {
            id: '17',
            name: 'TheSilenceBetweenMessages',
            tagline: 'You have been alone with your thoughts for 00:00:00.',
            category: '03',
            features: 8,
            init: function(containerId) { return window.currentTool = new TheSilenceBetweenMessages(containerId); }
        },
        '18': {
            id: '18',
            name: 'FamousLastWords',
            tagline: "Every 10 seconds, someone's final sentence.",
            category: '03',
            features: 12,
            init: function(containerId) { return window.currentTool = new FamousLastWords(containerId); }
        },
        '19': {
            id: '19',
            name: 'YouAreOlderThan',
            tagline: 'Google Maps. YouTube. The iPhone. You are older than all of them.',
            category: '03',
            features: 12,
            init: function(containerId) { return window.currentTool = new YouAreOlderThan(containerId); }
        },
        '20': {
            id: '20',
            name: 'TheLastNormalDay',
            tagline: 'Before everything changed. This is what that day looked like.',
            category: '03',
            features: 13,
            init: function(containerId) { return window.currentTool = new TheLastNormalDay(containerId); }
        },
        '21': {
            id: '21',
            name: 'AmbientCrimeScanner',
            tagline: '03:14 — Domestic disturbance. The city never stops calling.',
            category: '03',
            features: 12,
            init: function(containerId) { return window.currentTool = new AmbientCrimeScanner(containerId); }
        },
        '22': {
            id: '22',
            name: 'SymmetryBrutalist',
            tagline: 'Your left half and your right half are two different people.',
            category: '03',
            features: 13,
            requiresCamera: true,
            init: function(containerId) { return window.currentTool = new SymmetryBrutalist(containerId); }
        },
        '23': {
            id: '23',
            name: 'SomeoneIsSearchingThisRightNow',
            tagline: 'What people are typing into search boxes at this exact second.',
            category: '03',
            features: 13,
            init: function(containerId) { return window.currentTool = new SomeoneIsSearchingThisRightNow(containerId); }
        }
    },
    categories: {
        '01': { id: '01', name: 'YOU ARE THE TARGET', subtitle: 'Personal Exposure Intelligence', description: 'Tools designed to reveal exactly what your personal data, files, and devices broadcast to the world.', tools: ['01', '02', '03', '04', '05'] },
        '02': { id: '02', name: 'THE WORLD HAS A HIDDEN LAYER', subtitle: 'Macro Environmental Intelligence', description: 'Systems that monitor the physical and digital infrastructure surrounding you.', tools: ['06', '07', '08', '09', '10', '11', '12'] },
        '03': { id: '03', name: 'THE MIRROR SHOWS MORE THAN YOUR FACE', subtitle: 'Confrontation tools', description: 'Mortality. Time. Silence. The experiences that data can produce when pointed at existence itself.', tools: ['13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'] }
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
        if(window.currentTool && typeof window.currentTool.destroy === 'function') {
            window.currentTool.destroy();
            window.currentTool = null;
        }
        this.currentRoute = route;
        
        // Hide all static tool views first
        document.querySelectorAll('.tool-view').forEach(function(el) { el.style.display = 'none'; });
        contentArea.style.display = 'block';

        if (route === 'home') { this.currentCategoryId = null; this.currentToolId = null; this.renderHome(contentArea); }
        else if (route === 'category') { this.currentCategoryId = categoryId; this.currentToolId = null; this.renderCategory(contentArea, categoryId); }
        else if (route === 'tool') { this.currentCategoryId = categoryId; this.currentToolId = toolId; this.renderTool(contentArea, toolId); }
        
        document.querySelectorAll('.nav-pill').forEach(function(p) { p.classList.remove('active'); });
        if(categoryId === '01') document.querySelectorAll('.nav-pill')[0].classList.add('active');
        if(categoryId === '02') document.querySelectorAll('.nav-pill')[1].classList.add('active');
        if(categoryId === '03') {
            var p3 = document.querySelectorAll('.nav-pill')[2];
            if(p3) p3.classList.add('active');
        }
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
                '<div class="glass-surface cat-card interactive" onclick="AppState.navigateTo(\'category\', \'03\')">' +
                    '<div class="glass-tx"></div><div class="glass-caustic"></div>' +
                    '<div class="glass-content"><div class="cat-num">03</div><div class="cat-name">THE MIRROR</div>' +
                    '<div class="cat-sub redacted-text">Confrontation tools. Mortality. Time.</div>' +
                    '<div class="cat-badge">11 TOOLS</div><div class="cat-arrow">\u2192</div></div></div>' +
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

    guides: {
        '01': {
            title: 'PhotoGhost — How It Works',
            sections: [
                { h: 'What this tool does', p: 'Every photo you take secretly stores technical data inside the file itself. This data — called EXIF — includes where you were, what device you used, and exactly when you took it. PhotoGhost reads all of that and shows it to you before you post anything.' },
                { h: 'About the "Metadata Stripped" notice', p: 'Images downloaded from Google, Instagram, Twitter, or WhatsApp have already had their EXIF removed by the platform. To see real data, upload a photo directly from your phone\'s camera roll or photo gallery — not a downloaded image.' },
                { h: 'GPS Map', p: 'If your photo contains GPS data, PhotoGhost plots the exact location on a map and tries to resolve it to a street address. This is what anyone who downloads your post can potentially do.' },
                { h: 'Sensor Fingerprint (PRNU)', p: 'Even when all metadata is removed, each camera sensor leaves a unique noise pattern in every photo. This pattern can link photos across platforms. PhotoGhost generates a visual representation of your device\'s signature.' },
                { h: 'Canvas Analysis', p: 'When no EXIF is present, PhotoGhost analyzes the actual pixels — brightness, color temperature, dark vs bright ratios — to infer the likely environment the photo was taken in.' },
                { h: 'Strip Metadata', p: 'Clicking "Strip All Metadata" redraws your image on a clean canvas and saves it as a new file with zero EXIF. Your original file is never touched.' },
                { h: 'Stalker View', p: 'Shows your images ranked by how dangerous they are — in the priority order a hostile person would actually use: location first, then schedule inferred from timestamps, then device identity.' }
            ]
        },
        '02': {
            title: 'MetadataCorpse — How It Works',
            sections: [
                { h: 'What this tool does', p: 'Documents like Word files and PDFs contain hidden data that most people never see. This includes who created the file, everyone who edited it, deleted text that was "removed," internal comments, and file paths from the sender\'s computer. MetadataCorpse extracts all of it.' },
                { h: 'Author Chain', p: 'Shows every person who touched the file, in order, with timestamps. Useful for confirming whether a document was created internally, modified externally, or passed between multiple parties before you received it.' },
                { h: 'Revision History', p: 'Some document formats store previous versions of the text even after saving. MetadataCorpse attempts to surface any recoverable deleted content.' },
                { h: 'Hidden Comments', p: 'Comments left in documents — even ones that were marked as "resolved" or deleted — can still be embedded in the file. This tool extracts them.' },
                { h: 'PDF Analysis', p: 'PDFs carry metadata about the software that created them, conversion history, embedded font licenses, and XMP extended metadata. All of this is extracted and displayed.' },
                { h: 'Sanitize', p: 'One click removes everything. The cleaned version looks identical but carries no author data, no history, no paths, no comments.' }
            ]
        },
        '03': { title: 'ReverseLookup — How It Works', sections: [{ h: 'What this tool does', p: 'Enter any phone number, email address, or username. This tool queries public data sources and aggregated records to find whatever has been publicly linked to that identifier — including names, locations, social profiles, and breach records.' }, { h: 'Privacy note', p: 'All lookups happen via public APIs. Nothing is stored. Your search query leaves your browser only to reach the data source, not any tracking system.' }] },
        '04': { title: 'LinkedInAutopsy — How It Works', sections: [{ h: 'What this tool does', p: 'Analyzes a LinkedIn profile URL and constructs a data portrait — employer history mapped to a timeline, skill gaps, inferred salary range, network size indicators, and how much professional information is publicly visible to anyone.' }] },
        '05': { title: 'SurvivorKit — How It Works', sections: [{ h: 'What this tool does', p: 'A toolkit for people who need to remove their presence from the internet. Generates opt-out request templates for data broker sites, guides you through removing personal information from major platforms, and explains what data brokers actually hold about you.' }] },
        '06': { title: 'OpenCameraFeed — How It Works', sections: [{ h: 'What this tool does', p: 'Finds publicly accessible camera feeds near a geographic area. These are cameras that were left with default credentials or explicitly made public. No hacking involved — this is open data.' }] },
        '07': { title: 'NeighborhoodPulse — How It Works', sections: [{ h: 'What this tool does', p: 'Enter a location and see real-time and historical signal data about that area — social media activity density, reported incidents, noise levels, and environmental sensors where available.' }] },
        '08': { title: 'LandlordHistory — How It Works', sections: [{ h: 'What this tool does', p: 'Enter a property address. This tool searches public property records, code violation databases, and eviction court records to build a history of who owns the property and what has been reported about it.' }] },
        '09': { title: 'CompanyAutopsy — How It Works', sections: [{ h: 'What this tool does', p: 'Enter a company name. This tool pulls public corporate filings, registered agent data, lawsuit history, and financial signals — the kind of background check most people don\'t know how to run.' }] },
        '10': { title: 'WaterTable — How It Works', sections: [{ h: 'What this tool does', p: 'Shows real-time and historical water quality data for your area from public environmental monitoring stations. Includes contaminant levels, historical violations, and source water information.' }] },
        '11': { title: 'PowerGridNow — How It Works', sections: [{ h: 'What this tool does', p: 'Displays live grid load, energy source mix (coal, gas, solar, wind, nuclear), and regional outage data. Shows the real-time state of the electricity infrastructure your area depends on.' }] },
        '12': { title: 'SynchronizedDying — How It Works', sections: [{ h: 'What this tool does', p: 'Shows global mortality events happening simultaneously in real time — statistical deaths by cause, updated continuously. A meditation on the scale of human mortality as a constant background event.' }] },
        '13': { title: 'RightNowSomeoneJustDied — How It Works', sections: [{ h: 'What this tool does', p: 'Every 1.8 seconds, on average, a human being dies. This tool generates a continuous stream of those deaths — name, country, age, cause — drawn from statistical distributions of global mortality data. These are not real individuals. They are statistical projections made viscerally personal.' }] },
        '14': { title: 'TheObserver — How It Works', sections: [{ h: 'What this tool does', p: 'Uses your camera to show you a 7-second delayed feed of yourself. You are watching yourself from the recent past. The delay is configurable. The tool never stores or transmits any camera data.' }] },
        '15': { title: 'WhenYouWereConceived — How It Works', sections: [{ h: 'What this tool does', p: 'Enter your birth date. The tool calculates the approximate two-week window when you were conceived, then retrieves what was happening in the world during those exact days — top songs, news headlines, and historical weather.' }] },
        '16': { title: 'AliveCounter — How It Works', sections: [{ h: 'What this tool does', p: 'Enter your birth date. Eight real-time counters start running: heartbeats, breaths, blinks, calories burned, steps taken, red blood cells produced, neurons fired, and time remaining based on actuarial data. Everything updates every second.' }] },
        '17': { title: 'TheSilenceBetweenMessages — How It Works', sections: [{ h: 'What this tool does', p: 'Measures how long you have been on this page without sending a message. A clock for the silence between your communications. Nothing is tracked or stored.' }] },
        '18': { title: 'FamousLastWords — How It Works', sections: [{ h: 'What this tool does', p: 'Every 10 seconds, the documented final words of a real person appear and fade. The archive contains 2,000 records — historical figures, death row inmates, ordinary people recorded in hospital and hospice logs.' }, { h: 'Hidden search', p: 'Press "/" or Ctrl+F to open a search panel and look up any specific person by name.' }, { h: 'Hidden menu', p: 'A small dot in the bottom-right corner opens a menu for category filtering, contributing a quote, or subscribing to a daily digest.' }] },
        '19': { title: 'YouAreOlderThan — How It Works', sections: [{ h: 'What this tool does', p: 'Enter your birth date. The tool generates a list of technologies, events, institutions, and cultural phenomena that you are older than — things that feel permanent but didn\'t exist when you were born.' }] },
        '20': { title: 'TheLastNormalDay — How It Works', sections: [{ h: 'What this tool does', p: 'Enter a major event that changed your life or the world. The tool identifies the last day before that event — what was playing on radio, what was in the news, what the weather was like — and presents it as a portrait of "before."' }] },
        '21': { title: 'AmbientCrimeScanner — How It Works', sections: [{ h: 'What this tool does', p: 'Streams live and recent crime incident reports from public police data APIs across major cities. Shows incident type, time, and location. The feed updates continuously and demonstrates how constant low-level urban incident activity is.' }] },
        '22': { title: 'SymmetryBrutalist — How It Works', sections: [{ h: 'What this tool does', p: 'Uses your camera to analyze facial symmetry in real time. Mirrors your left half and right half independently to show what you would look like if your face were perfectly symmetrical on each side. Camera data never leaves your device.' }] },
        '23': { title: 'SomeoneIsSearchingThisRightNow — How It Works', sections: [{ h: 'What this tool does', p: 'Shows a simulated stream of what people are typing into search boxes right now — drawn from public trending data, autocomplete patterns, and search volume signals. Demonstrates the collective unconscious of the internet at any given moment.' }] }
    },

    showGuide: function(toolId) {
        var g = this.guides[toolId];
        if (!g) return;
        var existing = document.getElementById('redacted-guide-modal');
        if (existing) existing.remove();
        var modal = document.createElement('div');
        modal.id = 'redacted-guide-modal';
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
        var sectionsHtml = (g.sections || []).map(function(s) {
            return '<div style="margin-bottom:20px;">' +
                '<div style="font-size:11px;font-weight:700;color:#CC0000;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">' + s.h + '</div>' +
                '<div style="font-size:13px;color:#AAA;line-height:1.7;">' + s.p + '</div>' +
                '</div>';
        }).join('');
        modal.innerHTML = '<div style="background:#0A0A0A;border:1px solid #222;max-width:600px;width:100%;max-height:85vh;overflow-y:auto;padding:40px;position:relative;">' +
            '<button onclick="document.getElementById(\'redacted-guide-modal\').remove()" style="position:absolute;top:16px;right:16px;background:transparent;border:none;color:#666;font-size:20px;cursor:pointer;line-height:1;">✕</button>' +
            '<div style="font-size:10px;color:#CC0000;letter-spacing:3px;text-transform:uppercase;margin-bottom:12px;">HOW TO USE</div>' +
            '<div style="font-family:var(--font-heading,sans-serif);font-size:22px;font-weight:700;color:#FFF;margin-bottom:28px;border-bottom:1px solid #1A1A1A;padding-bottom:20px;">' + g.title + '</div>' +
            sectionsHtml +
            '<div style="margin-top:24px;padding-top:16px;border-top:1px solid #1A1A1A;font-size:10px;color:#444;letter-spacing:1px;">CLICK ANYWHERE OUTSIDE TO CLOSE</div>' +
            '</div>';
        modal.addEventListener('click', function(e) { if (e.target === modal) modal.remove(); });
        document.body.appendChild(modal);
    },

    renderTool: function(container, toolId) {
        var tool = this.tools[toolId];
        var self = this;
        if(!tool) { container.innerHTML = '<div style="padding:100px;text-align:center;color:red;">Tool ' + toolId + ' not found.</div>'; return; }

        // Inject floating guide button (works for ALL tool types)
        var injectGuideBtn = function() {
            var existing = document.getElementById('redacted-guide-btn');
            if (existing) existing.remove();
            if (!self.guides[toolId]) return;
            var btn = document.createElement('button');
            btn.id = 'redacted-guide-btn';
            btn.innerHTML = '? GUIDE';
            btn.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:1000;background:#0A0A0A;border:1px solid #333;color:#666;font-family:var(--font-mono,monospace);font-size:10px;letter-spacing:2px;padding:8px 14px;cursor:pointer;transition:all 0.2s;';
            btn.onmouseenter = function() { btn.style.borderColor='#CC0000'; btn.style.color='#CC0000'; };
            btn.onmouseleave = function() { btn.style.borderColor='#333'; btn.style.color='#666'; };
            btn.onclick = function() { self.showGuide(toolId); };
            document.body.appendChild(btn);
        };

        // Custom Cat 03 Class Object Router
        if (tool.init) {
            container.style.display = 'none';
            var specificContainer = document.getElementById('tool-' + toolId + '-container');
            if (specificContainer) {
                specificContainer.style.display = 'block';
                tool.init('tool-' + toolId + '-container');
            }
            injectGuideBtn();
            return;
        }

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
        injectGuideBtn();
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
    if(pills.length >= 2) {
        pills[0].addEventListener('click', function() { AppState.navigateTo('category', '01'); });
        pills[1].addEventListener('click', function() { AppState.navigateTo('category', '02'); });
    }
    if(pills.length >= 3) {
        pills[2].addEventListener('click', function() { AppState.navigateTo('category', '03'); });
    }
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
