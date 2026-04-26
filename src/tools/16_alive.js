class AliveCounter {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.intervalId = null;
        this.dob = null;
        this.LIFE_EXPECTANCY_YEARS = 78.5;
        this.init();
    }

    init() {
        this.addStyles();
        this.renderInputUI();
        this.attachEventListeners();
    }

    addStyles() {
        if (document.getElementById('tool-16-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-16-styles';
        s.textContent = `
            .t16-layout{max-width:950px;margin:0 auto;padding:40px 20px;color:#e8e8e8;font-family:var(--font-body,monospace)}
            .t16-title{font-family:var(--font-heading,sans-serif);font-size:28px;font-weight:700;margin-bottom:5px}
            .t16-tagline{color:#888;font-style:italic;font-size:13px;margin-bottom:40px}
            .t16-input-section{background:rgba(255,255,255,0.03);border:1px dashed #333;padding:40px;text-align:center;margin-bottom:30px}
            .t16-input{background:#000;border:1px solid #444;color:#fff;padding:14px 22px;font-size:16px;font-family:var(--font-body,monospace);outline:none;margin-right:15px}
            .t16-input:focus{border-color:#8b0000}
            .t16-counter-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;background:#222;border:1px solid #222}
            .t16-cell{background:#050505;padding:28px 15px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}
            .t16-cell-label{font-size:10px;color:#666;letter-spacing:2px;text-transform:uppercase;margin-bottom:12px}
            .t16-cell-value{font-family:var(--font-heading,sans-serif);font-size:32px;font-weight:700;color:#e8e8e8;font-variant-numeric:tabular-nums;line-height:1}
            .t16-cell-value.pulse{color:#8b0000}
            .t16-cell-unit{font-size:10px;color:#555;margin-top:6px;letter-spacing:1px}
            .t16-remaining-section{margin-top:30px;border:1px solid #1a1a1a;background:#030303}
            .t16-remaining-header{padding:15px 25px;border-bottom:1px solid #111;font-size:10px;color:#8b0000;letter-spacing:3px}
            .t16-remaining-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#111}
            .t16-rem-cell{background:#050505;padding:20px 10px;text-align:center}
            .t16-rem-value{font-family:var(--font-heading);font-size:22px;font-weight:700;color:#555;font-variant-numeric:tabular-nums}
            .t16-rem-label{font-size:9px;color:#444;letter-spacing:1px;margin-top:6px}
            .t16-progress-section{margin-top:30px}
            .t16-progress-bar-bg{background:#111;height:24px;border:1px solid #222;position:relative;overflow:hidden}
            .t16-progress-bar-fill{background:linear-gradient(90deg,#8b0000,#660000);height:100%;transition:width 0.1s linear}
            .t16-progress-labels{display:flex;justify-content:space-between;font-size:10px;color:#555;margin-top:8px;letter-spacing:1px}
            .t16-milestone{margin-top:25px;background:#080808;border:1px solid #1a1a1a;padding:20px 25px;font-size:13px;color:#888;line-height:1.6}
            .t16-milestone em{color:#8b0000;font-style:normal;font-weight:600}
            .t16-no-pause{text-align:center;margin-top:30px;font-size:11px;color:#333;letter-spacing:2px}
            @media(max-width:900px){.t16-counter-grid,.t16-remaining-grid{grid-template-columns:repeat(2,1fr)}}
            @media(max-width:500px){.t16-counter-grid,.t16-remaining-grid{grid-template-columns:1fr}.t16-input{margin-bottom:15px;margin-right:0;width:100%}}
        `;
        document.head.appendChild(s);
    }

    renderInputUI() {
        this.container.innerHTML = `
            <div class="t16-layout">
                <button class="back-button interactive" id="t16-back-btn" aria-label="Return">←</button>
                <div class="t16-title">AliveCounter</div>
                <div class="t16-tagline">Your heart has beaten billions of times. Watch it continue. You cannot pause this.</div>
                <div class="t16-input-section">
                    <label for="t16-dob" style="display:block;margin-bottom:15px;color:#666;font-size:12px;letter-spacing:2px">ENTER YOUR DATE OF BIRTH</label>
                    <input type="date" id="t16-dob" class="t16-input" min="1920-01-01" max="2025-01-01" aria-label="Date of birth">
                    <button class="btn-primary interactive" id="t16-start-btn">BEGIN MEASUREMENT</button>
                </div>
            </div>
        `;
    }

    renderCounterUI() {
        const ageYears = (Date.now() - this.dob.getTime()) / (365.25 * 24 * 3600000);
        this.container.innerHTML = `
            <div class="t16-layout">
                <button class="back-button interactive" id="t16-back-btn" aria-label="Return">←</button>
                <div class="t16-title">AliveCounter</div>
                <div class="t16-tagline">The machinery runs without your permission. Age: ${ageYears.toFixed(1)} years.</div>

                <div class="t16-counter-grid">
                    <div class="t16-cell"><div class="t16-cell-label">HEARTBEATS</div><div class="t16-cell-value pulse" id="t16-hearts">0</div><div class="t16-cell-unit">~70 BPM AVG</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">BREATHS TAKEN</div><div class="t16-cell-value" id="t16-breaths">0</div><div class="t16-cell-unit">~16 PER MIN</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">HOURS SLEPT</div><div class="t16-cell-value" id="t16-sleep">0</div><div class="t16-cell-unit">~7.5 HRS/DAY</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">MEALS EATEN</div><div class="t16-cell-value" id="t16-meals">0</div><div class="t16-cell-unit">~3 PER DAY</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">TIMES BLINKED</div><div class="t16-cell-value" id="t16-blinks">0</div><div class="t16-cell-unit">~17 PER MIN</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">STEPS TAKEN</div><div class="t16-cell-value" id="t16-steps">0</div><div class="t16-cell-unit">~7,500/DAY</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">WORDS SPOKEN</div><div class="t16-cell-value" id="t16-words">0</div><div class="t16-cell-unit">~16,000/DAY</div></div>
                    <div class="t16-cell"><div class="t16-cell-label">SKIN CELLS SHED</div><div class="t16-cell-value" id="t16-cells">0</div><div class="t16-cell-unit">~30K/SEC</div></div>
                </div>

                <div class="t16-remaining-section">
                    <div class="t16-remaining-header">ESTIMATED REMAINING (STATISTICAL AVG: ${this.LIFE_EXPECTANCY_YEARS} YEARS)</div>
                    <div class="t16-remaining-grid">
                        <div class="t16-rem-cell"><div class="t16-rem-value" id="t16-rem-hearts">0</div><div class="t16-rem-label">HEARTBEATS LEFT</div></div>
                        <div class="t16-rem-cell"><div class="t16-rem-value" id="t16-rem-breaths">0</div><div class="t16-rem-label">BREATHS LEFT</div></div>
                        <div class="t16-rem-cell"><div class="t16-rem-value" id="t16-rem-sleep">0</div><div class="t16-rem-label">HOURS SLEEP LEFT</div></div>
                        <div class="t16-rem-cell"><div class="t16-rem-value" id="t16-rem-meals">0</div><div class="t16-rem-label">MEALS LEFT</div></div>
                    </div>
                </div>

                <div class="t16-progress-section">
                    <div class="t16-progress-bar-bg"><div class="t16-progress-bar-fill" id="t16-progress"></div></div>
                    <div class="t16-progress-labels"><span>BIRTH</span><span id="t16-pct-label">0%</span><span>STATISTICAL END</span></div>
                </div>

                <div class="t16-milestone" id="t16-milestone"></div>
                <div class="t16-no-pause">THERE IS NO PAUSE BUTTON. THE COUNTERS CONTINUE AS LONG AS THIS TAB IS OPEN.</div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('t16-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });
        const startBtn = document.getElementById('t16-start-btn');
        const dobInput = document.getElementById('t16-dob');
        if (startBtn && dobInput) {
            startBtn.addEventListener('click', () => {
                const val = dobInput.value;
                if (val) {
                    this.dob = new Date(val);
                    if (isNaN(this.dob.getTime())) {
                        this.dob = new Date(val.replace(/-/g, '/'));
                    }
                    if (!isNaN(this.dob.getTime())) {
                        this.renderCounterUI();
                        this.attachEventListeners();
                        this.start();
                    }
                }
            });
        }
    }

    start() {
        if (!this.dob) return;
        this.stop();
        this.updateCounters();
        this.intervalId = setInterval(() => this.updateCounters(), 100);
        if (window.AppState) window.AppState.updateStat('processed');
    }

    updateCounters() {
        const now = Date.now();
        const ageSeconds = (now - this.dob.getTime()) / 1000;
        if (ageSeconds < 0) return;
        const ageDays = ageSeconds / 86400;
        const ageYears = ageSeconds / (365.25 * 86400);
        const remainYears = Math.max(0, this.LIFE_EXPECTANCY_YEARS - ageYears);
        const remainSeconds = remainYears * 365.25 * 86400;

        // Rates
        const HEART_PS = 1.167;   // ~70bpm
        const BREATH_PS = 0.267;  // ~16/min
        const SLEEP_RATIO = 0.3125; // 7.5h/24h
        const MEALS_PD = 3;
        const BLINK_PS = 0.283;   // ~17/min awake * 0.6875 waking
        const STEPS_PD = 7500;
        const WORDS_PD = 16000;
        const CELLS_PS = 30000;

        const hearts = Math.floor(ageSeconds * HEART_PS);
        const breaths = Math.floor(ageSeconds * BREATH_PS);
        const sleep = (ageDays * SLEEP_RATIO * 24).toFixed(0);
        const meals = Math.floor(ageDays * MEALS_PD / 1); // rough
        const blinks = Math.floor(ageSeconds * BLINK_PS);
        const steps = Math.floor(ageDays * STEPS_PD);
        const words = Math.floor(ageDays * WORDS_PD);
        const cells = Math.floor(ageSeconds * CELLS_PS);

        const fmt = (n) => n.toLocaleString('en-US');
        const fmtA = (n) => {
            if (n >= 1e12) return (n/1e12).toFixed(1) + 'T';
            if (n >= 1e9) return (n/1e9).toFixed(1) + 'B';
            if (n >= 1e6) return (n/1e6).toFixed(1) + 'M';
            if (n >= 1e3) return (n/1e3).toFixed(0) + 'K';
            return n.toString();
        };

        this.setEl('t16-hearts', fmtA(hearts));
        this.setEl('t16-breaths', fmtA(breaths));
        this.setEl('t16-sleep', fmt(parseInt(sleep)));
        this.setEl('t16-meals', fmt(meals));
        this.setEl('t16-blinks', fmtA(blinks));
        this.setEl('t16-steps', fmtA(steps));
        this.setEl('t16-words', fmtA(words));
        this.setEl('t16-cells', fmtA(cells));

        // Remaining
        const remHearts = Math.floor(remainSeconds * HEART_PS);
        const remBreaths = Math.floor(remainSeconds * BREATH_PS);
        const remSleep = Math.floor(remainYears * 365.25 * SLEEP_RATIO * 24);
        const remMeals = Math.floor(remainYears * 365.25 * MEALS_PD);

        this.setEl('t16-rem-hearts', '~' + fmtA(remHearts));
        this.setEl('t16-rem-breaths', '~' + fmtA(remBreaths));
        this.setEl('t16-rem-sleep', '~' + fmt(remSleep));
        this.setEl('t16-rem-meals', '~' + fmt(remMeals));

        // Progress
        let pct = (ageYears / this.LIFE_EXPECTANCY_YEARS) * 100;
        pct = Math.min(100, Math.max(0, pct));
        this.setEl('t16-progress', null, `width:${pct}%`);
        this.setEl('t16-pct-label', pct.toFixed(2) + '% ELAPSED');

        // Milestones
        const milestoneEl = document.getElementById('t16-milestone');
        if (milestoneEl) {
            const nextBillion = Math.ceil(hearts / 1e9) * 1e9;
            const heartsToNext = nextBillion - hearts;
            const secondsToNext = heartsToNext / HEART_PS;
            const daysToNext = (secondsToNext / 86400).toFixed(0);
            milestoneEl.innerHTML = `Your heartbeat counter will pass <em>${fmtA(nextBillion)}</em> in approximately <em>${fmt(parseInt(daysToNext))} days</em>. You have consumed <em>${pct.toFixed(2)}%</em> of your statistical lifespan.`;
        }
    }

    setEl(id, text, style) {
        const el = document.getElementById(id);
        if (!el) return;
        if (text !== null && text !== undefined) el.textContent = text;
        if (style) el.style.cssText = style;
    }

    stop() {
        if (this.intervalId) { clearInterval(this.intervalId); this.intervalId = null; }
    }

    destroy() {
        this.stop();
        this.container.innerHTML = '';
        console.log("Tool 16: AliveCounter destroyed");
    }
}
