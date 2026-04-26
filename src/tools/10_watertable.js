// ═══════ TOOL 10: WaterTable — Groundwater Intelligence ═══════
AppState.registerTool({
    id: '10',
    name: 'WaterTable',
    tagline: 'The water under your city is disappearing. Here is the proof.',
    features: 5,

    _aquifers: {
        'TX':'High Plains (Ogallala)','KS':'High Plains (Ogallala)','NE':'High Plains (Ogallala)',
        'OK':'High Plains (Ogallala)','CO':'High Plains (Ogallala)','WY':'High Plains (Ogallala)',
        'SD':'High Plains (Ogallala)','NM':'High Plains (Ogallala)',
        'CA':'Central Valley','AZ':'Basin and Range','NV':'Basin and Range',
        'FL':'Floridan','GA':'Floridan','SC':'Floridan','AL':'Floridan',
        'AR':'Mississippi Embayment','MS':'Mississippi Embayment','TN':'Mississippi Embayment',
        'LA':'Gulf Coast','ID':'Snake River Plain',
        'OR':'Pacific Northwest','WA':'Pacific Northwest',
        'MT':'Northern Rocky Mountain',
        'WI':'Cambrian-Ordovician','MN':'Cambrian-Ordovician','IA':'Cambrian-Ordovician','IL':'Cambrian-Ordovician',
        'IN':'Great Lakes Basin','OH':'Great Lakes Basin','MI':'Great Lakes Basin',
        'PA':'Appalachian Plateau','NY':'Appalachian Plateau','WV':'Appalachian Plateau',
        'NJ':'Coastal Plain','DE':'Coastal Plain','MD':'Coastal Plain','VA':'Coastal Plain','NC':'Atlantic Coastal Plain',
        'UT':'Basin and Range','ND':'Glacial Drift',
        'MO':'Ozark Plateau','KY':'Interior Low Plateaus',
        'CT':'New England Crystalline','MA':'New England Crystalline','VT':'New England Crystalline',
        'NH':'New England Crystalline','ME':'New England Crystalline','RI':'New England Crystalline',
        'HI':'Volcanic Island','AK':'Alaska Coastal'
    },

    _aquiferDetails: {
        'High Plains (Ogallala)': { status: 'CRITICAL DECLINE', note: 'One of the world\'s largest aquifers. Depleting 1-3 feet/year in Texas and Kansas. Parts may be dry by 2050. Supports 30% of US irrigated farmland.', riskLevel: 'HIGH' },
        'Central Valley': { status: 'SEVERE OVERDRAFT', note: 'California\'s primary agricultural aquifer. Land subsidence exceeding 1 foot/year in some areas. Mandatory cutbacks under SGMA 2014.', riskLevel: 'HIGH' },
        'Basin and Range': { status: 'DECLINING', note: 'Arid region aquifer system. Recharge extremely slow. Las Vegas, Phoenix, Tucson heavily dependent. Municipal conservation programs active.', riskLevel: 'HIGH' },
        'Floridan': { status: 'STABLE WITH RISKS', note: 'Major US aquifer. Generally well-recharged but vulnerable to saltwater intrusion in coastal areas and sinkhole formation.', riskLevel: 'MEDIUM' },
        'Mississippi Embayment': { status: 'DECLINING', note: 'Memphis Sand aquifer declining due to agricultural and industrial pumping. Some recovery with conservation.', riskLevel: 'MEDIUM' },
        'Gulf Coast': { status: 'DECLINING', note: 'Significant subsidence issues in Houston area. Declining pressures. Industrial and municipal overdraft.', riskLevel: 'MEDIUM' },
        'Snake River Plain': { status: 'STABLE', note: 'Volcanic basalt aquifer. Generally well-recharged from Snake River. Agricultural use significant but sustainable.', riskLevel: 'LOW' },
        'Pacific Northwest': { status: 'STABLE', note: 'Basalt and alluvial aquifers. Generally well-recharged by Pacific precipitation. Localized overdraft possible.', riskLevel: 'LOW' },
        'Cambrian-Ordovician': { status: 'STABLE', note: 'Deep bedrock aquifer in upper Midwest. Slow recharge but moderate use. Water quality concerns with radium.', riskLevel: 'LOW' },
        'Great Lakes Basin': { status: 'STABLE', note: 'Abundant surface and groundwater. Great Lakes Compact protects from diversion. Generally well-recharged.', riskLevel: 'LOW' },
        'Appalachian Plateau': { status: 'STABLE', note: 'Fractured rock aquifers. Low to moderate yields. Generally adequate for domestic supply. Mining contamination risk.', riskLevel: 'LOW' },
        'Coastal Plain': { status: 'STABLE WITH RISKS', note: 'Atlantic Coastal Plain aquifer. Saltwater intrusion risk in coastal communities. Generally adequate inland.', riskLevel: 'MEDIUM' },
        'New England Crystalline': { status: 'STABLE', note: 'Fractured bedrock. Low yields but adequate for domestic use. Well-recharged by precipitation.', riskLevel: 'LOW' }
    },

    _stateNames: {
        'alabama':'AL','alaska':'AK','arizona':'AZ','arkansas':'AR','california':'CA','colorado':'CO',
        'connecticut':'CT','delaware':'DE','florida':'FL','georgia':'GA','hawaii':'HI','idaho':'ID',
        'illinois':'IL','indiana':'IN','iowa':'IA','kansas':'KS','kentucky':'KY','louisiana':'LA',
        'maine':'ME','maryland':'MD','massachusetts':'MA','michigan':'MI','minnesota':'MN','mississippi':'MS',
        'missouri':'MO','montana':'MT','nebraska':'NE','nevada':'NV','new hampshire':'NH','new jersey':'NJ',
        'new mexico':'NM','new york':'NY','north carolina':'NC','north dakota':'ND','ohio':'OH','oklahoma':'OK',
        'oregon':'OR','pennsylvania':'PA','rhode island':'RI','south carolina':'SC','south dakota':'SD',
        'tennessee':'TN','texas':'TX','utah':'UT','vermont':'VT','virginia':'VA','washington':'WA',
        'west virginia':'WV','wisconsin':'WI','wyoming':'WY'
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">City Name Search</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">USGS Groundwater Data</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Aquifer Identification</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Historical Trend Chart</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Personal Impact</div>';
        sources.innerHTML = '<span class="source-badge">USGS NWIS</span> <span class="source-badge">NOMINATIM</span> <span class="source-badge">OPEN-METEO</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">WaterTable</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The water under your city is disappearing. Here is the proof.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input class="glass-input" id="wt-city" placeholder="Enter city name (e.g. Phoenix, AZ)" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="wt-search-btn">CHECK WATER SUPPLY</button></div>' +
            '<div id="wt-results"></div></div>';

        var self = this;
        document.getElementById('wt-search-btn').addEventListener('click', function() {
            var city = document.getElementById('wt-city').value.trim();
            if (city.length < 2) { showModal({ title: 'INVALID', message: 'Enter a city name.', type: 'alert' }); return; }
            self.investigate(city);
        });
    },

    detectState: function(addr) {
        var lower = (addr || '').toLowerCase();
        var abbrevs = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
        for (var name in this._stateNames) {
            if (lower.indexOf(name) !== -1) return this._stateNames[name];
        }
        for (var i = 0; i < abbrevs.length; i++) {
            var re = new RegExp('\\b' + abbrevs[i] + '\\b');
            if (re.test(addr)) return abbrevs[i];
        }
        return '';
    },

    investigate: function(city) {
        var self = this;
        var container = document.getElementById('wt-results');
        container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">GEOCODING: ' + city.toUpperCase() + '...</div>';
        AppState.updateStat('processed');

        fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + encodeURIComponent(city) + '&limit=1&addressdetails=1', {
            headers: { 'User-Agent': 'REDACTED.SO/1.0' }
        }).then(function(r) { return r.json(); }).then(function(geo) {
            if (!geo || geo.length === 0) {
                container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">CITY NOT FOUND</div></div>';
                return;
            }
            var loc = geo[0];
            var lat = parseFloat(loc.lat);
            var lon = parseFloat(loc.lon);
            var displayName = loc.display_name;
            var stateCode = '';

            // Detect state from geocoded result
            if (loc.address) {
                var stMap = { 'Alabama':'AL','Alaska':'AK','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO',
                    'Connecticut':'CT','Delaware':'DE','Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID',
                    'Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS','Kentucky':'KY','Louisiana':'LA',
                    'Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN','Mississippi':'MS',
                    'Missouri':'MO','Montana':'MT','Nebraska':'NE','Nevada':'NV','New Hampshire':'NH','New Jersey':'NJ',
                    'New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK',
                    'Oregon':'OR','Pennsylvania':'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',
                    'Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA','Washington':'WA',
                    'West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY' };
                stateCode = stMap[loc.address.state] || self.detectState(displayName);
            } else {
                stateCode = self.detectState(city);
            }

            // Aquifer identification
            var aquiferName = self._aquifers[stateCode] || 'Unknown Regional Aquifer';
            var aquiferInfo = self._aquiferDetails[aquiferName] || { status: 'DATA UNAVAILABLE', note: 'No detailed information available for this aquifer system.', riskLevel: 'UNKNOWN' };

            container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">QUERYING USGS GROUNDWATER MONITORING...</div>';

            // Fetch USGS groundwater data
            var usgsUrl = 'https://waterservices.usgs.gov/nwis/gwlevels/?format=json&bBox=' +
                (lon - 0.5).toFixed(4) + ',' + (lat - 0.5).toFixed(4) + ',' +
                (lon + 0.5).toFixed(4) + ',' + (lat + 0.5).toFixed(4) +
                '&siteType=GW&startDT=2000-01-01&endDT=' + new Date().toISOString().split('T')[0];

            fetch(usgsUrl).then(function(r) { return r.json(); }).then(function(usgsData) {
                var measurements = [];
                if (usgsData && usgsData.value && usgsData.value.timeSeries) {
                    usgsData.value.timeSeries.forEach(function(ts) {
                        if (ts.values && ts.values[0] && ts.values[0].value) {
                            ts.values[0].value.forEach(function(v) {
                                var depth = parseFloat(v.value);
                                if (!isNaN(depth) && depth > 0 && depth < 2000) {
                                    measurements.push({ date: v.dateTime.split('T')[0], depth: depth });
                                }
                            });
                        }
                    });
                }
                measurements.sort(function(a, b) { return a.date.localeCompare(b.date); });
                self.renderResults(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, measurements);
            }).catch(function() {
                self.renderResults(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, []);
            });

        }).catch(function() {
            container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">GEOCODING FAILED — Network error.</div></div>';
        });
    },

    calculateTrend: function(measurements) {
        if (measurements.length < 2) return { slope: 0, current: 0, first: 0 };
        var n = measurements.length;
        var firstYear = new Date(measurements[0].date).getFullYear();
        var sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
        measurements.forEach(function(m) {
            var x = (new Date(m.date).getFullYear() - firstYear);
            var y = m.depth;
            sumX += x; sumY += y; sumXY += x * y; sumX2 += x * x;
        });
        var slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        if (isNaN(slope) || !isFinite(slope)) slope = 0;
        return {
            slope: slope,
            current: measurements[measurements.length - 1].depth,
            first: measurements[0].depth,
            firstDate: measurements[0].date,
            lastDate: measurements[measurements.length - 1].date
        };
    },

    renderResults: function(container, displayName, lat, lon, stateCode, aquiferName, aquiferInfo, measurements) {
        var self = this;
        var trend = this.calculateTrend(measurements);
        var hasMeasurements = measurements.length > 0;

        var riskColor = aquiferInfo.riskLevel === 'HIGH' ? '#FF1111' : aquiferInfo.riskLevel === 'MEDIUM' ? '#FF8800' : aquiferInfo.riskLevel === 'LOW' ? '#00CC44' : '#888';

        AppState.updateStat('surfaced', measurements.length + 3);

        // Impact assessment
        var impactText = '';
        if (aquiferInfo.riskLevel === 'HIGH') {
            impactText = 'Your area depends on a critically stressed aquifer. This directly affects property values, water costs, and agricultural viability. Municipal water restrictions are likely or already in place.';
        } else if (aquiferInfo.riskLevel === 'MEDIUM') {
            impactText = 'Your aquifer is showing stress but remains viable. Conservation measures may be implemented. Water costs may increase 15-30% over the next decade.';
        } else {
            impactText = 'Your aquifer appears stable. No immediate personal impact expected, but monitoring long-term trends is prudent.';
        }

        container.innerHTML =
            // Location header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">LOCATION</div>' +
            '<div style="font-size:13px;color:#CCC;margin-bottom:8px;">' + displayName + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:#666;">LAT ' + lat.toFixed(4) + ' / LON ' + lon.toFixed(4) + '</div></div>' +

            // Aquifer info
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);">AQUIFER SYSTEM</div>' +
            '<div style="font-family:var(--font-heading);font-size:22px;font-weight:700;margin-top:4px;">' + aquiferName + '</div></div>' +
            '<div style="text-align:right;"><div style="font-family:var(--font-label);font-size:9px;color:#666;">RISK LEVEL</div>' +
            '<div style="font-size:18px;font-weight:700;color:' + riskColor + ';">' + aquiferInfo.riskLevel + '</div></div></div>' +
            '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;border-left:3px solid ' + riskColor + ';margin-bottom:12px;">' +
            '<div style="font-weight:700;color:' + riskColor + ';margin-bottom:4px;">' + aquiferInfo.status + '</div>' +
            '<div style="font-size:13px;color:#AAA;">' + aquiferInfo.note + '</div></div></div>' +

            // USGS data
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">USGS GROUNDWATER MONITORING</div>' +
            (hasMeasurements ?
                '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px;">' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">CURRENT DEPTH</div><div style="font-size:20px;font-weight:700;">' + trend.current.toFixed(1) + ' ft</div></div>' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">TREND</div><div style="font-size:20px;font-weight:700;color:' + (trend.slope > 0.1 ? '#FF1111' : trend.slope < -0.1 ? '#00CC44' : '#FFD700') + ';">' +
                (trend.slope > 0.1 ? '\u2193 Declining' : trend.slope < -0.1 ? '\u2191 Recovering' : '\u2194 Stable') + '</div></div>' +
                '<div style="padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">MEASUREMENTS</div><div style="font-size:20px;font-weight:700;">' + measurements.length + '</div></div></div>' +
                (Math.abs(trend.slope) > 0.05 ? '<div style="font-family:var(--font-mono);font-size:13px;color:#CCC;margin-bottom:8px;">Water table ' + (trend.slope > 0 ? 'declining' : 'recovering') + ' at approximately ' + Math.abs(trend.slope).toFixed(2) + ' feet per year</div>' : '') +
                '<div style="font-size:11px;color:#666;">Data period: ' + trend.firstDate + ' to ' + trend.lastDate + '</div>' +
                '<div id="wt-chart-container" style="margin-top:16px;height:250px;"></div>'
            :
                '<div style="color:#FF8800;margin-bottom:8px;">NO USGS MONITORING STATION FOUND within 50km of this location.</div>' +
                '<div style="font-size:13px;color:#888;">This does not mean there is no groundwater data \u2014 USGS monitoring wells may be located further away. The aquifer context above is based on state-level data.</div>'
            ) + '</div>' +

            // Precipitation
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">PRECIPITATION DATA (Open-Meteo)</div>' +
            '<div id="wt-precip" style="color:#888;">Loading rainfall data...</div></div>' +

            // Personal impact
            '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">PERSONAL IMPACT ASSESSMENT</div>' +
            '<div style="font-size:14px;color:#CCC;line-height:1.6;">' + impactText + '</div>' +
            (trend.slope > 0.5 ? '<div style="margin-top:12px;padding:12px;background:rgba(255,0,0,0.1);border-radius:2px;color:#FF4444;font-weight:700;">At current decline rate (' + trend.slope.toFixed(2) + ' ft/yr), usable groundwater at this location could be compromised within ' + Math.round((100 - trend.current) / trend.slope) + ' years.</div>' : '') +
            '</div>';

        // Render Chart.js graph if we have data
        if (hasMeasurements && window.Chart) {
            setTimeout(function() {
                var chartContainer = document.getElementById('wt-chart-container');
                if (!chartContainer) return;
                var canvas = document.createElement('canvas');
                chartContainer.appendChild(canvas);
                // Sample down if too many points
                var sampled = measurements;
                if (measurements.length > 200) {
                    var step = Math.floor(measurements.length / 200);
                    sampled = measurements.filter(function(m, i) { return i % step === 0; });
                }
                new Chart(canvas, {
                    type: 'line',
                    data: {
                        labels: sampled.map(function(m) { return m.date; }),
                        datasets: [{ label: 'Depth to Water (ft)', data: sampled.map(function(m) { return m.depth; }),
                            borderColor: '#CC0000', backgroundColor: 'rgba(204,0,0,0.1)', fill: true, pointRadius: 1, tension: 0.3 }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false,
                        scales: { y: { reverse: true, grid: { color: '#1A1A1A' }, ticks: { color: '#888' } }, x: { grid: { color: '#1A1A1A' }, ticks: { color: '#888', maxTicksLimit: 10 } } },
                        plugins: { legend: { labels: { color: '#888' } } }
                    }
                });
            }, 300);
        }

        // Fetch precipitation data
        var precipUrl = 'https://archive-api.open-meteo.com/v1/archive?latitude=' + lat + '&longitude=' + lon +
            '&start_date=2020-01-01&end_date=' + new Date().toISOString().split('T')[0] +
            '&daily=precipitation_sum&timezone=auto';
        fetch(precipUrl).then(function(r) { return r.json(); }).then(function(wd) {
            var precipEl = document.getElementById('wt-precip');
            if (!precipEl || !wd.daily) return;
            var dates = wd.daily.time || [];
            var precip = wd.daily.precipitation_sum || [];
            // Annual totals
            var annualTotals = {};
            dates.forEach(function(d, i) {
                var yr = d.substring(0, 4);
                annualTotals[yr] = (annualTotals[yr] || 0) + (precip[i] || 0);
            });
            var years = Object.keys(annualTotals).sort();
            var html = '<div style="display:flex;gap:16px;flex-wrap:wrap;">';
            years.forEach(function(yr) {
                var mm = annualTotals[yr];
                var inches = (mm / 25.4).toFixed(1);
                html += '<div style="padding:8px 12px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
                    '<div style="font-family:var(--font-label);font-size:9px;color:#666;">' + yr + '</div>' +
                    '<div style="font-size:14px;font-weight:700;">' + inches + '"</div></div>';
            });
            html += '</div>';
            var avgMm = years.reduce(function(s, y) { return s + annualTotals[y]; }, 0) / years.length;
            html += '<div style="margin-top:12px;font-size:12px;color:#888;">Average annual precipitation: ' + (avgMm / 25.4).toFixed(1) + ' inches (' + avgMm.toFixed(0) + 'mm)</div>';
            precipEl.innerHTML = html;
        }).catch(function() {
            var precipEl = document.getElementById('wt-precip');
            if (precipEl) precipEl.innerHTML = '<div style="color:#FF8800;">Precipitation data unavailable.</div>';
        });
    },

    cleanup: function() {}
});
