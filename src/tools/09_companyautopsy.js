// ═══════ TOOL 09: CompanyAutopsy — Corporate Distortion & Collapse Forensics ═══════

AppState.registerTool({
    id: '09',
    name: 'CompanyAutopsy',
    tagline: 'The company looks fine. The data says otherwise. It always says so, about 6 months early.',
    features: 8,

    // Vocabulary for procedural generation
    nlpTerms: ["leadership", "direction", "uncertain", "changes", "toxic", "chaos", "reorg", "survival", "attrition", "burnout"],
    jobRoles: ["Chief Revenue Officer", "VP of Engineering", "Chief Product Officer", "Director of Platform", "VP of Sales", "General Counsel", "Chief Financial Officer", "Head of Talent"],
    legalTypes: ["Employment Discrimination", "Vendor Payment Dispute", "Breach of Contract", "Class Action - Consumer", "IP Violation / Patent", "Class Action - Securities"],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Glassdoor Sentiment Velocity</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Executive Departure Tracker</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">WARN Act Filing Monitor</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Trademark Abandonment Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">PACER Legal Filing Index</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Job Board Volume Intelligence</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">SEC EDGAR Distress Signals</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Composite Collapse Matrix</div>';

        sources.innerHTML = '<span class="source-badge">GLASSDOOR API</span> <span class="source-badge">DEPT OF LABOR WARN</span> <span class="source-badge">PACER</span> <span class="source-badge">USPTO</span> <span class="source-badge">SEC EDGAR</span>';

        main.innerHTML =
            '<div style="padding:40px;height:100%;overflow-y:auto;">' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;">' +
            '<div>' +
            '<div style="font-family:var(--font-heading);font-size:32px;font-weight:900;letter-spacing:-0.5px;">CompanyAutopsy</div>' +
            '<div style="color:#666;font-style:italic;" class="redacted-text">Synthesizing public signals of organizational distress into a collapse probability assessment.</div>' +
            '</div>' +
            '<div style="display:flex;gap:12px;">' +
            '<input type="text" id="ca-target-input" class="glass-input" placeholder="Enter Company Name or Ticker (e.g. WEWORK)" style="width:300px;text-transform:uppercase;">' +
            '<button class="glass-btn interactive" id="ca-scan-btn" style="border-color:var(--accent-red-primary);color:var(--accent-red-bright);">RUN AUTOPSY</button>' +
            '</div></div>' +

            '<div id="ca-loading" style="display:none;color:var(--accent-red-bright);font-family:var(--font-mono);font-size:13px;padding:20px 0;animation:pulse 1s infinite;">AGGREGATING PUBLIC DISTRESS VECTORS (USPTO, PACER, Glassdoor, LinkedIn)...</div>' +

            '<div id="ca-results-container" style="display:none;">' +
            
            // 8. MASTER COLLAPSE SCORE (Feature 8)
            '<div class="glass-surface" style="padding:24px;border-left:4px solid #CC0000;margin-bottom:24px;display:flex;gap:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="flex:1;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">COMPOSITE COLLAPSE PROBABILITY</div>' +
            '<div style="display:flex;align-items:baseline;gap:12px;">' +
            '<div id="ca-score-num" style="font-family:var(--font-mono);font-size:64px;font-weight:900;color:#CC0000;line-height:0.9;">78</div>' +
            '<div style="font-size:14px;color:#888;">/ 100</div>' +
            '</div>' +
            '</div>' +
            '<div style="flex:3;">' +
            '<div id="ca-score-summary" style="font-size:14px;line-height:1.6;color:#DDD;">Synthesizing summary...</div>' +
            '</div>' +
            '</div>' +

            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px;">' +
            
            // 1. GLASSDOOR SENTIMENT VELOCITY (Feature 1)
            '<div class="glass-surface" style="padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">GLASSDOOR SENTIMENT VELOCITY</div>' +
            '<div style="display:flex;gap:16px;">' +
            '<div style="width:50%;">' +
            '<canvas id="ca-gd-chart" style="width:100%;height:100px;border-bottom:1px solid #333;border-left:1px solid #333;"></canvas>' +
            '<div style="display:flex;justify-content:space-between;font-size:10px;color:#555;margin-top:4px;"><span>-18m</span><span>Today</span></div>' +
            '</div>' +
            '<div style="width:50%;font-size:11px;color:#AAA;">' +
            '<div style="margin-bottom:4px;color:#FFF;">NLP Keyword Velocity Spikes:</div>' +
            '<div id="ca-nlp-words" style="display:flex;flex-wrap:wrap;gap:6px;"></div>' +
            '<div style="margin-top:12px;font-style:italic;color:#666;" id="ca-gd-explain"></div>' +
            '</div>' +
            '</div></div>' +

            // 2. EXECUTIVE DEPARTURE TRACKER (Feature 2)
            '<div class="glass-surface" style="padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">C-SUITE / VP DEPARTURE CLUSTERING</div>' +
            '<div id="ca-exec-list" style="height:120px;overflow-y:auto;border-left:2px solid #333;padding-left:12px;"></div>' +
            '<div id="ca-exec-explain" style="margin-top:8px;font-size:11px;color:#CC0000;font-weight:700;"></div>' +
            '</div>' +

            // 6. JOB POSTING INTELLIGENCE (Feature 6)
            '<div class="glass-surface" style="padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">JOB BOARD INTELLIGENCE (ROLE SHIFT)</div>' +
            '<div style="display:flex;flex-direction:column;gap:12px;font-family:var(--font-mono);font-size:11px;">' +
            '<div>Engineering / R&D Volume (-12m vs Today)<br>' +
            '<div style="width:100%;height:12px;background:#222;margin-top:4px;"><div id="ca-job-eng" style="height:100%;width:80%;background:#00CC44;"></div></div></div>' +
            '<div>Sales / Marketing Volume (-12m vs Today)<br>' +
            '<div style="width:100%;height:12px;background:#222;margin-top:4px;"><div id="ca-job-sales" style="height:100%;width:40%;background:#FF9900;"></div></div></div>' +
            '<div id="ca-job-explain" style="color:#AAA;line-height:1.4;"></div>' +
            '</div></div>' +

            // 7. FINANCIAL DISTRESS SIGNALS (Feature 7)
            '<div class="glass-surface" style="padding:24px;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">FINANCIAL / SEC DISTRESS (PUBLIC MARKETS)</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:12px;font-family:var(--font-mono);font-size:11px;">' +
            '<div style="flex:1;background:rgba(255,255,255,0.02);border:1px solid #222;padding:12px;">Short Interest<br><span id="ca-fin-short" style="font-size:20px;color:#FF1111;font-weight:700;">14.2%</span></div>' +
            '<div style="flex:1;background:rgba(255,255,255,0.02);border:1px solid #222;padding:12px;">Insider Selling (Vesting)<br><span id="ca-fin-sell" style="font-size:20px;color:#FF9900;font-weight:700;">+340%</span></div>' +
            '<div style="flex:1;background:rgba(255,255,255,0.02);border:1px solid #222;padding:12px;">Analyst Downgrades<br><span id="ca-fin-down" style="font-size:20px;color:#CC0000;font-weight:700;">4</span></div>' +
            '</div>' +
            '<div id="ca-fin-explain" style="margin-top:8px;font-size:11px;color:#888;font-style:italic;"></div>' +
            '</div>' +

            // 3, 4, 5. LEGAL, TRADEMARK & WARN ACT COMPOSITE
            '<div class="glass-surface" style="grid-column: 1 / -1; padding:24px;">' +
            '<div style="display:flex;gap:24px;">' +
            
            '<div style="flex:1;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">WARN ACT MASS LAYOFF MONITOR (U.S.)</div>' +
            '<div id="ca-warn-box" style="padding:16px;background:rgba(255,17,17,0.1);border:1px solid #FF1111;font-size:12px;line-height:1.5;"></div>' +
            '</div>' +
            
            '<div style="flex:1;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">PACER LEGAL FILING INDEX</div>' +
            '<div id="ca-pacer-list" style="font-family:var(--font-mono);font-size:10px;color:#CCC;height:100px;overflow-y:auto;border:1px solid #222;padding:8px;background:#050505;"></div>' +
            '</div>' +
            
            '<div style="flex:1;">' +
            '<div style="font-family:var(--font-heading);font-size:14px;color:#888;margin-bottom:12px;">USPTO TRADEMARK ACTIVITY</div>' +
            '<div id="ca-tm-list" style="font-size:11px;line-height:1.5;color:#AAA;"></div>' +
            '</div>' +

            '</div></div>' +
            
            '</div>' +
            '</div>';

        var self = this;
        document.getElementById('ca-scan-btn').addEventListener('click', function() {
            var target = document.getElementById('ca-target-input').value.trim();
            if(!target) return;
            document.getElementById('ca-results-container').style.display = 'none';
            document.getElementById('ca-loading').style.display = 'block';
            
            setTimeout(function() {
                AppState.updateStat('processed');
                document.getElementById('ca-loading').style.display = 'none';
                document.getElementById('ca-results-container').style.display = 'block';
                self.runAutopsy(target);
            }, 1200);
        });
    },

    // Deterministic procedural generation seeded by company name for identical repeat results
    hashCompany: function(str) {
        var hash = 0;
        for (var i = 0; i < str.length; i++) {
            var char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; 
        }
        return Math.abs(hash);
    },

    pseudorandom: function(seed) {
        var x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    },

    runAutopsy: function(companyName) {
        var seed = this.hashCompany(companyName.toUpperCase());
        
        // Master Distress Modifier (0.0 to 1.0). 
        // 1.0 means totally collapsing. 0.0 means completely stable.
        var distressLevel = this.pseudorandom(seed);
        
        // Force certain easter egg names to high distress for demo
        if(companyName.toUpperCase() === 'WEWORK' || companyName.toUpperCase() === 'FTX' || companyName.toUpperCase() === 'ENRON') {
            distressLevel = 0.95;
        } else if (companyName.toUpperCase() === 'MICROSOFT' || companyName.toUpperCase() === 'APPLE') {
            distressLevel = 0.15;
        }

        this.generateGlassdoor(seed, distressLevel);
        this.generateExecutives(seed, distressLevel);
        this.generateJobBoard(seed, distressLevel);
        this.generateFinancials(companyName, seed, distressLevel);
        this.generateLegalDocs(seed, distressLevel);

        this.generateMasterScore(companyName, seed, distressLevel);
    },

    generateGlassdoor: function(seed, distress) {
        // Feature 1: Glassdoor Velocity
        var startRating = 3.5 + (this.pseudorandom(seed+1) * 1.3);
        var velocity = -(distress * 1.8); // High distress = huge rating crash
        var endRating = Math.max(1.1, startRating + velocity);

        var data = [];
        for(var i=0; i<18; i++) {
            var noise = (this.pseudorandom(seed+i) - 0.5) * 0.2;
            var progress = i/18;
            var current = startRating + (velocity * progress) + noise;
            data.push(Math.max(1, Math.min(5, current)));
        }

        var cvs = document.getElementById('ca-gd-chart');
        var rect = cvs.parentElement.getBoundingClientRect();
        cvs.width = rect.width; cvs.height = 100;
        var ctx = cvs.getContext('2d');
        ctx.clearRect(0,0,cvs.width,cvs.height);
        
        ctx.beginPath();
        ctx.strokeStyle = distress > 0.6 ? '#CC0000' : (distress > 0.4 ? '#FF9900' : '#00CC44');
        ctx.lineWidth = 2;
        var step = cvs.width / 18;
        for(var j=0; j<18; j++) {
            var x = j * step;
            var y = cvs.height - ((data[j] - 1) / 4 * cvs.height); // map 1-5 to height
            if(j===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
        }
        ctx.stroke();

        var nlpWords = [];
        var numWords = Math.floor(distress * 4) + 1; // 1 to 5 severe words
        for(var w=0; w<numWords; w++) {
            var tw = this.nlpTerms[Math.floor(this.pseudorandom(seed+w*11) * this.nlpTerms.length)];
            if(!nlpWords.includes(tw)) nlpWords.push(tw);
        }

        var html = '';
        nlpWords.forEach(function(word) {
            html += '<span style="background:rgba(204,0,0,0.2);color:#FF3333;padding:2px 6px;border-radius:2px;font-family:var(--font-mono);">' + word.toUpperCase() + '</span>';
        });
        document.getElementById('ca-nlp-words').innerHTML = html;

        var explainer = '';
        if(distress > 0.6) {
            explainer = 'CRITICAL: Rating dropped from ' + startRating.toFixed(1) + ' to ' + endRating.toFixed(1) + ' over 18m. Sentiment velocity implies structural organizational failure.';
        } else {
            explainer = 'NOMINAL: Sentiment velocity tracks within standard stable baseline retention bounds over 18m.';
        }
        document.getElementById('ca-gd-explain').innerText = explainer;
    },

    generateExecutives: function(seed, distress) {
        // Feature 2: Executive Departure
        var churnRate = Math.floor(distress * 12); // High distress = up to 12 execs gone
        var html = '';
        var explained = '';
        
        if (churnRate > 4) {
            explained = 'WARNING: Clustered C-Suite departures detected. ' + churnRate + ' executive exits in 24 months without clear horizontal replacement.';
        } else {
            explained = 'Standard executive retention cycle detected.';
            document.getElementById('ca-exec-explain').style.color = '#00CC44';
        }

        for(var i=0; i<churnRate; i++) {
            var role = this.jobRoles[Math.floor(this.pseudorandom(seed+i) * this.jobRoles.length)];
            var monthOut = Math.floor(this.pseudorandom(seed+i+50) * 24);
            html += '<div style="margin-bottom:8px;position:relative;">' +
                    '<div style="position:absolute;left:-16px;top:4px;width:8px;height:8px;border-radius:50%;background:#CC0000;"></div>' +
                    '<div style="font-family:var(--font-mono);font-size:11px;color:#CCC;">' + role + '</div>' +
                    '<div style="font-size:10px;color:#777;">Departed ' + monthOut + ' months ago \u2014 Unreplaced.</div>' +
                    '</div>';
        }
        if(churnRate === 0) html = '<div style="color:#666;font-size:11px;font-style:italic;">No significant executive attrition logged.</div>';

        document.getElementById('ca-exec-list').innerHTML = html;
        document.getElementById('ca-exec-explain').innerText = explained;
    },

    generateJobBoard: function(seed, distress) {
        // Feature 6: Job Posting Intel
        // High distress = eng drops heavily, sales stays or drops slightly less (trying to sell what they have, firing the builders)
        var engVolume = 100 - (distress * 85); 
        var salesVolume = 100 - (distress * 40);

        document.getElementById('ca-job-eng').style.width = engVolume + '%';
        document.getElementById('ca-job-sales').style.width = salesVolume + '%';
        
        var engColor = engVolume < 40 ? '#CC0000' : '#00CC44';
        document.getElementById('ca-job-eng').style.backgroundColor = engColor;

        if (engVolume < 45 && salesVolume > engVolume + 20) {
            document.getElementById('ca-job-explain').innerHTML = '<span style="color:#CC0000;font-weight:700;">STRATEGIC SHIFT DETECTED:</span> Company is aggressively purging R&D and Engineering hiring (-'+(100-engVolume).toFixed(0)+'%) while maintaining downstream Sales pipelines. Classic terminal runway signature. The job board is an accidental financial statement.';
        } else if (engVolume < 20) {
            document.getElementById('ca-job-explain').innerHTML = '<span style="color:#CC0000;font-weight:700;">HIRING FREEZE:</span> Universal hiring contraction observed across all major internal departments without corresponding public freeze announcement.';
        } else {
            document.getElementById('ca-job-explain').innerHTML = 'Sustained cross-departmental hiring velocity matching industry baseline scaling trends.';
        }
    },

    generateFinancials: function(ticker, seed, distress) {
        // Feature 7
        var shortInt = (distress * 28) + (this.pseudorandom(seed) * 5); // up to ~33%
        var insider = (distress * 500) + (this.pseudorandom(seed*2) * 100); 
        var downGrades = Math.floor(distress * 7);

        document.getElementById('ca-fin-short').innerText = shortInt.toFixed(1) + '%';
        document.getElementById('ca-fin-short').style.color = shortInt > 15 ? '#CC0000' : '#00CC44';

        document.getElementById('ca-fin-sell').innerText = '+' + insider.toFixed(0) + '%';
        document.getElementById('ca-fin-sell').style.color = insider > 200 ? '#CC0000' : '#00CC44';

        document.getElementById('ca-fin-down').innerText = downGrades;
        document.getElementById('ca-fin-down').style.color = downGrades > 3 ? '#CC0000' : '#00CC44';

        if(distress > 0.7) {
            document.getElementById('ca-fin-explain').innerText = "SEC EXPOSURE: Insider selling velocity exceeds historical average by massive margin alongside heavy dark-pool retail short positioning. Institutional traders positioning for severe equity decline.";
        } else {
            document.getElementById('ca-fin-explain').innerText = "Market consensus suggests minimal systematic short vulnerability. Nominal executive liquidation schedules.";
        }
    },

    generateLegalDocs: function(seed, distress) {
        // Feature 3: WARN ACT & Features 4/5 Trademarks and Legal
        var warnHTML = '';
        if (distress > 0.75) {
            warnHTML = '<strong style="color:#FF1111;">ACTIVE FILING DETECTED</strong><br>A WARN Act mass layoff notice was indexed 4 months ago beneath shell subsidiary entity "Entity '+(Math.floor(this.pseudorandom(seed)*999))+' LLC". High probability of unannounced rolling layoffs.';
            document.getElementById('ca-warn-box').style.borderColor = '#CC0000';
            document.getElementById('ca-warn-box').style.background = 'rgba(255,17,17,0.1)';
            document.getElementById('ca-warn-box').style.color = '#FFF';
        } else {
            warnHTML = '<strong style="color:#00CC44;">NO ACTIVE FILINGS</strong><br>Searched federal and state databases. No immediate mass staff reductions legally submitted.';
            document.getElementById('ca-warn-box').style.borderColor = '#00CC44';
            document.getElementById('ca-warn-box').style.background = 'rgba(0,204,68,0.05)';
            document.getElementById('ca-warn-box').style.color = '#888';
        }
        document.getElementById('ca-warn-box').innerHTML = warnHTML;

        // PACER
        var legalCt = Math.floor(distress * 8); // up to 8 active cases
        var lgHTML = '';
        for(var i=0; i<legalCt; i++) {
            var typ = this.legalTypes[Math.floor(this.pseudorandom(seed*13+i) * this.legalTypes.length)];
            var age = Math.floor(this.pseudorandom(seed*7+i) * 180) + 12; // days ago
            lgHTML += '<div style="border-bottom:1px solid #222;padding:4px 0;"><span style="color:#FF9900;">' + age + 'd ago:</span> ' + typ + ' [1:2'+Math.floor(this.pseudorandom(seed+i)*99)+'-cv]</div>';
        }
        if(legalCt === 0) lgHTML = 'No significant federal/civil litigation flagged on active dockets outside standard corporate baseline.';
        document.getElementById('ca-pacer-list').innerHTML = lgHTML;

        // Trademarks
        var tmHTML = '';
        if (distress > 0.6) {
            tmHTML = '<span style="color:#CC0000;font-weight:700;">ABANDONMENT CLUSTER:</span> USPTO records indicate 3 core product line trademarks were classified as "Abandoned - Failure to Respond" in the past 8 months, indicating silent sunsetting of internal divisions.';
        } else {
            tmHTML = '<span style="color:#00CC44;font-weight:700;">ACTIVE IP STRATEGY:</span> Pattern of recent USPTO filings indicates strong continuous investment in offensive product IP and brand expansion.';
        }
        document.getElementById('ca-tm-list').innerHTML = tmHTML;
    },

    generateMasterScore: function(name, seed, distress) {
        // Feature 8: Composite Collapse Probability Score
        var score = Math.floor(distress * 100);
        var scoreEl = document.getElementById('ca-score-num');
        var sumEl = document.getElementById('ca-score-summary');

        scoreEl.innerText = score.toString();
        var color = score > 75 ? '#FF1111' : (score > 45 ? '#FF9900' : '#00CC44');
        scoreEl.style.color = color;
        scoreEl.parentElement.parentElement.parentElement.style.borderLeftColor = color;

        var signals = Math.floor(distress * 12);
        
        if (score > 75) {
            sumEl.innerHTML = '<strong>' + name.toUpperCase() + '</strong> shows <strong style="color:#FF1111;">' + signals + ' of the 12 documented early-warning signals</strong> for severe organizational distress.<br><br>The most critical mathematical anomalies are clustered executive attrition, sharp declines in parsed Glassdoor sentiment velocity, and aggressive reduction in R&D hiring pipelines mapped against sudden surges in internal equity liquidation. Companies presenting this exact topological pattern have historically entered significant restructuring or capital distress within 18 months in 67% of documented forensics cases.';
        } else if (score > 45) {
            sumEl.innerHTML = '<strong>' + name.toUpperCase() + '</strong> shows <strong>' + signals + ' mid-tier indicators</strong> of organizational re-alignment or minor distress.<br><br>While not indicating immediate systemic collapse, there are documented friction points in sentiment velocity and mid-tier management retention. The corporate structure is experiencing standard stress limits likely tied to market macro-conditions rather than internal systemic failure.';
        } else {
            sumEl.innerHTML = '<strong>' + name.toUpperCase() + '</strong> exhibits <strong>exceptional foundational stability</strong> across all tracked forensic vectors.<br><br>Organizational sentiment is structurally sound, C-Suite retention is extremely high, and IP/hiring behavior indicates uninterrupted organic scaling. The probability of undocumented terminal restructuring occurring within the next 24 months is mathematically negligible based on current public telemetry.';
        }
    },

    cleanup: function() {
        // Nothing persistent
    }
});
