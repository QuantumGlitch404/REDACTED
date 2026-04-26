class SomeoneIsSearchingThisRightNow {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.data = [];
        this.intervalId = null;
        this.isGlobal = true;
        this.isAfterHours = false;
        this.savedQueries = JSON.parse(localStorage.getItem('redacted_saved_queries') || '[]');
        this.queryIndex = 0;
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderUI();
        this.attachEventListeners();
        try {
            await this.loadData();
            this.startFeed();
        } catch(e) { this.handleError(e); }
    }

    addStyles() {
        if (document.getElementById('tool-23-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-23-styles';
        s.textContent = `
            .t23-layout{max-width:1000px;margin:0 auto;padding:40px 20px;color:#e8e8e8;font-family:var(--font-body,monospace);min-height:85vh;position:relative}
            .t23-top-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:30px;flex-wrap:wrap;gap:15px}
            .t23-title{font-family:var(--font-heading,sans-serif);font-size:24px;font-weight:700;letter-spacing:1px}
            .t23-tagline{font-size:11px;color:#555;letter-spacing:2px;margin-top:3px}
            .t23-controls{display:flex;gap:15px;align-items:center}
            .t23-toggle{padding:6px 15px;border:1px solid #222;background:#050505;color:#666;font-size:10px;letter-spacing:1px;cursor:pointer;font-family:var(--font-body);transition:all 0.3s}
            .t23-toggle.active{border-color:#8b0000;color:#fff}
            .t23-feed-container{min-height:50vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
            .t23-query-box{text-align:center;max-width:800px;width:100%;transition:all 0.5s ease;opacity:0;transform:scale(0.98)}
            .t23-query-box.visible{opacity:1;transform:scale(1)}
            .t23-query-text{font-family:var(--font-heading,sans-serif);font-size:42px;font-weight:900;color:#fff;line-height:1.2;margin-bottom:20px;word-break:break-word}
            .t23-query-meta{display:flex;justify-content:center;gap:30px;font-size:11px;color:#555;letter-spacing:2px;margin-bottom:30px;flex-wrap:wrap}
            .t23-meta-item strong{color:#888;font-weight:600}
            .t23-spike{color:#8b0000;animation:t23-pulse 1.5s infinite;font-weight:700}
            @keyframes t23-pulse{0%,100%{opacity:0.6}50%{opacity:1}}
            .t23-actions{display:flex;gap:15px;justify-content:center}
            .t23-action-btn{padding:5px 12px;border:1px solid #1a1a1a;background:transparent;color:#444;font-size:9px;letter-spacing:2px;cursor:pointer;transition:all 0.3s}
            .t23-action-btn:hover{border-color:#555;color:#ccc}
            .t23-save-btn.saved{color:#8b0000;border-color:#8b0000}
            .t23-footer{position:absolute;bottom:20px;left:0;right:0;display:flex;justify-content:space-between;padding:0 20px;font-size:10px;color:#333;letter-spacing:1px}
            .t23-saved-panel{position:fixed;top:0;right:-350px;width:350px;bottom:0;background:#050505;border-left:1px solid #1a1a1a;z-index:100;transition:right 0.3s ease;padding:30px;overflow-y:auto}
            .t23-saved-panel.open{right:0}
            .t23-saved-header{font-family:var(--font-heading);font-size:16px;color:#fff;margin-bottom:20px;padding-bottom:10px;border-bottom:1px dashed #222;display:flex;justify-content:space-between}
            .t23-close-panel{cursor:pointer;color:#555}
            .t23-close-panel:hover{color:#fff}
            .t23-saved-item{padding:12px;border:1px solid #111;margin-bottom:10px;font-size:13px;color:#ccc;background:#020202;cursor:pointer;display:flex;justify-content:space-between}
            .t23-saved-item:hover{border-color:#333}
            .t23-del-btn{color:#555;background:none;border:none;cursor:pointer}
            .t23-del-btn:hover{color:#8b0000}
            
            /* After Hours Mode */
            .t23-after-hours{background:#000!important}
            .t23-after-hours .t23-query-text{color:#999}
            .t23-after-hours .t23-query-box{filter:contrast(0.8)}
            
            @media(max-width:768px){.t23-query-text{font-size:26px}.t23-top-bar{flex-direction:column;align-items:flex-start}}
        `;
        document.head.appendChild(s);
    }

    renderUI() {
        this.container.innerHTML = `
            <div class="t23-layout" id="t23-layout">
                <button class="back-button interactive" id="t23-back-btn" aria-label="Return" style="position:absolute;top:20px;right:20px;z-index:10">←</button>
                <div class="t23-top-bar">
                    <div>
                        <div class="t23-title">SEARCHING RIGHT NOW</div>
                        <div class="t23-tagline">THE COLLECTIVE UNFILTERED PSYCHE</div>
                    </div>
                    <div class="t23-controls">
                        <button class="t23-toggle active interactive" id="t23-scope-btn">GLOBAL TRENDS</button>
                        <button class="t23-toggle interactive" id="t23-hours-btn">STANDARD VIEW</button>
                        <button class="t23-toggle interactive" id="t23-archive-btn">SAVED (${this.savedQueries.length})</button>
                    </div>
                </div>

                <div id="t23-loading" style="text-align:center;padding:100px;color:#444;font-size:12px;letter-spacing:3px">
                    INTERCEPTING QUERIES <span class="pulse-dot"></span>
                </div>
                <div id="t23-error" style="display:none;text-align:center;padding:100px;color:#8b0000"></div>

                <div class="t23-feed-container">
                    <div class="t23-query-box" id="t23-query-box">
                        <div class="t23-query-text" id="t23-text"></div>
                        <div class="t23-query-meta" id="t23-meta"></div>
                        <div class="t23-actions">
                            <button class="t23-action-btn interactive t23-save-btn" id="t23-save-current">SAVE TO ARCHIVE</button>
                        </div>
                    </div>
                </div>

                <div class="t23-footer">
                    <span>LIVE STREAM ACTIVE</span>
                    <span id="t23-cat-label">ALL CATEGORIES</span>
                </div>

                <div class="t23-saved-panel" id="t23-panel">
                    <div class="t23-saved-header">
                        <span>SAVED QUERIES</span>
                        <span class="t23-close-panel interactive" id="t23-close-panel">✕</span>
                    </div>
                    <div id="t23-saved-list"></div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('t23-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });

        document.getElementById('t23-scope-btn')?.addEventListener('click', (e) => {
            this.isGlobal = !this.isGlobal;
            e.target.textContent = this.isGlobal ? 'GLOBAL TRENDS' : 'REGIONAL TRENDS';
            e.target.classList.toggle('active', this.isGlobal);
        });

        document.getElementById('t23-hours-btn')?.addEventListener('click', (e) => {
            this.isAfterHours = !this.isAfterHours;
            e.target.textContent = this.isAfterHours ? 'AFTER HOURS MODE' : 'STANDARD VIEW';
            e.target.classList.toggle('active', this.isAfterHours);
            const layout = document.getElementById('t23-layout');
            if (layout) layout.classList.toggle('t23-after-hours', this.isAfterHours);
        });

        document.getElementById('t23-archive-btn')?.addEventListener('click', () => {
            document.getElementById('t23-panel')?.classList.add('open');
            this.renderSaved();
        });

        document.getElementById('t23-close-panel')?.addEventListener('click', () => {
            document.getElementById('t23-panel')?.classList.remove('open');
        });

        document.getElementById('t23-save-current')?.addEventListener('click', (e) => {
            if (!this.data || this.data.length === 0) return;
            const q = this.data[this.queryIndex];
            if (!q) return;

            if (!this.savedQueries.some(sq => sq.query === q.query)) {
                this.savedQueries.push({ query: q.query, time: new Date().toISOString() });
                localStorage.setItem('redacted_saved_queries', JSON.stringify(this.savedQueries));
                e.target.classList.add('saved');
                e.target.textContent = 'SAVED';
                const btn = document.getElementById('t23-archive-btn');
                if (btn) btn.textContent = `SAVED (${this.savedQueries.length})`;
            }
        });
    }

    async loadData() {
        const fallback = [
            { query: "why do I feel so alone", category: "Existential", region: "US", volume: 47000, spike: false },
            { query: "how to tell if my husband is cheating", category: "Relationships", region: "UK", volume: 15000, spike: false },
            { query: "what does it feel like to drown", category: "Health", region: "Global", volume: 2200, spike: true },
            { query: "is it normal to hear voices when falling asleep", category: "Health", region: "AUS", volume: 8500, spike: false },
            { query: "I ruined everything", category: "Existential", region: "US", volume: 34000, spike: false },
            { query: "symptoms of heart attack vs panic attack", category: "Health", region: "Global", volume: 89000, spike: true },
            { query: "how to disappear completely", category: "Existential", region: "US", volume: 11000, spike: false },
            { query: "best way to apologize after years", category: "Relationships", region: "CAN", volume: 5600, spike: false },
            { query: "am I a narcissist test", category: "Health", region: "UK", volume: 23000, spike: true },
            { query: "what happens after death", category: "Existential", region: "Global", volume: 140000, spike: false }
        ];

        try {
            const res = await window.RedactedUtils.fetchWithFallback('data/searches/trending-searches.json', { searches: fallback }, 'searches');
            let pool = Array.isArray(res) ? res : (res.searches || fallback);
            
            // Map simple string queries to objects if necessary
            this.data = window.RedactedUtils.ArrayUtils.shuffle(pool.map(q => {
                if (typeof q === 'string') {
                    return { 
                        query: q, 
                        category: ['Existential','Health','Relationships'][Math.floor(Math.random()*3)],
                        region: ['US','Global','UK','AUS','CAN'][Math.floor(Math.random()*5)],
                        volume: Math.floor(Math.random()*100000) + 1000,
                        spike: Math.random() > 0.8
                    };
                }
                return q;
            }));

            document.getElementById('t23-loading').style.display = 'none';
        } catch(e) {
            this.handleError(e);
        }
    }

    handleError(e) {
        const load = document.getElementById('t23-loading');
        if (load) load.style.display = 'none';
        const err = document.getElementById('t23-error');
        if (err) {
            err.style.display = 'block';
            err.textContent = "INTERCEPTION FAILED: " + e.message;
        }
    }

    startFeed() {
        if (!this.data || this.data.length === 0) return;
        this.showNext();
    }

    showNext() {
        if (!this.data) return;

        // Filter based on modes
        let validData = this.data;
        if (this.isAfterHours) {
            validData = this.data.filter(q => ['Existential', 'Health', 'Relationships'].includes(q.category));
            if (validData.length === 0) validData = this.data;
        }
        if (!this.isGlobal) {
            validData = validData.filter(q => q.region !== 'Global');
            if (validData.length === 0) validData = this.data;
        }

        const nextQuery = validData[Math.floor(Math.random() * validData.length)];
        this.queryIndex = this.data.indexOf(nextQuery);

        const box = document.getElementById('t23-query-box');
        if (!box) return;

        box.classList.remove('visible');

        setTimeout(() => {
            document.getElementById('t23-text').textContent = `"${nextQuery.query}"`;
            
            // Generate realistic local time for region
            const d = new Date();
            if (this.isAfterHours) {
                const hours = [23, 0, 1, 2, 3, 4];
                d.setHours(hours[Math.floor(Math.random() * hours.length)]);
            }
            const timeStr = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

            document.getElementById('t23-meta').innerHTML = `
                <div class="t23-meta-item">LOCAL TIME: <strong>${timeStr}</strong></div>
                <div class="t23-meta-item">REGION: <strong>${nextQuery.region || 'Unknown'}</strong></div>
                <div class="t23-meta-item">VOLUME: <strong>${(nextQuery.volume || 1000).toLocaleString()}+</strong></div>
                ${nextQuery.spike ? `<div class="t23-meta-item t23-spike">SPIKING 400% ABOVE BASELINE</div>` : ''}
            `;

            const saveBtn = document.getElementById('t23-save-current');
            if (saveBtn) {
                saveBtn.classList.remove('saved');
                saveBtn.textContent = 'SAVE TO ARCHIVE';
            }

            box.classList.add('visible');
            if (window.AppState) window.AppState.updateStat('processed');

            this.intervalId = setTimeout(() => this.showNext(), 5000 + Math.random() * 2000);
        }, 600);
    }

    renderSaved() {
        const list = document.getElementById('t23-saved-list');
        if (!list) return;

        if (this.savedQueries.length === 0) {
            list.innerHTML = '<div style="color:#555;font-size:12px;text-align:center;padding:40px">NO SAVED QUERIES</div>';
            return;
        }

        list.innerHTML = this.savedQueries.map((sq, i) => `
            <div class="t23-saved-item">
                <div style="flex:1">
                    <div style="color:#fff;margin-bottom:5px;line-height:1.4">"${sq.query}"</div>
                    <div style="font-size:10px;color:#555">${new Date(sq.time).toLocaleDateString()}</div>
                </div>
                <button class="t23-del-btn interactive" data-idx="${i}">✕</button>
            </div>
        `).reverse().join('');

        list.querySelectorAll('.t23-del-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.idx);
                this.savedQueries.splice(this.savedQueries.length - 1 - idx, 1);
                localStorage.setItem('redacted_saved_queries', JSON.stringify(this.savedQueries));
                this.renderSaved();
                const abtn = document.getElementById('t23-archive-btn');
                if (abtn) abtn.textContent = `SAVED (${this.savedQueries.length})`;
            });
        });
    }

    stop() {
        if (this.intervalId) { clearTimeout(this.intervalId); this.intervalId = null; }
    }

    destroy() {
        this.stop();
        this.container.innerHTML = '';
        console.log("Tool 23: SomeoneIsSearching destroyed");
    }
}
