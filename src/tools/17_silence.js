class TheSilenceBetweenMessages {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.startTime = null;
        this.intervalId = null;
        this.isPaused = false;
        this.pausedAt = null;
        this.totalPausedMs = 0;
        this.longestSession = parseInt(localStorage.getItem('redacted_silence_record') || '0');
        this.hasLeft = false;
        this.acknowledgments = [
            { seconds: 300, text: "Five minutes of silence. Most people have left by now." },
            { seconds: 900, text: "Fifteen minutes. The discomfort you're feeling is normal." },
            { seconds: 1800, text: "Thirty minutes. You're in rare territory." },
            { seconds: 3600, text: "One hour. Whatever you're experiencing right now is yours alone." },
            { seconds: 7200, text: "Two hours. We have nothing more to say." },
            { seconds: 10800, text: "Three hours. There is nothing left to acknowledge." }
        ];
        this.shownAcknowledgments = new Set();
        this.init();
    }

    init() {
        this.addStyles();
        this.render();
        this.attachEventListeners();
        this.start();
    }

    addStyles() {
        if (document.getElementById('tool-17-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-17-styles';
        s.textContent = `
            .t17-layout{width:100%;min-height:90vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;position:relative;user-select:none}
            .t17-back{position:absolute;top:20px;right:20px;z-index:10;opacity:0.15;transition:opacity 0.5s}
            .t17-back:hover{opacity:1}
            .t17-main-text{color:#e0e0e0;font-family:var(--font-body,monospace);font-size:18px;text-align:center;line-height:1.8;max-width:600px;padding:0 20px}
            .t17-timer{font-family:var(--font-heading,sans-serif);font-size:72px;font-weight:900;color:#fff;letter-spacing:4px;font-variant-numeric:tabular-nums;margin:0 5px}
            .t17-acknowledgment{color:#555;font-size:14px;font-style:italic;margin-top:40px;min-height:40px;text-align:center;max-width:500px;transition:opacity 1.5s ease;opacity:0;padding:0 20px}
            .t17-acknowledgment.visible{opacity:1}
            .t17-paused-msg{color:#8b0000;font-size:14px;margin-top:20px;opacity:0;transition:opacity 0.5s}
            .t17-paused-msg.visible{opacity:1}
            .t17-record{position:absolute;bottom:60px;font-size:11px;color:#222;letter-spacing:2px;transition:color 0.3s}
            .t17-record:hover{color:#555}
            .t17-footer{position:absolute;bottom:25px;font-size:10px;color:#1a1a1a;letter-spacing:1px;text-align:center;max-width:500px;padding:0 20px}
            .t17-print-btn{position:absolute;bottom:100px;padding:8px 20px;border:1px solid #222;background:transparent;color:#333;font-size:10px;letter-spacing:2px;cursor:pointer;transition:all 0.3s;font-family:var(--font-body,monospace)}
            .t17-print-btn:hover{border-color:#8b0000;color:#888}
            @media(max-width:600px){.t17-timer{font-size:40px}.t17-main-text{font-size:15px}}
        `;
        document.head.appendChild(s);
    }

    render() {
        const recordStr = this.formatTime(this.longestSession);
        this.container.innerHTML = `
            <div class="t17-layout" id="t17-layout">
                <button class="back-button interactive t17-back" id="t17-back-btn" aria-label="Return">←</button>
                
                <div class="t17-main-text">
                    You have been alone with your thoughts for<br>
                    <span class="t17-timer" id="t17-timer">00:00:00</span>
                </div>

                <div class="t17-paused-msg" id="t17-paused-msg">You left. The clock paused while you were gone.</div>

                <div class="t17-acknowledgment" id="t17-ack"></div>

                <button class="t17-print-btn interactive" id="t17-print-btn">PRINT CERTIFICATE OF STILLNESS</button>

                <div class="t17-record" id="t17-record">YOUR LONGEST SESSION: ${recordStr}</div>
                <div class="t17-footer">Closing resets the clock. Running from the silence ends the session.</div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('t17-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });

        // Visibility API - pause when tab hidden
        this._visHandler = () => {
            if (document.hidden) {
                this.isPaused = true;
                this.pausedAt = Date.now();
                this.hasLeft = true;
            } else {
                if (this.isPaused && this.pausedAt) {
                    this.totalPausedMs += (Date.now() - this.pausedAt);
                    this.isPaused = false;
                    this.pausedAt = null;
                    const msg = document.getElementById('t17-paused-msg');
                    if (msg) {
                        msg.classList.add('visible');
                        setTimeout(() => msg.classList.remove('visible'), 5000);
                    }
                }
            }
        };
        document.addEventListener('visibilitychange', this._visHandler);

        // Print certificate
        document.getElementById('t17-print-btn')?.addEventListener('click', () => this.printCertificate());
    }

    start() {
        this.startTime = Date.now();
        this.totalPausedMs = 0;
        this.isPaused = false;
        this.shownAcknowledgments.clear();
        this.stop();
        this.intervalId = setInterval(() => this.tick(), 100);
    }

    tick() {
        if (this.isPaused) return;
        const elapsed = this.getElapsedMs();
        const seconds = Math.floor(elapsed / 1000);

        // Update timer
        const timerEl = document.getElementById('t17-timer');
        if (timerEl) timerEl.textContent = this.formatTime(seconds);

        // Check acknowledgments
        for (const ack of this.acknowledgments) {
            if (seconds >= ack.seconds && !this.shownAcknowledgments.has(ack.seconds)) {
                this.shownAcknowledgments.add(ack.seconds);
                this.showAcknowledgment(ack.text);
            }
        }

        // Update record
        if (seconds > this.longestSession) {
            this.longestSession = seconds;
            try { localStorage.setItem('redacted_silence_record', seconds.toString()); } catch(e){}
            const recEl = document.getElementById('t17-record');
            if (recEl) recEl.textContent = `YOUR LONGEST SESSION: ${this.formatTime(seconds)}`;
        }
    }

    getElapsedMs() {
        if (!this.startTime) return 0;
        const now = this.isPaused ? this.pausedAt : Date.now();
        return (now - this.startTime) - this.totalPausedMs;
    }

    showAcknowledgment(text) {
        const ackEl = document.getElementById('t17-ack');
        if (!ackEl) return;
        ackEl.classList.remove('visible');
        ackEl.textContent = text;
        setTimeout(() => ackEl.classList.add('visible'), 100);
        // Fade out after 15 seconds
        setTimeout(() => ackEl.classList.remove('visible'), 15000);
    }

    formatTime(totalSeconds) {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = Math.floor(totalSeconds % 60);
        return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
    }

    printCertificate() {
        const elapsed = this.getElapsedMs();
        const seconds = Math.floor(elapsed / 1000);
        const timeStr = this.formatTime(seconds);
        const dateStr = new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
        
        const printWindow = window.open('', '_blank', 'width=600,height=400');
        if (!printWindow) return;
        printWindow.document.write(`
            <html><head><title>Certificate of Stillness</title>
            <style>
                body{font-family:Georgia,serif;text-align:center;padding:60px;background:#fff;color:#000}
                h1{font-size:28px;letter-spacing:3px;border-bottom:2px solid #000;display:inline-block;padding-bottom:10px}
                .time{font-size:48px;font-weight:bold;margin:30px 0}
                .detail{font-size:16px;color:#555;margin:10px 0}
                .border{border:3px double #000;padding:50px;margin:20px}
            </style></head><body>
            <div class="border">
                <h1>CERTIFICATE OF STILLNESS</h1>
                <div class="detail">This certifies that the bearer</div>
                <div class="detail">sat alone with their thoughts for</div>
                <div class="time">${timeStr}</div>
                <div class="detail">on ${dateStr}</div>
                <div class="detail" style="margin-top:30px;font-style:italic;color:#888">The silence continues. This certificate merely acknowledges a moment of witnessing.</div>
            </div>
            <script>setTimeout(()=>window.print(),500)<\/script>
            </body></html>
        `);
    }

    stop() {
        if (this.intervalId) { clearInterval(this.intervalId); this.intervalId = null; }
    }

    destroy() {
        this.stop();
        if (this._visHandler) document.removeEventListener('visibilitychange', this._visHandler);
        const elapsed = this.getElapsedMs();
        const seconds = Math.floor(elapsed / 1000);
        if (seconds > 5) {
            console.log(`Tool 17: Session ended - ${this.formatTime(seconds)}. The silence continues.`);
        }
        this.container.innerHTML = '';
    }
}
