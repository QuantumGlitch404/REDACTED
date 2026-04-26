class AmbientCrimeScanner {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.intervalId = null;
        this.soundEnabled = false;
        this.selectedCity = 'generic';
        this.incidents = [];
        this.audioCtx = null;
        this.init();
    }

    init() {
        this.addStyles();
        this.renderUI();
        this.attachEventListeners();
        this.startFeed();
    }

    addStyles() {
        if (document.getElementById('tool-21-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-21-styles';
        s.textContent = `
            .t21-layout{max-width:900px;margin:0 auto;padding:40px 20px;color:#e8e8e8;font-family:var(--font-body,monospace);min-height:80vh;position:relative}
            .t21-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:30px;flex-wrap:wrap;gap:10px}
            .t21-title{font-family:var(--font-heading,sans-serif);font-size:24px;font-weight:700;letter-spacing:1px}
            .t21-title-sub{font-size:11px;color:#555;letter-spacing:2px;margin-top:3px}
            .t21-controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
            .t21-select{background:#000;border:1px solid #333;color:#aaa;padding:6px 12px;font-size:11px;font-family:var(--font-body);outline:none;cursor:pointer}
            .t21-select:focus{border-color:#8b0000}
            .t21-toggle{padding:5px 12px;border:1px solid #222;background:transparent;color:#555;font-size:9px;letter-spacing:1px;cursor:pointer;font-family:var(--font-body);transition:all 0.3s}
            .t21-toggle:hover{border-color:#555}
            .t21-toggle.active{border-color:#8b0000;color:#8b0000}
            .t21-live-dot{width:6px;height:6px;background:#8b0000;border-radius:50%;display:inline-block;animation:t21-pulse 2s infinite}
            @keyframes t21-pulse{0%,100%{opacity:0.3}50%{opacity:1}}
            .t21-feed{background:#020202;border:1px solid #1a1a1a;min-height:400px;max-height:65vh;overflow-y:auto;position:relative}
            .t21-feed::-webkit-scrollbar{width:3px}
            .t21-feed::-webkit-scrollbar-track{background:#000}
            .t21-feed::-webkit-scrollbar-thumb{background:#333}
            .t21-incident{padding:12px 20px;border-bottom:1px solid #0a0a0a;opacity:0;animation:t21-fadeIn 0.5s forwards;display:flex;gap:15px;align-items:flex-start;font-size:13px}
            @keyframes t21-fadeIn{to{opacity:1}}
            .t21-incident-time{color:#555;font-size:11px;white-space:nowrap;min-width:60px;font-variant-numeric:tabular-nums}
            .t21-incident-type{color:#ccc;flex:1}
            .t21-incident-type.severe{color:#8b0000}
            .t21-incident-type.medical{color:#4a8b6b}
            .t21-incident-type.traffic{color:#8b7000}
            .t21-incident-location{color:#444;font-size:11px;min-width:150px;text-align:right}
            .t21-stats-bar{display:flex;justify-content:space-between;padding:12px 20px;border-top:1px solid #111;font-size:10px;color:#333;letter-spacing:1px}
            .t21-filter-row{display:flex;gap:8px;margin-bottom:15px;flex-wrap:wrap}
            @media(max-width:768px){.t21-incident{flex-wrap:wrap;gap:5px}.t21-incident-location{text-align:left;min-width:auto}}
        `;
        document.head.appendChild(s);
    }

    renderUI() {
        this.container.innerHTML = `
            <div class="t21-layout">
                <button class="back-button interactive" id="t21-back-btn" aria-label="Return" style="position:absolute;top:20px;right:20px">←</button>
                <div class="t21-header">
                    <div>
                        <div class="t21-title"><span class="t21-live-dot"></span> AMBIENT CRIME SCANNER</div>
                        <div class="t21-title-sub">REAL-TIME EMERGENCY INFRASTRUCTURE FEED</div>
                    </div>
                    <div class="t21-controls">
                        <select class="t21-select" id="t21-city">
                            <option value="generic">ANY CITY</option>
                            <option value="chicago">CHICAGO</option>
                            <option value="la">LOS ANGELES</option>
                            <option value="nyc">NEW YORK</option>
                            <option value="sf">SAN FRANCISCO</option>
                            <option value="houston">HOUSTON</option>
                        </select>
                        <button class="t21-toggle" id="t21-sound-btn">🔇 SOUND</button>
                        <select class="t21-select" id="t21-filter">
                            <option value="all">ALL INCIDENTS</option>
                            <option value="domestic">DOMESTIC</option>
                            <option value="medical">MEDICAL</option>
                            <option value="traffic">TRAFFIC</option>
                            <option value="welfare">WELFARE CHECK</option>
                            <option value="shots">SHOTS FIRED</option>
                            <option value="suspicious">SUSPICIOUS</option>
                        </select>
                    </div>
                </div>
                <div class="t21-feed" id="t21-feed" aria-live="polite"></div>
                <div class="t21-stats-bar">
                    <span id="t21-stat-total">INCIDENTS: 0</span>
                    <span id="t21-stat-time">${new Date().toLocaleTimeString()}</span>
                    <span>FEED ACTIVE</span>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('t21-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });

        document.getElementById('t21-sound-btn')?.addEventListener('click', () => {
            this.soundEnabled = !this.soundEnabled;
            const btn = document.getElementById('t21-sound-btn');
            if (btn) {
                btn.textContent = this.soundEnabled ? '🔊 SOUND' : '🔇 SOUND';
                btn.classList.toggle('active', this.soundEnabled);
            }
        });

        document.getElementById('t21-city')?.addEventListener('change', (e) => {
            this.selectedCity = e.target.value;
        });
    }

    startFeed() {
        // Generate initial batch
        for (let i = 0; i < 5; i++) {
            this.addIncident(true);
        }

        // Continue generating
        this.intervalId = setInterval(() => {
            this.addIncident(false);
            // Update time
            const timeEl = document.getElementById('t21-stat-time');
            if (timeEl) timeEl.textContent = new Date().toLocaleTimeString();
        }, 4000 + Math.random() * 6000);
    }

    addIncident(silent) {
        const filter = document.getElementById('t21-filter')?.value || 'all';
        const incident = this.generateIncident(filter);
        if (!incident) return;

        this.incidents.push(incident);
        const totalEl = document.getElementById('t21-stat-total');
        if (totalEl) totalEl.textContent = `INCIDENTS: ${this.incidents.length}`;

        const feed = document.getElementById('t21-feed');
        if (!feed) return;

        const row = document.createElement('div');
        row.className = 't21-incident';

        let typeClass = '';
        if (['Shots Fired','Assault','Robbery','Homicide'].includes(incident.type)) typeClass = 'severe';
        else if (['Medical Emergency','Overdose','Cardiac Event'].includes(incident.type)) typeClass = 'medical';
        else if (['Traffic Collision','Hit and Run','DUI Stop'].includes(incident.type)) typeClass = 'traffic';

        row.innerHTML = `
            <span class="t21-incident-time">[${incident.time}]</span>
            <span class="t21-incident-type ${typeClass}">${incident.type}</span>
            <span class="t21-incident-location">${incident.location}</span>
        `;

        feed.insertBefore(row, feed.firstChild);

        // Trim old entries
        while (feed.children.length > 100) feed.removeChild(feed.lastChild);

        if (!silent && this.soundEnabled) this.playTone(typeClass === 'severe');
        if (!silent && window.AppState) window.AppState.updateStat('processed');
    }

    generateIncident(filter) {
        const now = new Date();
        const hour = now.getHours();
        const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

        const types = {
            all: this.getIncidentTypes(hour),
            domestic: ['Domestic Disturbance', 'Domestic Dispute', 'Family Dispute', 'Verbal Altercation (Domestic)'],
            medical: ['Medical Emergency', 'Cardiac Event', 'Overdose', 'Unresponsive Person', 'Difficulty Breathing'],
            traffic: ['Traffic Collision', 'Hit and Run', 'DUI Stop', 'Vehicle vs. Pedestrian', 'Disabled Vehicle'],
            welfare: ['Welfare Check', 'Well-Being Check', 'Missing Person Report', 'Elderly Welfare Check'],
            shots: ['Shots Fired', 'Gunshot Detection (ShotSpotter)', 'Armed Person Reported'],
            suspicious: ['Suspicious Person', 'Suspicious Vehicle', 'Suspicious Activity', 'Unknown Situation', 'Prowler Report']
        };

        const pool = types[filter] || types.all;
        const type = pool[Math.floor(Math.random() * pool.length)];

        const streets = ['Main St','Oak Ave','Elm St','Park Blvd','Washington Ave','Lincoln Rd','Broadway','Market St','Highland Ave','Mason St','Division St','Lake Shore Dr','Maple Dr','Cedar Ln','Pine St','Sunset Blvd','Victory Blvd','Vermont Ave','Western Ave','Central Ave'];
        const block = (Math.floor(Math.random() * 98) + 1) * 100;
        const street = streets[Math.floor(Math.random() * streets.length)];

        return { time, type, location: `${block} block of ${street}` };
    }

    getIncidentTypes(hour) {
        const dayTypes = ['Traffic Collision','Medical Emergency','Noise Complaint','Shoplifting','Suspicious Vehicle','Parking Violation','Welfare Check','Domestic Disturbance','Trespassing','Vandalism','Public Intoxication','Hit and Run'];
        const nightTypes = ['Domestic Disturbance','Welfare Check','Unknown Situation','Suspicious Person','Shots Fired','Prowler Report','Noise Complaint','DUI Stop','Overdose','Unresponsive Person','Armed Person Reported','Burglary in Progress','Assault','Screaming Heard'];

        if (hour >= 23 || hour < 5) return nightTypes;
        if (hour >= 5 && hour < 8) return [...dayTypes.slice(0,6), 'Welfare Check', 'Cardiac Event'];
        return dayTypes;
    }

    playTone(severe) {
        try {
            if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.type = 'sine';
            osc.frequency.value = severe ? 220 : 440;
            gain.gain.value = 0.05;
            gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.3);
            osc.start();
            osc.stop(this.audioCtx.currentTime + 0.3);
        } catch(e) {}
    }

    stop() {
        if (this.intervalId) { clearInterval(this.intervalId); this.intervalId = null; }
    }

    destroy() {
        this.stop();
        if (this.audioCtx) { try { this.audioCtx.close(); } catch(e){} }
        this.container.innerHTML = '';
        console.log("Tool 21: AmbientCrimeScanner destroyed");
    }
}
