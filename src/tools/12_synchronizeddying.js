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
