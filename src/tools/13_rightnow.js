class RightNowSomeoneJustDied {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container ${containerId} not found`);
            return;
        }

        this.data = null;
        this.intervalId = null;
        this.audioCtx = null;
        this.sessionDeaths = window.RedactedUtils.StorageUtils.get('t13_session_deaths', 0);
        this.totalGlobalDeaths = 0; // Will calculate based on start time

        // Constants
        this.DEATH_RATE_MS = 1800; // 1.8 seconds per death

        this.boundBeforeUnload = this.handleBeforeUnload.bind(this);
        
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderInitialUI();
        
        try {
            this.showLoading();
            await this.loadData();
            this.hideLoading();
            this.attachEventListeners();
            this.start();
        } catch (e) {
            this.handleError(e);
        }
    }

    addStyles() {
        if (document.getElementById('tool-13-styles')) return;
        const styles = document.createElement('style');
        styles.id = 'tool-13-styles';
        styles.textContent = `
            .t13-layout {
                padding: 40px;
                max-width: 1000px;
                margin: 0 auto;
                color: #e8e8e8;
                font-family: var(--font-body, monospace);
            }
            .t13-header {
                display: flex;
                flex-direction: column;
                margin-bottom: 40px;
                border-bottom: 1px solid #333;
                padding-bottom: 20px;
            }
            .t13-title {
                font-family: var(--font-heading, sans-serif);
                font-size: 32px;
                font-weight: 700;
                color: #e8e8e8;
                margin-bottom: 5px;
            }
            .t13-subtitle {
                font-size: 14px;
                color: #888;
                font-style: italic;
            }
            .t13-stats-row {
                display: flex;
                gap: 40px;
                margin-bottom: 40px;
            }
            .t13-stat-box {
                background: rgba(255, 255, 255, 0.02);
                border: 1px dashed #333;
                padding: 20px;
                flex: 1;
            }
            .t13-stat-label {
                font-size: 11px;
                color: #888;
                margin-bottom: 10px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            .t13-stat-value {
                font-family: var(--font-heading, sans-serif);
                font-size: 48px;
                font-weight: 700;
                color: #e8e8e8;
            }
            .t13-stat-value.highlight {
                color: #8b0000;
            }
            .t13-stream-container {
                height: 400px;
                overflow-y: hidden;
                position: relative;
                border-left: 1px solid #333;
                padding-left: 20px;
                mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
                -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
            }
            .t13-death-row {
                display: flex;
                padding: 15px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                font-size: 14px;
                transform: translateY(-20px);
                opacity: 0;
                transition: transform 0.4s ease, opacity 0.4s ease;
            }
            .t13-death-row.active {
                transform: translateY(0);
                opacity: 1;
            }
            .t13-row-time { width: 120px; color: #666; font-family: var(--font-label, monospace); font-size: 12px; }
            .t13-row-name { width: 300px; font-weight: bold; color: #e8e8e8; }
            .t13-row-age { width: 80px; color: #888; }
            .t13-row-country { width: 150px; color: #888; }
            .t13-row-cause { flex-grow: 1; color: #ab4444; font-style: italic; }
            .t13-controls {
                margin-top: 20px;
                display: flex;
                gap: 15px;
            }
            
            @media (max-width: 768px) {
                .t13-stats-row { flex-direction: column; gap: 20px; }
                .t13-death-row { flex-wrap: wrap; }
                .t13-row-name { width: 100%; margin-bottom: 5px; font-size: 16px; }
            }
            @media (prefers-reduced-motion: reduce) {
                .t13-death-row { transition: none !important; }
            }
        `;
        document.head.appendChild(styles);
    }

    renderInitialUI() {
        this.container.innerHTML = `
            <div class="t13-layout">
                <button class="back-button interactive" id="t13-back-btn" aria-label="Return to category view">←</button>
                <div class="t13-header">
                    <div class="t13-title">RightNowSomeoneJustDied</div>
                    <div class="t13-subtitle">A name. A country. An age. Every 1.8 seconds. Forever.</div>
                </div>
                
                <div id="t13-loading-state" style="display: none; padding: 40px 0; text-align: center; color: #888;">
                    ACCESSING MORTALITY MATRIX... <span class="pulse-dot"></span>
                </div>

                <div id="t13-error-state" class="error-state" style="display: none;"></div>

                <div id="t13-main-content" style="display: none;">
                    <div class="t13-stats-row">
                        <div class="t13-stat-box">
                            <div class="t13-stat-label">DEATHS DURING YOUR SESSION</div>
                            <div class="t13-stat-value highlight" id="t13-session-val" aria-live="polite">0</div>
                        </div>
                        <div class="t13-stat-box">
                            <div class="t13-stat-label">HEARTBEATS REMAINING (EST)</div>
                            <div class="t13-stat-value" id="t13-countdown-val">UNKNOWN</div>
                        </div>
                    </div>
                    
                    <div class="t13-controls">
                        <div class="toggle active interactive" id="t13-audio-toggle" tabindex="0" role="button">SOUND ON</div>
                    </div>

                    <div style="margin-top: 40px;">
                        <div style="font-size: 10px; color: #666; letter-spacing: 2px; margin-bottom: 15px;">LIVE MORTALITY STREAM</div>
                        <div class="t13-stream-container" id="t13-stream" aria-live="polite" aria-atomic="true" role="log"></div>
                    </div>
                </div>
            </div>
        `;
    }

    showLoading() {
        document.getElementById('t13-loading-state').style.display = 'block';
        document.getElementById('t13-main-content').style.display = 'none';
        document.getElementById('t13-error-state').style.display = 'none';
    }

    hideLoading() {
        document.getElementById('t13-loading-state').style.display = 'none';
        document.getElementById('t13-main-content').style.display = 'block';
    }

    handleError(error) {
        console.error("RightNowSomeoneJustDied Error:", error);
        document.getElementById('t13-loading-state').style.display = 'none';
        document.getElementById('t13-main-content').style.display = 'none';
        
        const errContainer = document.getElementById('t13-error-state');
        errContainer.style.display = 'flex';
        errContainer.innerHTML = `
            <div class="error-icon">⚠</div>
            <div class="error-title">CONNECTION LOST</div>
            <div class="error-message">The mortality stream is temporarily out of phase. This does not stop the underlying process.</div>
            <div class="error-actions">
                <button class="btn-primary interactive" id="t13-retry-btn">RECONNECT</button>
            </div>
        `;
        document.getElementById('t13-retry-btn').addEventListener('click', () => this.init());
    }

    async loadData() {
        const fallbackData = {
            countries: [{
                code: "US", name: "United States", deathShare: 1.0,
                ageDistribution: { "0-4": 0.01, "5-14": 0.01, "15-24": 0.02, "25-44": 0.06, "45-64": 0.20, "65-74": 0.22, "75+": 0.48 },
                maleNames: ["John", "Michael", "David"], femaleNames: ["Mary", "Sarah", "Jessica"], surnames: ["Smith", "Johnson"]
            }],
            causeOfDeath: [{ name: "Cardiovascular", share: 1.0 }]
        };

        this.data = await window.RedactedUtils.fetchWithFallback('data/names/names-by-country.json', fallbackData, 'names');
    }

    initAudio() {
        if (!this.audioCtx && window.RedactedUtils.BrowserSupport.audio()) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playDeathSound() {
        if (!this.audioCtx) return;
        
        const isAudioOn = document.getElementById('t13-audio-toggle').classList.contains('active');
        if (!isAudioOn || this.audioCtx.state === 'suspended') return;

        // Subtle Blip
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, this.audioCtx.currentTime + 0.1);
        
        gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, this.audioCtx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.1);
        
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.15);

        // Low frequency rumble
        const rumble = this.audioCtx.createOscillator();
        const rumbleGain = this.audioCtx.createGain();
        rumble.type = 'triangle';
        rumble.frequency.setValueAtTime(40, this.audioCtx.currentTime);
        rumble.frequency.linearRampToValueAtTime(20, this.audioCtx.currentTime + 0.3);
        
        rumbleGain.gain.setValueAtTime(0, this.audioCtx.currentTime);
        rumbleGain.gain.linearRampToValueAtTime(0.1, this.audioCtx.currentTime + 0.05);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.5);
        
        rumble.connect(rumbleGain);
        rumbleGain.connect(this.audioCtx.destination);
        rumble.start();
        rumble.stop(this.audioCtx.currentTime + 0.6);
    }

    generateDeathData() {
        if (!this.data) return null;
        
        // Select country based on deathShare probability
        const r = Math.random();
        let cumulative = 0;
        let selectedCountry = this.data.countries[0];
        
        for (const country of this.data.countries) {
            cumulative += country.deathShare;
            if (r <= cumulative) {
                selectedCountry = country;
                break;
            }
        }

        // Select Gender
        const isMale = Math.random() > 0.5;
        const firstName = isMale 
            ? selectedCountry.maleNames[Math.floor(Math.random() * selectedCountry.maleNames.length)]
            : selectedCountry.femaleNames[Math.floor(Math.random() * selectedCountry.femaleNames.length)];
        
        const lastName = selectedCountry.surnames[Math.floor(Math.random() * selectedCountry.surnames.length)];

        // Select Age based on age distribution
        const ageR = Math.random();
        let ageCum = 0;
        let ageGroup = "75+";
        if (selectedCountry.ageDistribution) {
            for (const [group, prob] of Object.entries(selectedCountry.ageDistribution)) {
                ageCum += prob;
                if (ageR <= ageCum) {
                    ageGroup = group;
                    break;
                }
            }
        }

        let exactAge;
        switch(ageGroup) {
            case "0-4": exactAge = Math.floor(Math.random() * 5); break;
            case "5-14": exactAge = Math.floor(Math.random() * 10) + 5; break;
            case "15-24": exactAge = Math.floor(Math.random() * 10) + 15; break;
            case "25-44": exactAge = Math.floor(Math.random() * 20) + 25; break;
            case "45-64": exactAge = Math.floor(Math.random() * 20) + 45; break;
            case "65-74": exactAge = Math.floor(Math.random() * 10) + 65; break;
            case "75+": exactAge = Math.floor(Math.random() * 25) + 75; break;
            default: exactAge = 75;
        }

        // Select Cause of death probability
        const causeR = Math.random();
        let causeCum = 0;
        let selectedCause = "Natural causes";
        for (const cause of this.data.causeOfDeath) {
            causeCum += cause.share;
            if (causeR <= causeCum) {
                selectedCause = cause.name;
                break;
            }
        }

        return {
            name: `${firstName} ${lastName}`,
            age: exactAge,
            country: selectedCountry.name,
            cause: selectedCause,
            time: new Date()
        };
    }

    renderDeathRow(deathInfo) {
        const stream = document.getElementById('t13-stream');
        if (!stream) return;

        const row = document.createElement('div');
        row.className = 't13-death-row';
        
        const timeStr = window.RedactedUtils.NumberUtils.padZero(deathInfo.time.getHours(), 2) + ':' + 
                        window.RedactedUtils.NumberUtils.padZero(deathInfo.time.getMinutes(), 2) + ':' + 
                        window.RedactedUtils.NumberUtils.padZero(deathInfo.time.getSeconds(), 2) + '.' + 
                        deathInfo.time.getMilliseconds().toString().substring(0,2);
        
        row.innerHTML = `
            <div class="t13-row-time">${timeStr}</div>
            <div class="t13-row-name">${deathInfo.name.toUpperCase()}</div>
            <div class="t13-row-age">AGE ${deathInfo.age}</div>
            <div class="t13-row-country">${deathInfo.country.toUpperCase()}</div>
            <div class="t13-row-cause">${deathInfo.cause.toUpperCase()}</div>
        `;

        stream.insertBefore(row, stream.firstChild);
        
        // Trigger reflow & animate
        void row.offsetWidth;
        requestAnimationFrame(() => row.classList.add('active'));

        // Cleanup old
        while (stream.children.length > 15) {
            stream.removeChild(stream.lastChild);
        }
    }

    triggerDeathEvent() {
        this.sessionDeaths++;
        window.RedactedUtils.StorageUtils.set('t13_session_deaths', this.sessionDeaths);
        
        const valEl = document.getElementById('t13-session-val');
        if (valEl) {
            valEl.textContent = window.RedactedUtils.NumberUtils.formatWithCommas(this.sessionDeaths);
            // Flash effect
            valEl.style.opacity = 0.5;
            setTimeout(() => { valEl.style.opacity = 1; }, 100);
        }

        const deathInfo = this.generateDeathData();
        if (deathInfo) {
            this.renderDeathRow(deathInfo);
        }
        
        this.playDeathSound();
        if (window.AppState) window.AppState.updateStat('processed');
    }

    attachEventListeners() {
        const backBtn = document.getElementById('t13-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                if (window.AppState) window.AppState.navigateTo('category', '03');
            });
            backBtn.addEventListener('keydown', (e) => {
                if(e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (window.AppState) window.AppState.navigateTo('category', '03');
                }
            });
        }

        const audioToggle = document.getElementById('t13-audio-toggle');
        if (audioToggle) {
            audioToggle.addEventListener('click', () => {
                audioToggle.classList.toggle('active');
                if (audioToggle.classList.contains('active')) {
                    audioToggle.textContent = 'SOUND ON';
                    this.initAudio();
                    if(this.audioCtx && this.audioCtx.state === 'suspended') this.audioCtx.resume();
                } else {
                    audioToggle.textContent = 'SOUND OFF';
                    if(this.audioCtx && this.audioCtx.state === 'running') this.audioCtx.suspend();
                }
            });
            audioToggle.addEventListener('keydown', (e) => {
                if(e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    audioToggle.click();
                }
            });
        }

        window.addEventListener('beforeunload', this.boundBeforeUnload);
    }

    handleBeforeUnload(e) {
        // EXACT prompt requested by prompt
        const msg = "The stream continues whether you watch it or not. Leaving doesn't stop it.";
        e.preventDefault();
        e.returnValue = msg;
        return msg;
    }

    start() {
        // Hydrate initial state
        const valEl = document.getElementById('t13-session-val');
        if (valEl) valEl.textContent = window.RedactedUtils.NumberUtils.formatWithCommas(this.sessionDeaths);

        // Pre-fill a few initial rows quickly so the screen isn't empty
        for(let i=0; i<5; i++) {
            const tempDeath = this.generateDeathData();
            if(tempDeath) {
                // mock it slightly in the past
                tempDeath.time = new Date(Date.now() - (i * this.DEATH_RATE_MS));
                this.renderDeathRow(tempDeath);
            }
        }

        this.initAudio();

        this.intervalId = setInterval(() => {
            this.triggerDeathEvent();
        }, this.DEATH_RATE_MS);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    destroy() {
        this.stop();
        window.removeEventListener('beforeunload', this.boundBeforeUnload);
        
        if (this.audioCtx && this.audioCtx.state !== 'closed') {
            this.audioCtx.close().catch(() => {});
        }
        
        this.container.innerHTML = '';
        console.log("Tool 13: RightNowSomeoneJustDied Cleaned up successfully");
    }
}
