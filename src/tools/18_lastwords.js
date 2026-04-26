class FamousLastWords {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.data = [];
        this.filteredData = [];
        this.currentIndex = 0;
        
        this.timerId = null;
        this.isPausedByHover = false;
        
        this.QUOTE_DURATION = 10000;
        this.FADE_MS = 2000; 
        
        this.isNight = false;
        this.categoryFilter = 'all';

        this.init();
    }

    async init() {
        this.checkNightMode();
        this.addStyles();
        this.renderUI();
        this.attachGlobalListeners();
        
        try {
            await this.loadData();
            this.attachEventListeners();
            this.startCycle();
        } catch (e) {
            console.error('T18 Error', e);
        }
    }

    checkNightMode() {
        const h = new Date().getHours();
        this.isNight = h >= 22 || h < 6;
        if (this.isNight) {
            this.FADE_MS = 4000;
            this.QUOTE_DURATION = 14000;
        }
    }

    addStyles() {
        if (document.getElementById('t18-styles')) return;
        const s = document.createElement('style');
        s.id = 't18-styles';
        s.textContent = `
            .t18-layout { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 85vh; position: relative; color: #e8e8e8; font-family: var(--font-body, monospace); background: #080808; overflow: hidden; }
            .t18-night .t18-layout { background: #020202; }
            
            .t18-back { position: absolute; top: 20px; left: 20px; z-index: 10; cursor: pointer; border: none; background: transparent; color: #444; font-size: 16px; transition: color 0.3s; }
            .t18-back:hover { color: #fff; }

            .t18-quote-container { text-align: center; max-width: 900px; padding: 40px; cursor: default; }
            .t18-quote-text { font-family: var(--font-heading, sans-serif); font-size: 42px; font-weight: 700; line-height: 1.3; color: #fff; margin-bottom: 30px; opacity: 0; transition: opacity ${this.FADE_MS}ms ease-in-out; }
            .t18-quote-text.visible { opacity: 1; }
            .t18-night .t18-quote-text { color: #aaa; font-weight: 500; }

            .t18-author-line { font-size: 14px; color: #888; letter-spacing: 2px; text-transform: uppercase; opacity: 0; transition: opacity ${this.FADE_MS}ms ease-in-out; }
            .t18-author-line.visible { opacity: 1; }
            .t18-night .t18-author-line { color: #555; }

            .t18-source { display: inline-block; font-size: 11px; color: #444; margin-top: 15px; opacity: 0; transition: opacity 0.5s; pointer-events: none; }
            .t18-quote-container:hover .t18-source { opacity: 1; }
            
            .t18-tagline { position: absolute; top: 20px; left: 60px; font-size: 10px; color: #333; letter-spacing: 2px; text-transform: uppercase; }

            /* Hidden Menus & Overlays */
            .t18-hidden-menu-trigger { position: absolute; bottom: 15px; right: 15px; width: 10px; height: 10px; border-radius: 50%; border: 1px solid #222; cursor: pointer; opacity: 0.1; transition: opacity 0.3s; }
            .t18-hidden-menu-trigger:hover { opacity: 1; }

            .t18-hidden-menu { position: absolute; bottom: 40px; right: 15px; background: rgba(0,0,0,0.9); border: 1px solid #222; padding: 20px; display: none; flex-direction: column; gap: 15px; width: 250px; z-index: 100; box-shadow: 0 0 20px rgba(0,0,0,0.5); }
            .t18-hidden-menu.active { display: flex; }
            
            .t18-menu-title { font-size: 10px; color: #8b0000; letter-spacing: 2px; margin-bottom: 5px; }
            .t18-select { background: #000; color: #aaa; border: 1px solid #333; padding: 5px; font-size: 12px; font-family: monospace; outline: none; }
            
            .t18-menu-link { background: transparent; border: none; color: #777; font-size: 12px; text-align: left; cursor: pointer; padding: 0; text-decoration: underline; font-family: monospace; }
            .t18-menu-link:hover { color: #fff; }

            /* Modals for Search/Submit */
            .t18-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.95); z-index: 200; display: none; align-items: center; justify-content: center; flex-direction: column; opacity: 0; transition: opacity 0.3s; }
            .t18-modal-overlay.active { display: flex; opacity: 1; }

            .t18-search-input { width: 600px; padding: 20px; font-size: 32px; background: transparent; border: none; border-bottom: 2px solid #333; color: #fff; font-family: var(--font-heading, sans-serif); outline: none; text-align: center; }
            .t18-search-results { margin-top: 40px; max-width: 800px; width: 100%; max-height: 50vh; overflow-y: auto; color: #aaa; }
            .t18-search-hit { padding: 20px; border-bottom: 1px solid #1a1a1a; cursor: default; }
            .t18-search-hit-text { font-size: 24px; color: #fff; margin-bottom: 10px; font-style: italic; }
            .t18-search-hit-author { font-size: 12px; color: #8b0000; text-transform: uppercase; letter-spacing: 1px; }

            /* Forms */
            .t18-form { display: flex; flex-direction: column; gap: 15px; width: 400px; }
            .t18-form input, .t18-form textarea { background: #050505; border: 1px solid #222; color: #ccc; padding: 12px; font-family: monospace; outline: none; }
            .t18-form textarea { resize: none; height: 100px; }
            .t18-form button { background: #111; border: 1px solid #444; color: #fff; padding: 12px; cursor: pointer; font-family: monospace; transition: all 0.2s; }
            .t18-form button:hover { background: #8b0000; border-color: #8b0000; }
            .t18-modal-close { position: absolute; top: 40px; right: 40px; color: #666; font-size: 24px; cursor: pointer; background: transparent; border: none; }
            .t18-modal-close:hover { color: #fff; }
        `;
        document.head.appendChild(s);
    }

    renderUI() {
        this.container.innerHTML = `
            <div class="t18-layout ${this.isNight ? 't18-night' : ''}" id="t18-layout">
                <button class="t18-back interactive" id="t18-back">←</button>
                <div class="t18-tagline">EVERY 10 SECONDS, SOMEONE's FINAL SENTENCE.</div>
                
                <div id="t18-loading" style="display:none; color:#555; letter-spacing:2px; font-size:12px;">RETRIEVING ARCHIVE...</div>
                
                <div class="t18-quote-container" id="t18-container">
                    <div class="t18-quote-text" id="t18-text"></div>
                    <div class="t18-author-line" id="t18-author"></div>
                    <div class="t18-source" id="t18-source"></div>
                </div>

                <div class="t18-hidden-menu-trigger interactive" id="t18-menu-trigger"></div>
                <div class="t18-hidden-menu" id="t18-menu">
                    <div>
                        <div class="t18-menu-title">CATEGORY FILTER</div>
                        <select class="t18-select interactive" id="t18-filter">
                            <option value="all">Unfiltered (All)</option>
                            <option value="artist">Artists & Creators</option>
                            <option value="political">Political Figures</option>
                            <option value="military">Military</option>
                            <option value="scientist">Scientists</option>
                            <option value="criminal">Criminals</option>
                            <option value="writer">Writers</option>
                            <option value="entertainer">Entertainers</option>
                            <option value="ordinary">Ordinary People</option>
                        </select>
                    </div>
                    <div>
                        <div class="t18-menu-title">CONTRIBUTE</div>
                        <button class="t18-menu-link interactive" id="t18-btn-submit">Submit Documented Quote</button>
                    </div>
                    <div>
                        <div class="t18-menu-title">DIGEST</div>
                        <button class="t18-menu-link interactive" id="t18-btn-digest">Subscribe to Daily Email</button>
                    </div>
                </div>
            </div>

            <!-- Modals -->
            <div class="t18-modal-overlay" id="t18-modal-search">
                <button class="t18-modal-close" id="t18-close-search">✕</button>
                <input type="text" class="t18-search-input interactive" id="t18-search-input" placeholder="SEARCH BY NAME...">
                <div class="t18-search-results" id="t18-search-results"></div>
            </div>

            <div class="t18-modal-overlay" id="t18-modal-submit">
                <button class="t18-modal-close" onclick="document.getElementById('t18-modal-submit').classList.remove('active')">✕</button>
                <div style="font-family:var(--font-heading,sans-serif);font-size:24px;color:#fff;margin-bottom:20px;">SUBMIT LAST WORDS</div>
                <div class="t18-form">
                    <input type="text" placeholder="Name of Person" required class="interactive">
                    <input type="number" placeholder="Year of Death" required class="interactive">
                    <textarea placeholder="Exact Quote" required class="interactive"></textarea>
                    <input type="text" placeholder="Documented Source (Required)" required class="interactive">
                    <button class="interactive" onclick="this.textContent='SUBMITTED FOR VERIFICATION';this.disabled=true;">SUBMIT TO ARCHIVE</button>
                </div>
            </div>

            <div class="t18-modal-overlay" id="t18-modal-digest">
                <button class="t18-modal-close" onclick="document.getElementById('t18-modal-digest').classList.remove('active')">✕</button>
                <div style="font-family:var(--font-heading,sans-serif);font-size:24px;color:#fff;margin-bottom:20px;">DAILY DIGEST</div>
                <div style="color:#888;font-size:12px;max-width:400px;text-align:center;margin-bottom:20px;line-height:1.5;">Receive 5 documented last words every day. A daily confrontation with mortality that arrives whether you seek it out or not.</div>
                <div class="t18-form">
                    <input type="email" placeholder="Email Address" required class="interactive">
                    <input type="time" value="09:00" class="interactive">
                    <button class="interactive" onclick="this.textContent='SUBSCRIBED';this.disabled=true;">ACTIVATE</button>
                </div>
            </div>
        `;
    }

    async loadData() {
        const loadEl = document.getElementById('t18-loading');
        if (loadEl) loadEl.style.display = 'block';

        const fallback = [
            { text: "I am about to -- or I am going to -- die: either expression is used.", name: "Dominique Bouhours", year: "1702", category: "writer", source: "Grammarian's final words" },
            { text: "More light!", name: "Johann Wolfgang von Goethe", year: "1832", category: "writer", source: "Asking for window blind to be opened" }
        ];

        let res = null;
        try {
            res = await window.RedactedUtils.fetchWithFallback('data/lastwords/quotes-database.json', fallback, 'quotes');
        } catch(e) {
            res = fallback;
        }
        
        const pool = Array.isArray(res) ? res : (res.quotes || fallback);
        this.data = window.RedactedUtils.ArrayUtils.shuffle(pool);
        this.filteredData = [...this.data];

        if (loadEl) loadEl.style.display = 'none';
    }

    attachGlobalListeners() {
        // Hidden Search Shortcut (/) or Ctrl+F hack
        document.addEventListener('keydown', (e) => {
            if (this.container.style.display === 'none') return;
            if (e.key === '/' || (e.ctrlKey && e.key === 'f') || (e.metaKey && e.key === 'f')) {
                if (!document.getElementById('t18-modal-search').classList.contains('active')) {
                    e.preventDefault();
                    document.getElementById('t18-modal-search').classList.add('active');
                    document.getElementById('t18-search-input').focus();
                }
            }
        });
    }

    attachEventListeners() {
        document.getElementById('t18-back')?.addEventListener('click', () => {
            this.stopCycle();
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });

        // Hover Pausing
        const container = document.getElementById('t18-container');
        if (container) {
            container.addEventListener('mouseenter', () => { this.isPausedByHover = true; });
            container.addEventListener('mouseleave', () => { this.isPausedByHover = false; });
        }

        // Hidden Menu Toggles
        const menuTrigger = document.getElementById('t18-menu-trigger');
        const menu = document.getElementById('t18-menu');
        menuTrigger?.addEventListener('click', () => {
            menu.classList.toggle('active');
        });

        document.getElementById('t18-filter')?.addEventListener('change', (e) => {
            this.categoryFilter = e.target.value;
            this.filteredData = this.categoryFilter === 'all' 
                ? [...this.data] 
                : this.data.filter(q => q.category === this.categoryFilter);
            
            if (this.filteredData.length === 0) this.filteredData = [...this.data];
            this.currentIndex = 0;
            this.showNextQuote();
        });

        document.getElementById('t18-btn-submit')?.addEventListener('click', () => {
            menu.classList.remove('active');
            document.getElementById('t18-modal-submit').classList.add('active');
        });

        document.getElementById('t18-btn-digest')?.addEventListener('click', () => {
            menu.classList.remove('active');
            document.getElementById('t18-modal-digest').classList.add('active');
        });

        // Search Logic
        document.getElementById('t18-close-search')?.addEventListener('click', () => {
            document.getElementById('t18-modal-search').classList.remove('active');
        });
        
        const searchInput = document.getElementById('t18-search-input');
        const searchResults = document.getElementById('t18-search-results');
        searchInput?.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            if (term.length < 2) {
                searchResults.innerHTML = '';
                return;
            }
            const hits = this.data.filter(q => q.name.toLowerCase().includes(term));
            searchResults.innerHTML = hits.map(h => `
                <div class="t18-search-hit">
                    <div class="t18-search-hit-text">"${h.text}"</div>
                    <div class="t18-search-hit-author">${h.name}, ${h.year}</div>
                </div>
            `).join('');
        });
    }

    startCycle() {
        this.showNextQuote();
    }

    stopCycle() {
        clearTimeout(this.timerId);
    }

    showNextQuote() {
        if (this.isPausedByHover || document.getElementById('t18-modal-search').classList.contains('active')) {
            // Check again in 1s if paused
            this.timerId = setTimeout(() => this.showNextQuote(), 1000);
            return;
        }

        if (this.currentIndex >= this.filteredData.length) {
            this.filteredData = window.RedactedUtils.ArrayUtils.shuffle(this.filteredData);
            this.currentIndex = 0;
        }

        const quote = this.filteredData[this.currentIndex];
        this.currentIndex++;

        const tEl = document.getElementById('t18-text');
        const aEl = document.getElementById('t18-author');
        const sEl = document.getElementById('t18-source');

        // Fade Out Old
        tEl.classList.remove('visible');
        aEl.classList.remove('visible');

        setTimeout(() => {
            // Apply New Values
            tEl.textContent = `"${quote.text}"`;
            aEl.textContent = `${quote.name}, ${quote.year}`;
            sEl.textContent = `Source: ${quote.source}`;
            
            // Fade In New
            tEl.classList.add('visible');
            aEl.classList.add('visible');

            // Wait 8s before fading out (which takes 2s for a 10s cycle)
            this.timerId = setTimeout(() => this.showNextQuote(), this.QUOTE_DURATION - this.FADE_MS);
            
        }, this.FADE_MS); // Wait for fade out to complete before swapping
    }
}
