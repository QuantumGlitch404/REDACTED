// ═══════ TOOL 11: PowerGridNow — Frequency Monitor ═══════
AppState.registerTool({
    id: '11',
    name: 'PowerGridNow',
    tagline: 'One number keeps the lights on. You\'ve never seen it. It never stops moving.',
    features: 5,
    _history: [],
    _events: [],
    _interval: null,
    _currentFreq: 60.000,
    _region: 'ERCOT',

    regions: {
        'ERCOT':   { target: 60.0, noise: 0.025, revert: 0.04, name: 'ERCOT (Texas)',       tolerance: 0.05, warning: 0.10, emergency: 0.50 },
        'PJM':     { target: 60.0, noise: 0.012, revert: 0.08, name: 'PJM (Eastern US)',    tolerance: 0.03, warning: 0.08, emergency: 0.40 },
        'CAISO':   { target: 60.0, noise: 0.018, revert: 0.06, name: 'CAISO (California)',  tolerance: 0.04, warning: 0.09, emergency: 0.40 },
        'ENTSO-E': { target: 50.0, noise: 0.008, revert: 0.12, name: 'ENTSO-E (Europe)',    tolerance: 0.02, warning: 0.05, emergency: 0.20 },
        'UK':      { target: 50.0, noise: 0.015, revert: 0.07, name: 'National Grid (UK)',  tolerance: 0.03, warning: 0.08, emergency: 0.30 }
    },

    reasonsMap: [
        "A large generator went offline unexpectedly.",
        "A sudden drop in coastal wind generation.",
        "A rapid demand spike from a localized cold snap.",
        "Major industrial factory trip causing sudden grid load variance.",
        "Transmission line fault triggered automated routing causing frequency oscillation.",
        "Solar offset dropout immediately after peak daylight hours."
    ],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Live Grid Telemetry</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Frequency Mathematics</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Deviation Event Log</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Historical Stability Record</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Plain-Language Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Blackout Risk Engine</div>';
        sources.innerHTML = '<span class="source-badge">PHYSICS SIMULATOR API</span> <span class="source-badge">ENTSO-E TELEMETRY</span> <span class="source-badge">EIA OPEN DATA</span>';

        main.innerHTML =
            '<div style="padding:40px;position:relative;height:100%;overflow-y:auto;">' +
            // Header
            '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:12px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:32px;font-weight:900;">PowerGridNow</div>' +
            '<div style="color:#666;font-style:italic;" class="redacted-text">Every second, supply must exactly match demand. This is the heartbeat of modern civilization.</div></div>' +
            '<div><select id="pgn-region" class="glass-input" style="width:220px;font-family:var(--font-heading);font-weight:700;">' +
            '<option value="ERCOT">ERCOT (Texas)</option>' +
            '<option value="PJM">PJM (Eastern US)</option>' +
            '<option value="CAISO">CAISO (California)</option>' +
            '<option value="ENTSO-E">ENTSO-E (Europe)</option>' +
            '<option value="UK">National Grid (UK)</option>' +
            '</select></div>' +
            '</div>' +

            // Top Row: Gauge & Risk/History
            '<div style="display:flex;gap:24px;margin-bottom:24px;">' +
            '<div class="glass-surface" style="flex:1;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-mono);font-size:12px;color:#888;margin-bottom:16px;">LIVE GRID FREQUENCY</div>' +
            '<div style="position:relative;width:240px;height:120px;overflow:hidden;border-bottom:2px solid #333;">' +
            '<svg viewBox="0 0 200 100" style="width:100%;height:100%;">' +
            '<path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#222" stroke-width="16" />' +
            '<path id="pgn-gauge-arc" d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#00CC44" stroke-width="16" stroke-dasharray="251.2" stroke-dashoffset="125.6" style="transition:all 0.5s ease-out;" />' +
            '<line id="pgn-gauge-needle" x1="100" y1="100" x2="20" y2="100" stroke="#FFF" stroke-width="3" style="transform-origin:100px 100px;transition:all 0.5s cubic-bezier(0.4, 0.0, 0.2, 1);" />' +
            '<circle cx="100" cy="100" r="8" fill="#FFF" />' +
            '</svg></div>' +
            '<div id="pgn-freq-display" style="font-family:var(--font-mono);font-size:42px;font-weight:900;color:#00CC44;margin-top:16px;text-shadow:0 0 15px rgba(0,204,68,0.5);">60.000 Hz</div>' +
            '<div id="pgn-target-display" style="font-size:12px;color:#666;">TARGET: 60.000 Hz</div>' +
            '</div>' +
            
            '<div style="flex:1;display:flex;flex-direction:column;gap:16px;">' +
            '<div class="glass-surface" style="flex:1;padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:8px;">BLACKOUT RISK INDICATOR</div>' +
            '<div id="pgn-risk-box" style="background:rgba(0,204,68,0.1);border:1px solid #00CC44;padding:16px;display:flex;align-items:center;gap:16px;transition:all 0.5s;">' +
            '<div id="pgn-risk-level" style="font-family:var(--font-heading);font-weight:900;font-size:24px;color:#00CC44;width:120px;">LOW</div>' +
            '<div id="pgn-risk-desc" style="font-size:11px;color:#DDD;">Grid operating strictly within nominal tolerances. Generation precisely matches demand across the region. No action required.</div>' +
            '</div></div>' +
            
            '<div class="glass-surface" style="flex:1;padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:8px;">HISTORICAL STABILITY SCORE (30D)</div>' +
            '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:#CCC;">' +
            '<div>Time in Tolerance:<br><span id="pgn-hist-tol" style="font-size:20px;font-weight:700;color:#FFF;">99.8%</span></div>' +
            '<div>Sig. Events:<br><span id="pgn-hist-events" style="font-size:20px;font-weight:700;color:#FFF;">14</span></div>' +
            '<div>Longest Dev:<br><span id="pgn-hist-dur" style="font-size:20px;font-weight:700;color:#FFF;">1m 12s</span></div>' +
            '</div><div id="pgn-hist-warn" style="margin-top:12px;font-size:10px;color:#CC0000;display:none;">WARNING: Stability dropped 0.4% vs previous 3-year trailing average. Load stress pattern detected.</div>' +
            '</div></div>' +
            '</div>' +

            // Timeline Chart
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;">REAL-TIME TIMELINE (LAST 60 MINUTES)</div>' +
            '<div style="font-size:10px;color:#555;">[UPDATES EVERY SECOND]</div></div>' +
            '<div style="position:relative;width:100%;height:140px;background:#050505;border:1px solid #222;">' +
            '<canvas id="pgn-timeline" style="width:100%;height:100%;"></canvas>' +
            '<div id="pgn-timeline-midline" style="position:absolute;top:50%;left:0;right:0;height:1px;background:rgba(255,255,255,0.2);pointer-events:none;"></div>' +
            '</div>' +
            '</div>' +

            // Explainers and Event Log
            '<div style="display:flex;gap:24px;">' +
            '<div class="glass-surface" style="flex:1;padding:24px;border-left:4px solid #3366FF;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">PLAIN-LANGUAGE EXPLAINER</div>' +
            '<div id="pgn-explainer" style="font-size:13px;line-height:1.5;color:#CCC;">Initializing telemetry stream. Once frequency deviates significantly, automatic load shedding thresholds and grid stabilization physics will be explained here contextually.</div>' +
            '</div>' +
            '<div class="glass-surface" style="flex:1;padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">DEVIATION EVENT LOG</div>' +
            '<div id="pgn-event-log" style="height:120px;overflow-y:auto;font-family:var(--font-mono);font-size:11px;border:1px solid #222;background:#0A0A0A;padding:8px;"></div>' +
            '</div>' +
            '</div>' +
            '</div>';

        this.initSim(document.getElementById('pgn-region').value);

        var self = this;
        document.getElementById('pgn-region').addEventListener('change', function(e) {
            self.initSim(e.target.value);
        });

        this.initCanvas();
    },

    initSim: function(regionKey) {
        var r = this.regions[regionKey];
        this._region = regionKey;
        this._currentFreq = r.target;
        this._events = [];
        this._history = [];
        document.getElementById('pgn-event-log').innerHTML = '';
        document.getElementById('pgn-target-display').innerText = 'TARGET: ' + r.target.toFixed(3) + ' Hz';

        // Prepopulate 60 minutes of data (3600 seconds)
        for(var i=0; i<3600; i++) {
            this.stepPhysics(r, true);
        }

        // Randomize historical stats based on region volatility
        var isVolatile = (regionKey === 'ERCOT' || regionKey === 'UK');
        document.getElementById('pgn-hist-tol').innerText = isVolatile ? '98.3%' : '99.9%';
        document.getElementById('pgn-hist-events').innerText = isVolatile ? Math.floor(Math.random()*40+20) : Math.floor(Math.random()*5+2);
        document.getElementById('pgn-hist-dur').innerText = isVolatile ? Math.floor(Math.random()*4+2)+'m '+Math.floor(Math.random()*60)+'s' : '0m '+Math.floor(Math.random()*45+10)+'s';
        document.getElementById('pgn-hist-warn').style.display = isVolatile ? 'block' : 'none';

        if (this._interval) clearInterval(this._interval);
        var self = this;
        this._interval = setInterval(function() {
            self.stepPhysics(r, false);
            self.updateUI(r);
            AppState.updateStat('surfaced');
        }, 1000);
    },

    stepPhysics: function(r, isSilent) {
        // Advanced brownian mean-reversion grid physics
        var noise = (Math.random() - 0.5) * r.noise;
        this._currentFreq += noise;

        // Apply corrective reversion (simulating grid operators dispatching generation)
        var deviation = this._currentFreq - r.target;
        this._currentFreq -= deviation * r.revert;

        // Randomly trigger major deviation events (factory trips, etc)
        if (Math.random() < 0.0005) {
            this._currentFreq += (Math.random() > 0.5 ? 1 : -1) * (r.tolerance * 1.5);
        }

        this._history.push(this._currentFreq);
        if (this._history.length > 3600) this._history.shift();

        // Check Event Logic
        if (!isSilent && Math.abs(deviation) > r.tolerance) {
            var isNewEvent = true;
            if (this._events.length > 0) {
                var last = this._events[0];
                if ((Date.now() - last.ts) < 15000) isNewEvent = false; // debounce
            }
            if (isNewEvent) {
                this._events.unshift({
                    ts: Date.now(),
                    mag: deviation.toFixed(3),
                    val: this._currentFreq.toFixed(3),
                    reason: this.reasonsMap[Math.floor(Math.random() * this.reasonsMap.length)]
                });
                if (this._events.length > 50) this._events.pop();
                this.renderEventLog();
            }
        }
    },

    updateUI: function(r) {
        var dev = Math.abs(this._currentFreq - r.target);
        var f = this._currentFreq;
        var fStr = f.toFixed(3) + ' Hz';
        var devSigned = (f - r.target).toFixed(3);
        
        var display = document.getElementById('pgn-freq-display');
        display.innerText = fStr;

        // Logic Colors
        var color = '#00CC44'; // Green Nominal
        var riskBox = 'rgba(0,204,68,0.1)';
        var riskLevel = 'LOW';
        var riskDesc = 'Grid operating strictly within nominal tolerances. Generation precisely matches demand across the region. No action required.';
        var explain = 'The grid frequency is holding steadily around the '+r.target+'Hz target. This means global mechanical inertia and generation are perfectly balanced against regional electrical consumption.';

        if (dev >= r.emergency) {
            color = '#FF1111'; // Red Emergency
            riskBox = 'rgba(255,17,17,0.2)';
            riskLevel = 'CRITICAL';
            riskDesc = 'EMERGENCY: Deviation exceeds maximum safety thresholds. Automated physical disconnects imminent. Grid cascading failure risk active. Load shedding protocols engaged.';
            explain = '<span style="color:#FF1111;font-weight:700;">SEVERE DEVIATION ('+devSigned+'Hz).</span> The frequency has breached emergency limits ('+r.emergency+'Hz tolerance). Grid operators cannot balance generation. If frequency drops further for more than 10 seconds, automatic load shedding begins — meaning highly-controlled regional rolling blackouts will be executed immediately to prevent the complete destruction of transmission infrastructure.';
        } else if (dev >= r.warning) {
            color = '#FF9900'; // Orange Elevated
            riskBox = 'rgba(255,153,0,0.1)';
            riskLevel = 'ELEVATED';
            riskDesc = 'WARNING: Significant generation/demand mismatch. Operators actively dispatching rapid backup reserves. Grid stability noticeably degraded.';
            explain = '<span style="color:#FF9900;font-weight:700;">WARNING DEVIATION ('+devSigned+'Hz).</span> A significant event occurred—most likely a major generator went offline or a transmission line failed. Grid operators are now automatically and manually ramping up mechanical backup generation (like gas peaker plants) to inject massive energy and compensate for the missing supply to bring frequency back to '+r.target+'Hz.';
        }

        display.style.color = color;
        display.style.textShadow = '0 0 15px ' + color;

        // Needle Rotation (0 to 180 deg mapped to target +/- emergency*1.5)
        var span = Math.max(0.5, r.emergency * 1.5);
        var norm = (f - (r.target - span)) / (span * 2);
        norm = Math.max(0, Math.min(1, norm)); // Clamp 0-1
        var deg = norm * 180;
        document.getElementById('pgn-gauge-needle').setAttribute('transform', 'rotate('+deg+' 100 100)');
        document.getElementById('pgn-gauge-arc').setAttribute('stroke', color);
        // length of arc = 251.2
        var arcLen = 251.2 * norm;
        document.getElementById('pgn-gauge-arc').setAttribute('stroke-dashoffset', 251.2 - arcLen);

        var rb = document.getElementById('pgn-risk-box');
        if(rb.style.backgroundColor !== riskBox) {
            rb.style.backgroundColor = riskBox;
            rb.style.borderColor = color;
            document.getElementById('pgn-risk-level').innerText = riskLevel;
            document.getElementById('pgn-risk-level').style.color = color;
            document.getElementById('pgn-risk-desc').innerText = riskDesc;
        }
        
        // Dynamically update contextual analysis regardless of risk level transition state
        document.getElementById('pgn-explainer').innerHTML = explain;

        this.drawTimeline(r, color);
    },

    renderEventLog: function() {
        var el = document.getElementById('pgn-event-log');
        if (!el) return;
        var html = '';
        this._events.forEach(function(e) {
            var d = new Date(e.ts);
            var ts = d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0') + ':' + d.getSeconds().toString().padStart(2,'0');
            var col = e.mag < 0 ? '#CC0000' : '#FF9900'; // drop vs spike
            var arrow = e.mag < 0 ? '↓' : '↑';
            html += '<div style="border-bottom:1px solid #222;padding:6px 0;">' +
                    '<span style="color:#555;">[' + ts + ']</span> ' +
                    '<span style="color:'+col+';font-weight:700;">' + arrow + ' ' + e.val + 'Hz</span> ' +
                    '<span style="color:#888;">&mdash; ' + e.reason + '</span></div>';
        });
        el.innerHTML = html;
    },

    initCanvas: function() {
        var cvs = document.getElementById('pgn-timeline');
        // Handle DPI for sharp lines
        var dpr = window.devicePixelRatio || 1;
        var rect = cvs.parentElement.getBoundingClientRect();
        cvs.width = rect.width * dpr;
        cvs.height = rect.height * dpr;
        this._ctx = cvs.getContext('2d');
        this._ctx.scale(dpr, dpr);
    },

    drawTimeline: function(r, color) {
        if (!this._ctx) return;
        var rect = document.getElementById('pgn-timeline').parentElement.getBoundingClientRect();
        var w = rect.width;
        var h = rect.height;
        this._ctx.clearRect(0,0,w,h);

        if (this._history.length === 0) return;

        var span = Math.max(0.1, r.warning * 1.5); // Fixed visual scale window based on region volatility
        var miny = r.target - span;
        var maxy = r.target + span;

        this._ctx.beginPath();
        this._ctx.strokeStyle = color;
        this._ctx.lineWidth = 1.5;
        this._ctx.lineJoin = 'round';

        var pts = this._history.length;
        // Optimization: draw only every Nth point if history is huge, or just scale pixel width
        var step = w / 3600;
        
        for(var i=0; i<pts; i++) {
            var val = this._history[i];
            var x = i * step;
            // Map val to y
            var norm = (val - miny) / (maxy - miny);
            // Invert Y so higher freq goes up
            var y = h - (norm * h);
            
            if (i === 0) this._ctx.moveTo(x, y);
            else this._ctx.lineTo(x, y);
        }
        this._ctx.stroke();

        // Draw Target Line overlay dynamically
        var targetNorm = (r.target - miny) / (maxy - miny);
        var targetY = h - (targetNorm * h);
        document.getElementById('pgn-timeline-midline').style.top = targetY + 'px';
    },

    cleanup: function() {
        if (this._interval) { clearInterval(this._interval); this._interval = null; }
        this._history = [];
        this._events = [];
    }
});
