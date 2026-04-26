class TheLastNormalDay {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.newsData = {};
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderInputUI();
        this.attachEventListeners();
        try {
            await this.loadData();
        } catch(e) { console.warn("T20: news preload failed"); }
    }

    async loadData() {
        const res = await window.RedactedUtils.fetchWithFallback('data/historical/news-history.json', {}, 'news');
        this.newsData = res;
    }

    addStyles() {
        if (document.getElementById('tool-20-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-20-styles';
        s.textContent = `
            .t20-layout{max-width:800px;margin:0 auto;padding:40px 20px;color:#e8e8e8;font-family:var(--font-body,monospace)}
            .t20-title{font-family:var(--font-heading,sans-serif);font-size:28px;font-weight:700;margin-bottom:5px}
            .t20-tagline{color:#888;font-style:italic;font-size:13px;margin-bottom:40px;line-height:1.6}
            .t20-input-section{background:rgba(255,255,255,0.03);border:1px dashed #333;padding:35px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:15px;margin-bottom:30px}
            .t20-input{background:#000;border:1px solid #444;color:#fff;padding:14px 22px;font-size:16px;font-family:var(--font-body,monospace);outline:none;width:100%;max-width:400px}
            .t20-input:focus{border-color:#8b0000}
            .t20-result{opacity:0;transform:translateY(20px);transition:all 1s ease}
            .t20-result.visible{opacity:1;transform:translateY(0)}
            .t20-day-header{text-align:center;margin-bottom:40px}
            .t20-day-label{font-size:10px;color:#555;letter-spacing:3px;margin-bottom:10px}
            .t20-day-big{font-size:42px;color:#8b0000;font-family:var(--font-heading);font-weight:900;letter-spacing:-1px}
            .t20-day-sub{font-size:13px;color:#555;margin-top:5px}
            .t20-section{background:#050505;border-left:3px solid #222;padding:25px 30px;margin-bottom:15px;transition:border-color 0.3s}
            .t20-section:hover{border-left-color:#8b0000}
            .t20-section-label{font-size:10px;color:#555;letter-spacing:3px;text-transform:uppercase;margin-bottom:12px}
            .t20-section-value{font-size:20px;font-weight:700;font-family:var(--font-heading);color:#fff;margin-bottom:6px}
            .t20-section-sub{color:#888;font-size:13px;line-height:1.6}
            .t20-weather-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:#222;margin-top:12px}
            .t20-weather-cell{background:#050505;padding:20px;text-align:center}
            .t20-weather-cell-value{font-size:28px;font-weight:700;font-family:var(--font-heading);color:#e8e8e8}
            .t20-weather-cell-label{font-size:9px;color:#555;letter-spacing:2px;margin-top:6px}
            .t20-probably{background:#030303;border:1px dashed #1a1a1a;padding:30px;color:#666;font-size:14px;line-height:1.8;margin:15px 0}
            .t20-prompt{border:1px dashed #222;padding:30px;text-align:center;color:#555;font-size:14px;font-style:italic;line-height:1.8;margin:30px 0}
            .t20-return-btn{display:block;width:100%;max-width:400px;margin:20px auto;padding:15px;border:1px solid #8b0000;background:transparent;color:#8b0000;font-size:12px;letter-spacing:2px;cursor:pointer;font-family:var(--font-body);transition:all 0.3s}
            .t20-return-btn:hover{background:#8b0000;color:#fff}
            @media(max-width:600px){.t20-day-big{font-size:28px}.t20-weather-grid{grid-template-columns:1fr}}
        `;
        document.head.appendChild(s);
    }

    renderInputUI() {
        this.container.innerHTML = `
            <div class="t20-layout">
                <button class="back-button interactive" id="t20-back-btn" aria-label="Return" style="float:right">←</button>
                <div class="t20-title">TheLastNormalDay</div>
                <div class="t20-tagline">Before the diagnosis. Before the call. Before everything changed. This is what that day looked like.</div>
                <div class="t20-input-section">
                    <label style="color:#666;font-size:12px;letter-spacing:2px">ENTER THE DATE EVERYTHING CHANGED</label>
                    <input type="date" id="t20-event-date" class="t20-input" max="2025-12-31" aria-label="Event date">
                    <div style="font-size:11px;color:#444;margin-top:5px">
                        <label><input type="checkbox" id="t20-early-event" style="margin-right:5px"> Event occurred at start of day (use 2 days prior)</label>
                    </div>
                    <div style="font-size:11px;color:#555;margin-top:10px">LOCATION (FOR WEATHER)</div>
                    <div style="display:flex;gap:10px">
                        <input type="number" id="t20-lat" class="t20-input" placeholder="Latitude" value="40.71" step="0.01" style="max-width:130px;text-align:center">
                        <input type="number" id="t20-lon" class="t20-input" placeholder="Longitude" value="-74.00" step="0.01" style="max-width:130px;text-align:center">
                    </div>
                    <button class="btn-primary interactive" id="t20-search-btn" style="margin-top:15px;width:100%;max-width:400px">RECALL THAT DAY</button>
                </div>
                <div id="t20-loading" style="display:none;text-align:center;padding:40px;color:#555">ACCESSING TEMPORAL RECORDS <span class="pulse-dot"></span></div>
                <div id="t20-error" class="error-state" style="display:none"></div>
                <div id="t20-result" class="t20-result" aria-live="polite"></div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('t20-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });
        document.getElementById('t20-search-btn')?.addEventListener('click', () => this.reconstruct());
    }

    async reconstruct() {
        const dateVal = document.getElementById('t20-event-date')?.value;
        if (!dateVal) return;

        const earlyEvent = document.getElementById('t20-early-event')?.checked;
        const eventDate = new Date(dateVal + 'T00:00:00');
        const offset = earlyEvent ? 2 : 1;
        const lastNormal = new Date(eventDate.getTime() - offset * 86400000);
        const lastNormalStr = lastNormal.toISOString().split('T')[0];

        const lat = document.getElementById('t20-lat')?.value || 40.71;
        const lon = document.getElementById('t20-lon')?.value || -74.00;

        document.getElementById('t20-loading').style.display = 'block';
        document.getElementById('t20-error').style.display = 'none';
        document.getElementById('t20-result').classList.remove('visible');

        // Fetch weather
        let weather = null;
        try {
            const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${lastNormalStr}&end_date=${lastNormalStr}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset&timezone=auto`;
            const ctrl = new AbortController();
            const to = setTimeout(() => ctrl.abort(), 8000);
            const resp = await fetch(url, { signal: ctrl.signal });
            clearTimeout(to);
            if (resp.ok) {
                const d = await resp.json();
                if (d.daily && d.daily.temperature_2m_max) {
                    weather = {
                        maxT: d.daily.temperature_2m_max[0],
                        minT: d.daily.temperature_2m_min[0],
                        precip: d.daily.precipitation_sum[0],
                        sunrise: d.daily.sunrise ? d.daily.sunrise[0] : null,
                        sunset: d.daily.sunset ? d.daily.sunset[0] : null
                    };
                }
            }
        } catch(e) { console.warn("T20: weather fetch failed", e); }

        // Fallback weather
        if (!weather) {
            const month = lastNormal.getMonth();
            const temps = [2,3,8,14,20,25,28,27,23,17,10,4];
            weather = { maxT: temps[month] + 3, minT: temps[month] - 5, precip: Math.random() > 0.6 ? (Math.random() * 10).toFixed(1) : 0, sunrise: null, sunset: null };
        }

        document.getElementById('t20-loading').style.display = 'none';

        // Find news
        const newsMatch = this.findClosestNews(lastNormal);

        // Day info
        const dow = lastNormal.toLocaleDateString('en-US', { weekday: 'long' });
        const fullDate = lastNormal.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        // Weather description
        let weatherDesc = 'Clear and unremarkable';
        if (weather.precip > 10) weatherDesc = 'Heavy rain';
        else if (weather.precip > 0) weatherDesc = 'Light rain or drizzle';
        else if (weather.maxT > 30) weatherDesc = 'Hot and clear';
        else if (weather.maxT < 0) weatherDesc = 'Freezing cold';
        else if (weather.maxT > 20) weatherDesc = 'Warm and pleasant';
        else if (weather.maxT > 10) weatherDesc = 'Mild';
        else weatherDesc = 'Cool and crisp';

        // Generate probable day reconstruction
        const dayActivities = {
            'Monday': 'You probably started a work week. Routine.',
            'Tuesday': 'A standard weekday. Nothing to note.',
            'Wednesday': 'Midweek. The kind of day that blurs into others.',
            'Thursday': 'You probably thought about the upcoming weekend.',
            'Friday': 'End of the work week. You might have had plans.',
            'Saturday': 'A weekend day. Errands, rest, or socializing.',
            'Sunday': 'A day of rest, or preparation for the week ahead.'
        };

        let html = `
            <div class="t20-day-header">
                <div class="t20-day-label">THE LAST NORMAL DAY</div>
                <div class="t20-day-big">${fullDate}</div>
                <div class="t20-day-sub">It was a ${dow}</div>
            </div>
        `;

        // Weather
        html += `
            <div class="t20-section" style="border-left-color:#8b0000">
                <div class="t20-section-label">WEATHER THAT DAY</div>
                <div class="t20-section-value">${weatherDesc}</div>
                <div class="t20-weather-grid">
                    <div class="t20-weather-cell"><div class="t20-weather-cell-value">${Math.round(weather.maxT)}°</div><div class="t20-weather-cell-label">HIGH (°C)</div></div>
                    <div class="t20-weather-cell"><div class="t20-weather-cell-value">${Math.round(weather.minT)}°</div><div class="t20-weather-cell-label">LOW (°C)</div></div>
                    <div class="t20-weather-cell"><div class="t20-weather-cell-value">${weather.precip}</div><div class="t20-weather-cell-label">PRECIP (MM)</div></div>
                </div>
                ${weather.sunrise ? `<div style="margin-top:12px;font-size:12px;color:#555">Sunrise: ${weather.sunrise.split('T')[1] || weather.sunrise} · Sunset: ${weather.sunset.split('T')[1] || weather.sunset}</div>` : ''}
            </div>
        `;

        // Day of the week
        html += `
            <div class="t20-section">
                <div class="t20-section-label">DAY OF THE WEEK</div>
                <div class="t20-section-value">It was a ${dow}.</div>
                <div class="t20-section-sub">${dayActivities[dow] || 'An ordinary day.'}</div>
            </div>
        `;

        // News
        if (newsMatch && newsMatch.length > 0) {
            html += `
                <div class="t20-section">
                    <div class="t20-section-label">TOP NEWS STORIES THAT DAY</div>
                    <div class="t20-section-sub">The headlines you would have seen if you'd checked the news. The world's concerns on your last normal day.</div>
                    ${newsMatch.map(h => `<div style="padding:6px 0;color:#ccc;font-size:14px;border-bottom:1px solid #111">• ${typeof h === 'string' ? h : h.title || h}</div>`).join('')}
                </div>
            `;
        }

        // What you probably did
        html += `
            <div class="t20-section">
                <div class="t20-section-label">WHAT YOU PROBABLY DID</div>
                <div class="t20-probably">
                    If this was a typical ${dow}, you probably woke up, went about your day, ate meals, 
                    interacted with people, returned home, and went to sleep. You probably did not document 
                    this day in any way. It was ordinary. You probably don't remember most of it.<br><br>
                    You did not know it was the last normal day.
                </div>
            </div>
        `;

        // Memory prompt
        html += `
            <div class="t20-prompt">
                If you could go back to this day with what you know now, what would you do differently? 
                Not to prevent the event — just to experience the normalcy one more time with full awareness.
            </div>
        `;

        // Return to present
        html += `<button class="t20-return-btn interactive" id="t20-return-btn">RETURN TO TODAY</button>`;

        const resultEl = document.getElementById('t20-result');
        resultEl.innerHTML = html;
        void resultEl.offsetWidth;
        resultEl.classList.add('visible');

        // Return to today click
        document.getElementById('t20-return-btn')?.addEventListener('click', () => {
            const today = new Date();
            const todayStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            resultEl.innerHTML = `
                <div class="t20-day-header">
                    <div class="t20-day-label">TODAY</div>
                    <div class="t20-day-big">${todayStr}</div>
                    <div class="t20-day-sub" style="margin-top:20px;color:#555;font-size:14px;line-height:1.8">
                        Today is, right now, a normal day for you. You probably won't remember it.<br>
                        The juxtaposition is intentional.
                    </div>
                </div>
            `;
        });

        if (window.AppState) window.AppState.updateStat('processed');
    }

    findClosestNews(dateObj) {
        if (!this.newsData || Object.keys(this.newsData).length === 0) return null;
        const target = dateObj.getTime();
        let bestKey = null, bestDiff = Infinity;
        for (const key of Object.keys(this.newsData)) {
            const diff = Math.abs(new Date(key).getTime() - target);
            if (diff < bestDiff) { bestDiff = diff; bestKey = key; }
        }
        if (bestDiff > 90 * 86400000) return null;
        return this.newsData[bestKey];
    }

    destroy() {
        this.container.innerHTML = '';
        console.log("Tool 20: TheLastNormalDay destroyed");
    }
}
