class YouAreOlderThan {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.data = [];
        this.filteredData = [];
        this.currentIndex = 0;
        this.intervalId = null;
        this.dob = null;
        this.FLASH_INTERVAL = 2500;
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderInputUI();
        this.attachEventListeners();
    }

    addStyles() {
        if (document.getElementById('tool-19-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-19-styles';
        s.textContent = `
            .t19-layout{max-width:900px;margin:0 auto;padding:40px 20px;color:#e8e8e8;font-family:var(--font-body,monospace)}
            .t19-title{font-family:var(--font-heading,sans-serif);font-size:28px;font-weight:700;margin-bottom:5px}
            .t19-tagline{color:#888;font-style:italic;font-size:13px;margin-bottom:40px}
            .t19-input-section{background:rgba(255,255,255,0.03);border:1px dashed #333;padding:35px;text-align:center;margin-bottom:30px}
            .t19-input{background:#000;border:1px solid #444;color:#fff;padding:14px 22px;font-size:16px;font-family:var(--font-body,monospace);outline:none;margin-right:15px}
            .t19-input:focus{border-color:#8b0000}
            .t19-display{min-height:70vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
            .t19-item-container{text-align:center;opacity:0;transform:scale(0.95);transition:all 0.4s ease}
            .t19-item-container.visible{opacity:1;transform:scale(1)}
            .t19-you-label{font-size:12px;color:#555;letter-spacing:3px;margin-bottom:15px}
            .t19-item-name{font-family:var(--font-heading,sans-serif);font-size:52px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:12px;text-transform:uppercase;letter-spacing:-2px}
            .t19-item-date{font-size:16px;color:#8b0000;letter-spacing:3px;margin-bottom:6px}
            .t19-item-age{font-size:13px;color:#666}
            .t19-item-category{display:inline-block;font-size:9px;color:#444;letter-spacing:2px;border:1px solid #222;padding:3px 10px;margin-top:15px}
            .t19-counter{position:absolute;bottom:20px;right:20px;font-size:10px;color:#333;letter-spacing:2px}
            .t19-header-bar{position:absolute;top:20px;left:20px;z-index:10}
            .t19-header-label{font-size:10px;color:#555;letter-spacing:3px}
            .t19-total{font-size:10px;color:#333;letter-spacing:1px;margin-top:3px}
            .t19-controls{position:absolute;bottom:20px;left:20px;display:flex;gap:15px}
            .t19-filter-btn{padding:4px 10px;border:1px solid #222;background:transparent;color:#555;font-size:9px;letter-spacing:1px;cursor:pointer;font-family:var(--font-body,monospace);transition:all 0.3s}
            .t19-filter-btn:hover,.t19-filter-btn.active{border-color:#8b0000;color:#fff}
            @media(max-width:768px){.t19-item-name{font-size:32px}.t19-input{margin-bottom:15px;margin-right:0;width:100%}}
        `;
        document.head.appendChild(s);
    }

    renderInputUI() {
        this.container.innerHTML = `
            <div class="t19-layout">
                <button class="back-button interactive" id="t19-back-btn" aria-label="Return" style="position:absolute;top:20px;right:20px">←</button>
                <div class="t19-title">YouAreOlderThan</div>
                <div class="t19-tagline">Google Maps. YouTube. The iPhone. The Mars rovers. You are older than all of them.</div>
                <div class="t19-input-section">
                    <label for="t19-dob" style="display:block;margin-bottom:15px;color:#666;font-size:12px;letter-spacing:2px">ENTER YOUR DATE OF BIRTH</label>
                    <input type="date" id="t19-dob" class="t19-input" min="1940-01-01" max="2024-01-01" aria-label="Date of birth">
                    <button class="btn-primary interactive" id="t19-start-btn">ANALYZE TIMELINE</button>
                </div>
            </div>
        `;
    }

    renderDisplayUI() {
        this.container.innerHTML = `
            <div class="t19-layout" style="margin-top:0;padding:0">
                <button class="back-button interactive" id="t19-back-btn" aria-label="Return" style="position:absolute;top:20px;right:20px;z-index:10">←</button>
                <div class="t19-display">
                    <div class="t19-header-bar">
                        <div class="t19-header-label">YOU ARE OLDER THAN</div>
                        <div class="t19-total" id="t19-total"></div>
                    </div>
                    <div class="t19-item-container" id="t19-item" aria-live="polite">
                        <div class="t19-you-label">YOU ARE OLDER THAN</div>
                        <div class="t19-item-name" id="t19-name"></div>
                        <div class="t19-item-date" id="t19-date"></div>
                        <div class="t19-item-age" id="t19-age"></div>
                        <div class="t19-item-category" id="t19-cat"></div>
                    </div>
                    <div class="t19-counter" id="t19-counter"></div>
                </div>
            </div>
        `;
    }

    async loadData() {
        const fallbackItems = [
            {name:"Google",date:"1998-09-04",category:"Technology"},
            {name:"Wikipedia",date:"2001-01-15",category:"Technology"},
            {name:"YouTube",date:"2005-02-14",category:"Technology"},
            {name:"Twitter/X",date:"2006-03-21",category:"Technology"},
            {name:"The iPhone",date:"2007-06-29",category:"Technology"},
            {name:"Instagram",date:"2010-10-06",category:"Technology"},
            {name:"TikTok",date:"2016-09-01",category:"Technology"},
            {name:"ChatGPT",date:"2022-11-30",category:"Technology"},
            {name:"The Euro Currency",date:"1999-01-01",category:"Event"},
            {name:"The International Space Station",date:"1998-11-20",category:"Event"},
            {name:"WiFi (802.11)",date:"1997-06-01",category:"Technology"},
            {name:"Bluetooth",date:"1998-05-07",category:"Technology"},
            {name:"Google Maps",date:"2005-02-08",category:"Technology"},
            {name:"Spotify",date:"2008-10-07",category:"Technology"},
            {name:"Netflix Streaming",date:"2007-01-15",category:"Technology"},
            {name:"The Mars Rover Curiosity",date:"2012-08-06",category:"Discovery"},
            {name:"CRISPR Gene Editing",date:"2012-06-28",category:"Discovery"},
            {name:"The Hubble Deep Field Image",date:"1995-12-18",category:"Discovery"},
            {name:"The Human Genome Project (complete)",date:"2003-04-14",category:"Discovery"},
            {name:"Dolly the Sheep (first clone)",date:"1996-07-05",category:"Discovery"},
            {name:"The Good Friday Agreement",date:"1998-04-10",category:"Event"},
            {name:"The Kyoto Protocol",date:"1997-12-11",category:"Event"},
            {name:"The Large Hadron Collider",date:"2008-09-10",category:"Building"},
            {name:"Burj Khalifa",date:"2010-01-04",category:"Building"},
            {name:"Tesla Motors",date:"2003-07-01",category:"Product"},
            {name:"Amazon Prime",date:"2005-02-02",category:"Product"},
            {name:"Uber",date:"2009-03-01",category:"Product"},
            {name:"Airbnb",date:"2008-08-11",category:"Product"},
            {name:"The Emoji Standard",date:"2010-10-01",category:"Cultural"},
            {name:"Snapchat",date:"2011-09-16",category:"Technology"},
            {name:"WhatsApp",date:"2009-01-01",category:"Technology"},
            {name:"Minecraft",date:"2011-11-18",category:"Cultural"},
            {name:"Fortnite",date:"2017-07-25",category:"Cultural"},
            {name:"Bitcoin",date:"2009-01-03",category:"Technology"},
            {name:"USB-C",date:"2014-08-11",category:"Technology"},
            {name:"4G LTE",date:"2009-12-14",category:"Technology"},
            {name:"5G Networks",date:"2019-04-03",category:"Technology"}
        ];

        const fb = { items: fallbackItems };
        const res = await window.RedactedUtils.fetchWithFallback('data/olderthan/items-database.json', fb, 'items');
        this.data = Array.isArray(res) ? res : (res.items || fallbackItems);
    }

    attachEventListeners() {
        document.getElementById('t19-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });

        const startBtn = document.getElementById('t19-start-btn');
        const dobInput = document.getElementById('t19-dob');
        if (startBtn && dobInput) {
            startBtn.addEventListener('click', async () => {
                if (dobInput.value) {
                    this.dob = new Date(dobInput.value + 'T00:00:00');
                    if (!isNaN(this.dob.getTime())) {
                        await this.loadData();
                        this.renderDisplayUI();
                        this.attachEventListeners();
                        this.startSlideshow();
                    }
                }
            });
        }
    }

    startSlideshow() {
        if (!this.data || !this.dob) return;
        const dobTime = this.dob.getTime();

        this.filteredData = this.data
            .filter(item => new Date(item.date).getTime() > dobTime)
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        const totalEl = document.getElementById('t19-total');
        if (totalEl) totalEl.textContent = `${this.filteredData.length} THINGS YOUNGER THAN YOU`;

        if (this.filteredData.length === 0) {
            document.getElementById('t19-name').textContent = "NO ITEMS FOUND";
            document.getElementById('t19-date').textContent = "Try an earlier birth date";
            document.getElementById('t19-item').classList.add('visible');
            return;
        }

        this.currentIndex = 0;
        this.showNextItem();
        if (window.AppState) window.AppState.updateStat('processed');
    }

    showNextItem() {
        if (this.filteredData.length === 0) return;
        const item = this.filteredData[this.currentIndex];
        const itemDate = new Date(item.date);
        const ageDiff = (itemDate.getTime() - this.dob.getTime()) / (365.25 * 86400000);

        const container = document.getElementById('t19-item');
        const nameEl = document.getElementById('t19-name');
        const dateEl = document.getElementById('t19-date');
        const ageEl = document.getElementById('t19-age');
        const catEl = document.getElementById('t19-cat');
        const counterEl = document.getElementById('t19-counter');

        if (!nameEl) return;

        // Fade out
        container.classList.remove('visible');

        setTimeout(() => {
            nameEl.textContent = item.name;
            dateEl.textContent = itemDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            ageEl.textContent = `You were ${ageDiff.toFixed(1)} years old when this came into existence`;
            catEl.textContent = item.category || 'UNKNOWN';
            if (counterEl) counterEl.textContent = `${this.currentIndex + 1} / ${this.filteredData.length}`;

            // Fade in
            container.classList.add('visible');
        }, 400);

        // Schedule next
        this.intervalId = setTimeout(() => {
            this.currentIndex = (this.currentIndex + 1) % this.filteredData.length;
            this.showNextItem();
        }, this.FLASH_INTERVAL);
    }

    stop() {
        if (this.intervalId) { clearTimeout(this.intervalId); this.intervalId = null; }
    }

    destroy() {
        this.stop();
        this.container.innerHTML = '';
        console.log("Tool 19: YouAreOlderThan destroyed");
    }
}
