// ═══════ TOOL 04: LinkedInAutopsy — Professional Profile Intelligence ═══════
AppState.registerTool({
    id: '04',
    name: 'LinkedInAutopsy',
    tagline: 'Your LinkedIn profile is a press release you didn\'t know you published.',
    features: 7,

    _employers: {
        'google':{ gd:4.3, rec:87, ceo:92, trend:'declining', note:'Down from 4.5 in 2022' },
        'alphabet':{ gd:4.3, rec:87, ceo:92, trend:'declining', note:'Down from 4.5 in 2022' },
        'amazon':{ gd:3.7, rec:73, ceo:78, trend:'stable', note:'' },
        'microsoft':{ gd:4.4, rec:89, ceo:94, trend:'stable', note:'' },
        'apple':{ gd:4.2, rec:83, ceo:90, trend:'stable', note:'' },
        'meta':{ gd:4.0, rec:78, ceo:80, trend:'declining', note:'Down after 2022 layoffs' },
        'facebook':{ gd:4.0, rec:78, ceo:80, trend:'declining', note:'Same as Meta' },
        'netflix':{ gd:4.1, rec:82, ceo:85, trend:'declining', note:'' },
        'tesla':{ gd:3.5, rec:66, ceo:72, trend:'declining', note:'' },
        'twitter':{ gd:3.4, rec:58, ceo:62, trend:'critical', note:'Post-acquisition restructuring' },
        'x corp':{ gd:3.4, rec:58, ceo:62, trend:'critical', note:'' },
        'uber':{ gd:4.1, rec:81, ceo:84, trend:'stable', note:'' },
        'lyft':{ gd:3.7, rec:71, ceo:75, trend:'declining', note:'' },
        'airbnb':{ gd:4.2, rec:84, ceo:88, trend:'stable', note:'' },
        'salesforce':{ gd:4.3, rec:85, ceo:88, trend:'declining', note:'Down from 4.6' },
        'oracle':{ gd:3.9, rec:74, ceo:70, trend:'stable', note:'' },
        'ibm':{ gd:4.0, rec:76, ceo:79, trend:'stable', note:'' },
        'intel':{ gd:4.0, rec:78, ceo:72, trend:'declining', note:'2023 cost cutting' },
        'nvidia':{ gd:4.5, rec:91, ceo:95, trend:'improving', note:'AI boom beneficiary' },
        'amd':{ gd:4.3, rec:87, ceo:90, trend:'stable', note:'' },
        'goldman sachs':{ gd:3.9, rec:74, ceo:76, trend:'stable', note:'' },
        'jp morgan':{ gd:3.9, rec:73, ceo:78, trend:'stable', note:'' },
        'jpmorgan':{ gd:3.9, rec:73, ceo:78, trend:'stable', note:'' },
        'morgan stanley':{ gd:3.8, rec:72, ceo:74, trend:'stable', note:'' },
        'bank of america':{ gd:3.8, rec:71, ceo:73, trend:'stable', note:'' },
        'citigroup':{ gd:3.7, rec:69, ceo:70, trend:'declining', note:'' },
        'wells fargo':{ gd:3.6, rec:65, ceo:68, trend:'declining', note:'Post-scandal recovery' },
        'deloitte':{ gd:3.9, rec:77, ceo:80, trend:'stable', note:'' },
        'mckinsey':{ gd:4.2, rec:86, ceo:89, trend:'stable', note:'' },
        'bcg':{ gd:4.3, rec:87, ceo:90, trend:'stable', note:'' },
        'bain':{ gd:4.5, rec:91, ceo:93, trend:'stable', note:'Consistently top-rated' },
        'accenture':{ gd:3.9, rec:74, ceo:78, trend:'stable', note:'' },
        'pwc':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'ernst young':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'ey':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'kpmg':{ gd:3.7, rec:72, ceo:74, trend:'stable', note:'' },
        'stripe':{ gd:4.1, rec:83, ceo:85, trend:'declining', note:'Post-2022 layoffs' },
        'shopify':{ gd:3.8, rec:75, ceo:77, trend:'declining', note:'2023 layoffs impact' },
        'snowflake':{ gd:4.1, rec:81, ceo:84, trend:'stable', note:'' },
        'databricks':{ gd:4.4, rec:88, ceo:91, trend:'improving', note:'' },
        'palantir':{ gd:3.7, rec:68, ceo:72, trend:'stable', note:'' },
        'coinbase':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'Crypto winter impact' },
        'robinhood':{ gd:3.3, rec:55, ceo:58, trend:'critical', note:'Post-IPO struggles' },
        'spotify':{ gd:4.0, rec:78, ceo:82, trend:'stable', note:'' },
        'zoom':{ gd:4.0, rec:77, ceo:80, trend:'declining', note:'Post-pandemic normalization' },
        'slack':{ gd:4.2, rec:84, ceo:86, trend:'stable', note:'Now part of Salesforce' },
        'dropbox':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'twilio':{ gd:3.6, rec:68, ceo:72, trend:'declining', note:'2023 restructuring' },
        'atlassian':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'hubspot':{ gd:4.4, rec:88, ceo:91, trend:'stable', note:'' },
        'doordash':{ gd:3.6, rec:64, ceo:68, trend:'stable', note:'' },
        'instacart':{ gd:3.4, rec:60, ceo:63, trend:'declining', note:'' },
        'snap':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'' },
        'snapchat':{ gd:3.5, rec:62, ceo:65, trend:'declining', note:'' },
        'pinterest':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'reddit':{ gd:3.9, rec:76, ceo:78, trend:'stable', note:'' },
        'linkedin':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'Part of Microsoft' },
        'cisco':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'vmware':{ gd:3.8, rec:74, ceo:76, trend:'declining', note:'Broadcom acquisition uncertainty' },
        'broadcom':{ gd:3.7, rec:70, ceo:72, trend:'stable', note:'' },
        'qualcomm':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'adobe':{ gd:4.3, rec:86, ceo:89, trend:'stable', note:'' },
        'intuit':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'servicenow':{ gd:4.2, rec:83, ceo:86, trend:'stable', note:'' },
        'workday':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'paypal':{ gd:3.6, rec:67, ceo:70, trend:'declining', note:'2023 leadership change' },
        'square':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'Now Block Inc' },
        'block':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'plaid':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'disney':{ gd:3.8, rec:72, ceo:74, trend:'declining', note:'Restructuring era' },
        'warner bros':{ gd:3.2, rec:54, ceo:55, trend:'critical', note:'Post-merger turmoil' },
        'comcast':{ gd:3.5, rec:64, ceo:67, trend:'stable', note:'' },
        'att':{ gd:3.4, rec:61, ceo:63, trend:'declining', note:'' },
        'verizon':{ gd:3.6, rec:66, ceo:69, trend:'stable', note:'' },
        't-mobile':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'walmart':{ gd:3.3, rec:57, ceo:68, trend:'stable', note:'' },
        'target':{ gd:3.5, rec:63, ceo:70, trend:'stable', note:'' },
        'costco':{ gd:3.9, rec:79, ceo:84, trend:'stable', note:'Consistently high employee satisfaction' },
        'home depot':{ gd:3.6, rec:66, ceo:72, trend:'stable', note:'' },
        'lowes':{ gd:3.4, rec:61, ceo:66, trend:'stable', note:'' },
        'starbucks':{ gd:3.6, rec:65, ceo:68, trend:'declining', note:'Union activity impact' },
        'mcdonalds':{ gd:3.5, rec:63, ceo:72, trend:'stable', note:'' },
        'johnson johnson':{ gd:4.0, rec:78, ceo:81, trend:'stable', note:'' },
        'pfizer':{ gd:3.9, rec:76, ceo:78, trend:'declining', note:'Post-COVID normalization' },
        'unitedhealth':{ gd:3.7, rec:69, ceo:73, trend:'stable', note:'' },
        'cvs':{ gd:3.2, rec:54, ceo:60, trend:'declining', note:'' },
        'walgreens':{ gd:3.1, rec:50, ceo:52, trend:'critical', note:'Store closures' },
        'boeing':{ gd:3.6, rec:64, ceo:62, trend:'declining', note:'Safety crisis' },
        'lockheed martin':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'raytheon':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'general motors':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'ford':{ gd:3.7, rec:70, ceo:73, trend:'stable', note:'' },
        'general electric':{ gd:3.8, rec:73, ceo:75, trend:'improving', note:'Post-split restructuring' },
        'ge':{ gd:3.8, rec:73, ceo:75, trend:'improving', note:'' },
        'siemens':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'honeywell':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        '3m':{ gd:3.7, rec:70, ceo:72, trend:'declining', note:'Litigation concerns' },
        'procter gamble':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'pg':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'unilever':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'coca cola':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'pepsico':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'nike':{ gd:3.9, rec:76, ceo:78, trend:'declining', note:'Market share pressure' },
        'adidas':{ gd:3.7, rec:71, ceo:74, trend:'recovering', note:'' },
        'samsung':{ gd:3.6, rec:66, ceo:68, trend:'stable', note:'' },
        'sony':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'toyota':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'mercedes':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'bmw':{ gd:4.0, rec:79, ceo:81, trend:'stable', note:'' },
        'openai':{ gd:3.7, rec:72, ceo:75, trend:'declining', note:'High turnover reports in 2024' },
        'anthropic':{ gd:4.1, rec:83, ceo:86, trend:'improving', note:'AI industry growth' },
        'figma':{ gd:4.3, rec:87, ceo:89, trend:'stable', note:'' },
        'notion':{ gd:4.1, rec:83, ceo:85, trend:'stable', note:'' },
        'vercel':{ gd:4.0, rec:79, ceo:82, trend:'stable', note:'' },
        'hashicorp':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'elastic':{ gd:3.9, rec:76, ceo:78, trend:'stable', note:'' },
        'confluent':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'cloudflare':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'crowdstrike':{ gd:4.0, rec:78, ceo:81, trend:'stable', note:'' },
        'palo alto':{ gd:4.0, rec:78, ceo:80, trend:'stable', note:'' },
        'zscaler':{ gd:3.8, rec:73, ceo:75, trend:'stable', note:'' },
        'okta':{ gd:3.6, rec:67, ceo:70, trend:'declining', note:'Security breach impact' },
        'twitch':{ gd:3.5, rec:63, ceo:65, trend:'declining', note:'Layoffs and creator exodus' },
        'epic games':{ gd:3.6, rec:66, ceo:69, trend:'declining', note:'2023 layoffs' },
        'ea':{ gd:3.5, rec:63, ceo:66, trend:'stable', note:'' },
        'activision':{ gd:3.4, rec:60, ceo:63, trend:'stable', note:'Now part of Microsoft' },
        'riot games':{ gd:3.7, rec:70, ceo:73, trend:'declining', note:'' },
        'bytedance':{ gd:3.5, rec:64, ceo:67, trend:'stable', note:'' },
        'tiktok':{ gd:3.5, rec:64, ceo:67, trend:'declining', note:'Regulatory uncertainty' },
        'visa':{ gd:4.1, rec:82, ceo:85, trend:'stable', note:'' },
        'mastercard':{ gd:4.2, rec:84, ceo:87, trend:'stable', note:'' },
        'american express':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'amex':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'capital one':{ gd:3.8, rec:74, ceo:77, trend:'stable', note:'' },
        'blackrock':{ gd:3.9, rec:75, ceo:78, trend:'stable', note:'' },
        'fidelity':{ gd:3.9, rec:76, ceo:79, trend:'stable', note:'' },
        'charles schwab':{ gd:3.8, rec:74, ceo:76, trend:'stable', note:'' },
        'citadel':{ gd:3.5, rec:63, ceo:66, trend:'stable', note:'High comp but intense culture' },
        'jane street':{ gd:4.4, rec:89, ceo:91, trend:'stable', note:'' },
        'two sigma':{ gd:4.1, rec:83, ceo:85, trend:'stable', note:'' },
        'dell':{ gd:3.7, rec:69, ceo:72, trend:'stable', note:'' },
        'hp':{ gd:3.6, rec:66, ceo:68, trend:'stable', note:'' },
        'sap':{ gd:4.1, rec:82, ceo:84, trend:'stable', note:'' },
        'uber eats':{ gd:3.4, rec:58, ceo:62, trend:'stable', note:'' },
        'grubhub':{ gd:3.2, rec:52, ceo:55, trend:'critical', note:'Market share loss' },
        'peloton':{ gd:3.2, rec:50, ceo:52, trend:'critical', note:'Post-pandemic collapse' },
        'wework':{ gd:3.0, rec:42, ceo:40, trend:'critical', note:'Bankruptcy filed' },
        'zillow':{ gd:4.0, rec:79, ceo:81, trend:'stable', note:'' },
        'redfin':{ gd:3.5, rec:63, ceo:66, trend:'declining', note:'Housing market downturn' },
        'wayfair':{ gd:3.2, rec:52, ceo:55, trend:'declining', note:'Ongoing losses' }
    },

    matchEmployer: function(text) {
        var lower = text.toLowerCase();
        var bestMatch = null;
        var bestScore = 0;
        var self = this;
        Object.keys(this._employers).forEach(function(key) {
            if (lower.indexOf(key) !== -1 && key.length > bestScore) {
                bestScore = key.length;
                bestMatch = key;
            }
        });
        return bestMatch ? { key: bestMatch, data: this._employers[bestMatch] } : null;
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Profile Text Parsing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Salary Estimation</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Job Search Probability</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Linguistic Stress Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Endorsement Patterns</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Glassdoor Sentiment</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Health Signal Detection</div>';
        sources.innerHTML = '<span class="source-badge">TEXT ANALYSIS</span> <span class="source-badge">EMBEDDED GLASSDOOR DB</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">LinkedInAutopsy</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Your career anxiety is public data.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;margin-bottom:12px;">PASTE LINKEDIN PROFILE TEXT BELOW</div>' +
            '<textarea class="glass-input" id="li-text" rows="8" style="resize:vertical;font-size:13px;" placeholder="Copy the entire LinkedIn profile page text and paste here..."></textarea>' +
            '<button class="glass-btn interactive" id="li-analyze-btn">PERFORM AUTOPSY</button></div>' +
            '<div id="li-results"></div></div>';

        var self = this;
        document.getElementById('li-analyze-btn').addEventListener('click', function() {
            var text = document.getElementById('li-text').value;
            if (text.length < 50) { showModal({ title: 'INSUFFICIENT DATA', message: 'Paste more profile text for analysis.', type: 'alert' }); return; }
            AppState.updateStat('processed');
            self.performAutopsy(text);
        });
    },

    performAutopsy: function(text) {
        var self = this;
        var lower = text.toLowerCase();

        // Job search probability
        var searchSignals = 0;
        var searchIndicators = ['open to work', 'seeking', 'looking for', 'available for', 'exploring opportunities', 'open to new', 'in transition', 'freelance', 'consultant'];
        searchIndicators.forEach(function(s) { if (lower.indexOf(s) !== -1) searchSignals++; });
        var recentActivity = (lower.indexOf('posted') !== -1 || lower.indexOf('shared') !== -1 || lower.indexOf('commented') !== -1) ? 1 : 0;
        var jobSearchProb = Math.min(95, searchSignals * 25 + recentActivity * 10 + 15);

        // Linguistic stress
        var stressWords = ['passionate', 'driven', 'results-oriented', 'synergy', 'leverage', 'dynamic', 'rockstar', 'ninja', 'guru', 'hustler', 'disruptor', 'thought leader', 'visionary', 'game-changer'];
        var stressCount = 0;
        stressWords.forEach(function(w) { if (lower.indexOf(w) !== -1) stressCount++; });
        var stressLevel = stressCount > 3 ? 'HIGH' : stressCount > 1 ? 'MODERATE' : 'LOW';

        // Salary estimation
        var seniorityKeywords = { 'ceo': 250000, 'cto': 220000, 'cfo': 220000, 'coo': 210000, 'chief': 200000, 'vp': 200000, 'vice president': 200000, 'director': 170000, 'principal': 160000, 'staff': 155000, 'senior': 130000, 'lead': 125000, 'manager': 110000, 'engineer': 95000, 'developer': 90000, 'designer': 85000, 'analyst': 75000, 'coordinator': 55000, 'associate': 65000, 'intern': 35000, 'entry': 45000 };
        var estimatedSalary = 70000;
        Object.keys(seniorityKeywords).forEach(function(k) { if (lower.indexOf(k) !== -1) estimatedSalary = Math.max(estimatedSalary, seniorityKeywords[k]); });

        // Tech premium
        var techWords = ['software', 'machine learning', 'ai', 'data science', 'cloud', 'devops', 'blockchain', 'cybersecurity'];
        var hasTech = techWords.some(function(w) { return lower.indexOf(w) !== -1; });
        if (hasTech) estimatedSalary = Math.round(estimatedSalary * 1.15);

        // Location premium
        if (lower.indexOf('san francisco') !== -1 || lower.indexOf('new york') !== -1 || lower.indexOf('seattle') !== -1) estimatedSalary = Math.round(estimatedSalary * 1.1);

        // Endorsement pattern analysis
        var transferableSkills = ['leadership', 'communication', 'problem solving', 'project management', 'strategy', 'analytics', 'public speaking', 'team building', 'negotiation', 'critical thinking'];
        var companySkills = ['salesforce', 'aws', 'azure', 'kubernetes', 'terraform', 'jira', 'tableau', 'sap', 'oracle', 'react', 'angular', 'python', 'java', 'sql'];
        var transferable = 0, companySpecific = 0;
        transferableSkills.forEach(function(s) { if (lower.indexOf(s) !== -1) transferable++; });
        companySkills.forEach(function(s) { if (lower.indexOf(s) !== -1) companySpecific++; });
        var skillRatio = transferable > 0 ? (transferable / (transferable + companySpecific) * 100).toFixed(0) : 50;

        // Health signals
        var healthSignals = [];
        if (lower.indexOf('purpose') !== -1 || lower.indexOf('meaningful') !== -1) healthSignals.push('Purpose language detected \u2014 possible career dissatisfaction');
        if (lower.indexOf('gap') !== -1 || lower.match(/20\d\d\s*-\s*20\d\d/)) healthSignals.push('Possible employment gap detected');
        if (lower.indexOf('wellness') !== -1 || lower.indexOf('mental health') !== -1 || lower.indexOf('burnout') !== -1) healthSignals.push('Wellness/burnout language present');
        if (lower.indexOf('sabbatical') !== -1 || lower.indexOf('career break') !== -1) healthSignals.push('Career break mentioned');
        if (lower.indexOf('pivot') !== -1 || lower.indexOf('career change') !== -1) healthSignals.push('Career pivot language \u2014 potential dissatisfaction with current field');
        if (stressCount > 4) healthSignals.push('Excessive buzzword usage (' + stressCount + ' detected) \u2014 overcompensation indicator');

        // Tenure stability
        var positions = (text.match(/\d{4}\s*[-\u2013]\s*(present|\d{4})/gi) || []).length;
        var tenureNote = positions > 5 ? 'Multiple positions detected (' + positions + ') \u2014 potential job hopper signal' :
                         positions > 2 ? positions + ' career positions detected \u2014 moderate tenure history' :
                         'Limited position history visible';

        // Glassdoor employer match
        var employerMatch = self.matchEmployer(text);

        AppState.updateStat('surfaced', 20);

        var container = document.getElementById('li-results');

        // Build Glassdoor section
        var glassdoorHtml = '';
        if (employerMatch) {
            var e = employerMatch.data;
            var trendColor = e.trend === 'critical' ? '#FF1111' : e.trend === 'declining' ? '#FF8800' : e.trend === 'improving' ? '#00CC44' : '#888';
            glassdoorHtml =
                '<div style="font-size:11px;color:#FF8800;margin-bottom:12px;padding:4px 8px;display:inline-block;border:1px solid rgba(255,136,0,0.3);border-radius:2px;">EMBEDDED DATA \u2014 NOT REAL-TIME</div>' +
                '<div style="font-size:13px;color:#888;margin-bottom:12px;">Matched employer: <strong style="color:#FFF;">' + employerMatch.key.toUpperCase() + '</strong></div>' +
                '<div style="display:flex;gap:16px;margin-bottom:12px;">' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">OVERALL RATING</div><div style="font-size:20px;font-weight:700;">' + e.gd.toFixed(1) + '</div></div>' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">RECOMMEND</div><div style="font-size:20px;font-weight:700;">' + e.rec + '%</div></div>' +
                '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
                '<div style="font-family:var(--font-label);font-size:9px;color:#666;">CEO APPROVAL</div><div style="font-size:20px;font-weight:700;">' + e.ceo + '%</div></div></div>' +
                '<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:12px;color:#888;">Trend:</span> <span style="color:' + trendColor + ';font-weight:700;font-size:13px;">' + e.trend.toUpperCase() + '</span></div>' +
                (e.note ? '<div style="font-size:12px;color:#666;margin-top:4px;">' + e.note + '</div>' : '');
        } else {
            glassdoorHtml =
                '<div style="color:#888;margin-bottom:12px;">No employer match found in embedded database (' + Object.keys(self._employers).length + ' companies indexed).</div>' +
                '<a href="https://www.glassdoor.com/Search/results.htm?keyword=' + encodeURIComponent(text.split('\n')[0] || 'company') + '" target="_blank" class="glass-btn interactive" style="display:inline-block;">SEARCH GLASSDOOR MANUALLY \u2192</a>';
        }

        container.innerHTML =
            // Main scorecard
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:18px;font-weight:700;margin-bottom:16px;">AUTOPSY RESULTS</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:' + (jobSearchProb > 60 ? '#FF1111' : '#FF8800') + ';">' + jobSearchProb + '%</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">JOB SEARCH PROBABILITY</div></div>' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:#00CC44;">$' + (estimatedSalary / 1000).toFixed(0) + 'K</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">ESTIMATED SALARY</div></div>' +
            '<div style="padding:16px;background:rgba(255,255,255,0.02);border-radius:2px;text-align:center;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:900;color:' + (stressLevel === 'HIGH' ? '#FF1111' : '#FF8800') + ';">' + stressLevel + '</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">LINGUISTIC STRESS</div></div></div></div>' +

            // Endorsement pattern
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">ENDORSEMENT PATTERN ANALYSIS</div>' +
            '<div style="display:flex;gap:24px;align-items:center;">' +
            '<div style="flex-grow:1;height:8px;background:#1A1A1A;border-radius:2px;position:relative;">' +
            '<div style="width:' + skillRatio + '%;height:100%;background:linear-gradient(90deg, #00CC44, #FF8800);border-radius:2px;"></div></div>' +
            '<div style="font-family:var(--font-mono);font-size:14px;">' + skillRatio + '% transferable</div></div>' +
            '<div style="margin-top:12px;font-size:13px;color:#888;">' + (parseInt(skillRatio) > 60 ? 'High transferable skill ratio \u2014 this person can move industries easily.' : 'Company-specific skill bias \u2014 may have difficulty transitioning to new sectors.') + '</div></div>' +

            // Tenure
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">TENURE ANALYSIS</div>' +
            '<div style="font-size:13px;color:#CCC;">' + tenureNote + '</div></div>' +

            // Glassdoor
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">COMPANY SENTIMENT (GLASSDOOR)</div>' +
            glassdoorHtml + '</div>' +

            // Health signals
            (healthSignals.length > 0 ?
                '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.4);background:rgba(204,0,0,0.05);">' +
                '<div class="glass-caustic"></div>' +
                '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">HEALTH SIGNAL DETECTION</div>' +
                healthSignals.map(function(s) { return '<div style="padding:6px 0;border-bottom:1px solid rgba(204,0,0,0.2);color:#DDD;font-size:13px;">\u26A0 ' + s + '</div>'; }).join('') + '</div>'
            : '');
    },

    cleanup: function() {}
});
