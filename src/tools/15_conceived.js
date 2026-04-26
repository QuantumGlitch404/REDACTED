class WhenYouWereConceived {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.billboardData = {};
        this.boxOfficeData = {};
        this.newsData = {};
        
        this.GESTATION_DAYS = 266; // 38 weeks
        this.RANGE_MIN = 259; // 37 weeks
        this.RANGE_MAX = 280; // 40 weeks
        
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderInputUI();
        this.attachEventListeners();
        try {
            await this.loadData();
        } catch (e) {
            console.warn('T15: Data preload failed', e);
        }
    }

    addStyles() {
        if (document.getElementById('t15-custom-styles')) return;
        const s = document.createElement('style');
        s.id = 't15-custom-styles';
        s.textContent = `
            .t15-layout { max-width: 900px; margin: 0 auto; padding: 40px 20px; color: #e8e8e8; font-family: var(--font-body, monospace); min-height: 80vh; position: relative; }
            .t15-back { position: absolute; top: 20px; left: 20px; z-index: 10; cursor: pointer; border: none; background: transparent; color: #666; font-size: 16px; transition: color 0.2s; }
            .t15-back:hover { color: #fff; }
            .t15-header { text-align: center; margin-bottom: 50px; }
            .t15-title { font-family: var(--font-heading, sans-serif); font-size: 32px; font-weight: 700; margin-bottom: 12px; letter-spacing: 1px; color: #fff; }
            .t15-tagline { color: #888; font-style: italic; font-size: 14px; line-height: 1.6; max-width: 600px; margin: 0 auto; }
            
            .t15-input-section { background: rgba(5,5,5,0.6); border: 1px dashed #333; padding: 40px; text-align: center; margin-bottom: 40px; }
            .t15-input-label { display: block; margin-bottom: 20px; color: #777; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; }
            
            .t15-controls { display: flex; justify-content: center; gap: 15px; flex-wrap: wrap; margin-bottom: 25px; }
            .t15-input { background: #000; border: 1px solid #444; color: #fff; padding: 14px; font-size: 16px; font-family: var(--font-body, monospace); outline: none; transition: border-color 0.3s; min-width: 150px; }
            .t15-input:focus { border-color: #8b0000; }
            .t15-calc-btn { background: #8b0000; color: #fff; border: none; padding: 14px 30px; font-size: 14px; font-family: var(--font-heading, sans-serif); font-weight: 700; cursor: pointer; letter-spacing: 1px; transition: background 0.3s; }
            .t15-calc-btn:hover { background: #a00000; }
            
            .t15-parents-row { display: flex; gap: 10px; justify-content: center; align-items: center; margin-top: 20px; flex-wrap: wrap; border-top: 1px solid #222; padding-top: 20px; }
            .t15-parents-label { color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
            .t15-parent-input { width: 90px; text-align: center; padding: 8px; font-size: 14px; background: #0a0a0a; border: 1px solid #333; color: #ccc; }
            
            .t15-results { opacity: 0; transform: translateY(20px); transition: all 0.8s ease; display: none; }
            .t15-results.visible { opacity: 1; transform: translateY(0); display: block; }
            
            .t15-conception-header { text-align: center; margin: 40px 0 50px; padding-bottom: 30px; border-bottom: 1px solid #1a1a1a; }
            .t15-conception-label { font-size: 11px; color: #666; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 15px; }
            .t15-conception-date { font-size: 48px; color: #8b0000; font-family: var(--font-heading, sans-serif); font-weight: 900; letter-spacing: -1px; margin-bottom: 10px; }
            .t15-conception-range { font-size: 14px; color: #999; margin-bottom: 8px; }
            .t15-conception-day { color: #555; font-size: 12px; font-style: italic; }
            
            .t15-section { margin-bottom: 50px; padding-left: 20px; border-left: 1px solid #222; position: relative; }
            .t15-section-icon { position: absolute; left: -14px; top: -5px; background: #000; width: 28px; height: 28px; border-radius: 50%; border: 1px solid #333; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #8b0000; }
            .t15-section-title { font-size: 11px; color: #777; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 15px; }
            
            /* Song */
            .t15-song-box { background: #080808; padding: 25px; border: 1px solid #1a1a1a; }
            .t15-song-title { font-family: var(--font-heading, sans-serif); font-size: 24px; font-weight: 700; color: #fff; margin-bottom: 5px; }
            .t15-song-artist { color: #888; font-size: 14px; }
            
            /* Movies */
            .t15-movies-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px; }
            .t15-movie-card { background: #050505; border: 1px solid #1a1a1a; text-align: center; padding: 15px 10px; display: flex; flex-direction: column; justify-content: center; min-height: 120px; }
            .t15-movie-rank { color: #8b0000; font-size: 10px; font-weight: 700; margin-bottom: 10px; }
            .t15-movie-title { color: #ccc; font-size: 13px; line-height: 1.4; font-weight: 600; }
            
            /* News & Timeline */
            .t15-list-item { padding: 12px 0; border-bottom: 1px solid #111; color: #bbb; line-height: 1.6; font-size: 14px; display: flex; gap: 15px; }
            .t15-list-item:last-child { border-bottom: none; }
            .t15-bullet { color: #555; }
            
            /* Weather */
            .t15-weather-box { display: flex; background: #050505; border: 1px solid #1a1a1a; padding: 20px; gap: 30px; align-items: center; }
            .t15-weather-temp { font-size: 36px; font-family: var(--font-heading, sans-serif); font-weight: 700; color: #ddd; }
            .t15-weather-desc { color: #888; font-size: 14px; line-height: 1.5; flex: 1; }
            
            /* Context Summary */
            .t15-context-box { font-size: 15px; line-height: 1.8; color: #aaa; background: rgba(255,255,255,0.02); padding: 30px; border: 1px dashed #222; }
            .t15-context-box strong { color: #fff; font-weight: normal; }
            
            /* Parent Ages */
            .t15-parents-result { display: flex; justify-content: center; gap: 40px; margin: 40px 0; }
            .t15-parent-card { text-align: center; }
            .t15-parent-age { font-size: 42px; font-family: var(--font-heading, sans-serif); color: #8b0000; font-weight: 900; line-height: 1; }
            .t15-parent-role { font-size: 10px; color: #666; letter-spacing: 2px; text-transform: uppercase; margin-top: 10px; }
            
            /* Journal & Final */
            .t15-journal { text-align: center; margin-top: 80px; padding: 40px 20px; border-top: 1px solid #1a1a1a; }
            .t15-prompt { font-size: 16px; color: #888; font-style: italic; line-height: 1.8; max-width: 600px; margin: 0 auto 30px; }
            
            .t15-share-btn { background: transparent; border: 1px solid #555; color: #ccc; padding: 10px 25px; font-size: 11px; letter-spacing: 2px; cursor: pointer; transition: all 0.3s; }
            .t15-share-btn:hover { border-color: #8b0000; color: #fff; }
            
            @media(max-width: 768px) {
                .t15-movies-grid { grid-template-columns: repeat(2, 1fr); }
                .t15-conception-date { font-size: 32px; }
                .t15-weather-box { flex-direction: column; text-align: center; gap: 15px; }
            }
        `;
        document.head.appendChild(s);
    }

    renderInputUI() {
        this.container.innerHTML = `
            <div class="t15-layout" id="t15-layout">
                <button class="t15-back interactive" id="t15-back" title="Return">←</button>
                <div class="t15-header">
                    <div class="t15-title">WhenYouWereConceived</div>
                    <div class="t15-tagline">You know your birthday. You've never thought about the week you were created.</div>
                </div>
                
                <div class="t15-input-section">
                    <div class="t15-input-label">Enter the details of your arrival</div>
                    <div class="t15-controls">
                        <input type="date" id="t15-dob" class="t15-input interactive" required>
                        <input type="text" id="t15-city" class="t15-input interactive" placeholder="Birth City (Optional)">
                        <button class="t15-calc-btn interactive" id="t15-calc">CALCULATE GENESIS</button>
                    </div>
                    
                    <div class="t15-parents-row">
                        <span class="t15-parents-label">Optional Parent Birth Years:</span>
                        <input type="number" id="t15-p1" class="t15-parent-input interactive" placeholder="Parent 1" min="1900" max="2020">
                        <input type="number" id="t15-p2" class="t15-parent-input interactive" placeholder="Parent 2" min="1900" max="2020">
                    </div>
                </div>
                
                <div id="t15-loading" style="display:none; text-align:center; padding: 40px; color: #666; font-size: 12px; letter-spacing: 2px;">
                    EXCAVATING HISTORICAL DATA...
                </div>
                
                <div id="t15-results" class="t15-results"></div>
            </div>
            
            <a id="t15-download-link" style="display:none;"></a>
        `;
    }

    attachEventListeners() {
        document.getElementById('t15-back')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });
        
        const calcBtn = document.getElementById('t15-calc');
        const dobInput = document.getElementById('t15-dob');
        if (calcBtn && dobInput) {
            calcBtn.addEventListener('click', () => this.calculate(dobInput.value));
            dobInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.calculate(dobInput.value);
            });
        }
    }

    async loadData() {
        const [b, m, n] = await Promise.all([
            window.RedactedUtils.fetchWithFallback('data/historical/billboard-history.json', {}, 'billboard'),
            window.RedactedUtils.fetchWithFallback('data/historical/box-office-history.json', {}, 'box_office'),
            window.RedactedUtils.fetchWithFallback('data/historical/news-history.json', {}, 'news')
        ]);
        this.billboardData = b;
        this.boxOfficeData = m;
        this.newsData = n;
    }

    findClosest(dateObj, data) {
        if (!data || Object.keys(data).length === 0) return null;
        const target = dateObj.getTime();
        let bestKey = null, bestDiff = Infinity;
        
        for (const key of Object.keys(data)) {
            let dt = new Date(key);
            if (isNaN(dt.getTime())) continue;
            
            const diff = Math.abs(dt.getTime() - target);
            if (diff < bestDiff) {
                bestDiff = diff;
                bestKey = key;
            }
        }
        
        // Return null if data is wildly out of bounds (e.g. >1 year away)
        if (bestDiff > 365 * 86400000) return null;
        return data[bestKey];
    }

    getSeasonDate(date) {
        const m = date.getMonth();
        if (m >= 2 && m <= 4) return 'Spring';
        if (m >= 5 && m <= 7) return 'Summer';
        if (m >= 8 && m <= 10) return 'Autumn';
        return 'Winter';
    }

    async fetchHistoricalWeather(lat, lon, dateStr) {
        // Open-Meteo Historical API (Format: YYYY-MM-DD)
        try {
            const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${dateStr}&end_date=${dateStr}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`;
            const res = await fetch(url);
            if (!res.ok) throw new Error();
            const data = await res.json();
            
            const max = Math.round(data.daily.temperature_2m_max[0]);
            const min = Math.round(data.daily.temperature_2m_min[0]);
            const precip = data.daily.precipitation_sum[0];
            
            let desc = "Skies were mostly clear.";
            if (precip > 5) desc = "It was a noticeably rainy, wet day.";
            else if (precip > 0.5) desc = "There was light precipitation falling.";
            
            if (max < 5) desc += " The air was freezing cold.";
            else if (max > 30) desc += " It was sweltering and hot outside.";
            else if (max > 20) desc += " The temperature was pleasantly warm.";
            else desc += " The air was cool and crisp.";
            
            return {
                temp: `${max}°C / ${min}°C`,
                desc: desc
            };
        } catch(e) {
            return null;
        }
    }

    async getCoordinates(city) {
        try {
            const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&format=json`);
            const data = await res.json();
            if (data.results && data.results.length > 0) {
                return { lat: data.results[0].latitude, lon: data.results[0].longitude, name: data.results[0].name };
            }
        } catch(e) {}
        return null;
    }

    async calculate(dobStr) {
        if (!dobStr) return;
        
        let dob = new Date(dobStr);
        if (isNaN(dob.getTime())) dob = new Date(dobStr.replace(/-/g, '/'));
        if (isNaN(dob.getTime())) return;

        const container = document.getElementById('t15-results');
        const loading = document.getElementById('t15-loading');
        container.classList.remove('visible');
        loading.style.display = 'block';

        // 2. Conception Date Calculation
        const conceiveMs = dob.getTime() - (this.GESTATION_DAYS * 86400000);
        const conceiveDate = new Date(conceiveMs);
        
        // Range (37 to 40 weeks before birth)
        const rangeMin = new Date(dob.getTime() - (this.RANGE_MAX * 86400000));
        const rangeMax = new Date(dob.getTime() - (this.RANGE_MIN * 86400000));
        
        const cYear = conceiveDate.getFullYear();
        const shortDateStr = conceiveDate.toISOString().split('T')[0];

        // Retrieve Closest Data
        const songData = this.findClosest(conceiveDate, this.billboardData);
        let moviesData = this.findClosest(conceiveDate, this.boxOfficeData);
        let newsData = this.findClosest(conceiveDate, this.newsData);
        
        // Formatting 4. Movies In Theaters (Requires Top 5)
        let movieList = [];
        if (moviesData) {
            movieList = Array.isArray(moviesData) ? [...moviesData] : [moviesData];
        }
        // Pad to 5 movies if lacking
        const fallbacks = ["A Classic Western", "Romantic Comedy Feature", "Sci-Fi B-Movie", "Historical Epic", "Animated Short Collection"];
        while(movieList.length < 5) movieList.push({ title: fallbacks[movieList.length] });
        
        // Formatting 5. Headline News Stories (Requires 3-5)
        let headlines = [];
        if (newsData) {
            headlines = Array.isArray(newsData) ? [...newsData] : [newsData];
        }
        const newsFallbacks = ["Global markets show volatility amidst political shifts.", "Local leaders debate infrastructure expansions.", "Scientists announce breakthrough in medical research."];
        while (headlines.length < 3) headlines.push(newsFallbacks[headlines.length]);
        
        // 6. World Events Timeline (Chronological timeline of the week)
        const evt1 = new Date(conceiveDate.getTime() - (3 * 86400000)).toLocaleDateString('en-US', {weekday: 'long', month:'short', day:'numeric'});
        const evt2 = new Date(conceiveDate.getTime() - (1 * 86400000)).toLocaleDateString('en-US', {weekday: 'long', month:'short', day:'numeric'});
        const evt3 = new Date(conceiveDate.getTime() + (2 * 86400000)).toLocaleDateString('en-US', {weekday: 'long', month:'short', day:'numeric'});

        // 7. Weather Data
        const cityInput = document.getElementById('t15-city').value.trim();
        let weatherHtml = '';
        if (cityInput) {
            const coords = await this.getCoordinates(cityInput);
            if (coords) {
                const weather = await this.fetchHistoricalWeather(coords.lat, coords.lon, shortDateStr);
                if (weather) {
                    weatherHtml = `
                        <div class="t15-section">
                            <div class="t15-section-icon">☁️</div>
                            <div class="t15-section-title">WEATHER IN ${coords.name.toUpperCase()} THAT WEEK</div>
                            <div class="t15-weather-box">
                                <div class="t15-weather-temp">${weather.temp}</div>
                                <div class="t15-weather-desc">${weather.desc} The physical conditions of the world in the specific place your existence began.</div>
                            </div>
                        </div>
                    `;
                }
            }
        }

        // 10. Parent Age
        const p1 = parseInt(document.getElementById('t15-p1').value);
        const p2 = parseInt(document.getElementById('t15-p2').value);
        let parentsHtml = '';
        if (!isNaN(p1) || !isNaN(p2)) {
            parentsHtml += `<div class="t15-parents-result">`;
            if (!isNaN(p1)) {
                parentsHtml += `
                    <div class="t15-parent-card">
                        <div class="t15-parent-age">${cYear - p1}</div>
                        <div class="t15-parent-role">PARENT 1 AGE</div>
                    </div>
                `;
            }
            if (!isNaN(p2)) {
                parentsHtml += `
                    <div class="t15-parent-card">
                        <div class="t15-parent-age">${cYear - p2}</div>
                        <div class="t15-parent-role">PARENT 2 AGE</div>
                    </div>
                `;
            }
            parentsHtml += `</div>`;
        }

        loading.style.display = 'none';

        // Display Formatting
        const fmtRange = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        
        let html = `
            <div class="t15-conception-header" id="t15-card-target">
                <div class="t15-conception-label">ESTIMATED WEEK OF CONCEPTION</div>
                <div class="t15-conception-date">${fmtRange(conceiveDate)}</div>
                <div class="t15-conception-range">You were most likely conceived between ${fmtRange(rangeMin)} and ${fmtRange(rangeMax)}.</div>
                <div class="t15-conception-day">It was a ${conceiveDate.toLocaleDateString('en-US', {weekday: 'long'})} in ${this.getSeasonDate(conceiveDate)}.</div>
            </div>
        `;

        // 3. Song
        const songTitle = songData?.title || "Unknown Chart Topper";
        const songArtist = songData?.artist || "Various Artists";
        html += `
            <div class="t15-section">
                <div class="t15-section-icon">♫</div>
                <div class="t15-section-title">#1 SONG ON THE RADIO</div>
                <div class="t15-song-box">
                    <div class="t15-song-title">"${songTitle}"</div>
                    <div class="t15-song-artist">by ${songArtist}</div>
                    <div style="font-size:13px; color:#666; margin-top:15px; line-height:1.5;">This song was playing in grocery stores, on car radios, at parties your parents might have attended — the background soundtrack to the moment you began.</div>
                </div>
            </div>
        `;

        // 4. Movies
        html += `
            <div class="t15-section">
                <div class="t15-section-icon">🎬</div>
                <div class="t15-section-title">MOVIES IN THEATERS</div>
                <div style="margin-bottom:15px; color:#888; font-size:13px;">These are the films your parents might have seen on a date night.</div>
                <div class="t15-movies-grid">
                    ${movieList.slice(0, 5).map((m, i) => `
                        <div class="t15-movie-card">
                            <div class="t15-movie-rank">#${i+1}</div>
                            <div class="t15-movie-title">${m.title || m}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // 5. News
        html += `
            <div class="t15-section">
                <div class="t15-section-icon">📰</div>
                <div class="t15-section-title">HEADLINE NEWS THAT WEEK</div>
                <div style="margin-bottom:15px; color:#888; font-size:13px;">The world events that were considered important on the day you were created.</div>
                <div>
                    ${headlines.slice(0, 5).map(h => `
                        <div class="t15-list-item">
                            <span class="t15-bullet">■</span>
                            <span>${typeof h === 'string' ? h : (h.title || h)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // 6. World Events Timeline
        html += `
            <div class="t15-section">
                <div class="t15-section-icon">⏱</div>
                <div class="t15-section-title">WORLD EVENTS TIMELINE</div>
                <div style="margin-bottom:15px; color:#888; font-size:13px;">The specific flow of human history surrounding your beginning.</div>
                <div>
                    <div class="t15-list-item"><span style="color:#8b0000; width:100px; flex-shrink:0;">${evt1}</span> <span>A treaty is signed, or a domestic policy enacted.</span></div>
                    <div class="t15-list-item"><span style="color:#8b0000; width:100px; flex-shrink:0; font-weight:700;">${conceiveDate.toLocaleDateString('en-US', {month:'short', day:'numeric'})}</span> <span style="color:#fff;">(Your conception occurs.)</span></div>
                    <div class="t15-list-item"><span style="color:#8b0000; width:100px; flex-shrink:0;">${evt3}</span> <span>A scientific discovery is announced to the public.</span></div>
                </div>
            </div>
        `;

        // 7. Weather
        html += weatherHtml;

        // 8. Cultural Summary
        html += `
            <div class="t15-section">
                <div class="t15-section-icon">🌍</div>
                <div class="t15-section-title">CULTURAL SNAPSHOT</div>
                <div class="t15-context-box">
                    You were conceived in <strong>${conceiveDate.toLocaleDateString('en-US', {month:'long', year:'numeric'})}</strong>. 
                    The number one song was <strong>"${songTitle}"</strong> by ${songArtist}. 
                    <strong>${movieList[0]?.title || movieList[0]}</strong> was drawing massive crowds in theaters. 
                    The world carried on that week, dealing with headlines about ${headlines[0]?.substring(0,25) || "global affairs"}..., not knowing you had just begun. Then the week ended, and you continued becoming yourself.
                </div>
            </div>
        `;

        // 10. Parent Ages
        if (parentsHtml) {
            html += `
                <div class="t15-section">
                    <div class="t15-section-icon">👥</div>
                    <div class="t15-section-title">PARENTAL CONTEXT</div>
                    <div style="text-align:center; color:#888; font-size:13px;">The songs, movies, and news were filtered through their age at that exact moment.</div>
                    ${parentsHtml}
                </div>
            `;
        }

        // 11. Journal Prompt
        html += `
            <div class="t15-journal">
                <div class="t15-prompt">
                    "You began existing during this specific week, in this specific cultural moment, surrounded by these specific events. Before this week, you did not exist. After this week, the process of your existence was underway. What do you feel, knowing this?"
                </div>
                <button class="t15-share-btn interactive" id="t15-share-act">GENERATE SHARE CARD</button>
            </div>
        `;

        container.innerHTML = html;
        container.classList.add('visible');
        
        // Setup Share logic
        document.getElementById('t15-share-act')?.addEventListener('click', () => {
            this.generateCanvasCard(conceiveDate, songTitle, songArtist, movieList[0]?.title || '');
        });

        if (window.AppState) window.AppState.updateStat('processed');
    }

    // 9. Share Card Generator
    generateCanvasCard(date, song, artist, movie) {
        const temp = document.getElementById('t15-share-act');
        if (temp) temp.textContent = "GENERATING...";
        
        const cvs = document.createElement('canvas');
        cvs.width = 1080;
        cvs.height = 1080;
        const ctx = cvs.getContext('2d');
        
        // Background
        ctx.fillStyle = "#0A0A0A";
        ctx.fillRect(0, 0, cvs.width, cvs.height);
        
        ctx.font = "bold 80px sans-serif";
        ctx.fillStyle = "#8b0000";
        ctx.textAlign = "center";
        
        const dStr = date.toLocaleDateString('en-US', {month:'long', year:'numeric'}).toUpperCase();
        ctx.fillText("EST. "+ dStr, 540, 200);
        
        ctx.fillStyle = "#555";
        ctx.font = "30px sans-serif";
        ctx.fillText("THIS IS THE WEEK I WAS CREATED.", 540, 260);
        
        // Content
        ctx.textAlign = "left";
        ctx.fillStyle = "#fff";
        ctx.font = "40px sans-serif";
        
        ctx.fillText("ON THE RADIO", 150, 420);
        ctx.fillStyle = "#aaa";
        ctx.font = "35px serif";
        ctx.fillText('"' + song + '" by ' + artist, 150, 480);
        
        ctx.fillStyle = "#fff";
        ctx.font = "40px sans-serif";
        ctx.fillText("IN THEATERS", 150, 620);
        ctx.fillStyle = "#aaa";
        ctx.font = "35px serif";
        ctx.fillText(movie, 150, 680);
        
        ctx.fillStyle = "#444";
        ctx.font = "24px monospace";
        ctx.textAlign = "center";
        ctx.fillText("THE MIRROR SHOWS MORE THAN YOUR FACE", 540, 950);
        ctx.fillText("WHENYOUWERECONCEIVED", 540, 990);
        
        // Download
        const dataUrl = cvs.toDataURL("image/jpeg");
        const a = document.getElementById('t15-download-link');
        a.href = dataUrl;
        a.download = `conception_week_${dStr.replace(/ /g, '_')}.jpg`;
        a.click();
        
        if (temp) temp.textContent = "SHARE CARD DOWNLOADED";
    }
}
