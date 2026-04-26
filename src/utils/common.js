// Core Utility Definitions for The Mirror Shows More Than Your Face
// Adheres strictly to requirements for Tools 13-23

window.RedactedUtils = {
    DateUtils: {
        weeksBetween: function(date1, date2) {
            const msPerWeek = 1000 * 60 * 60 * 24 * 7;
            return Math.abs(Math.round((date2 - date1) / msPerWeek));
        },
        getAge: function(birthDate, unit = 'years') {
            const now = new Date();
            const diffMs = now - birthDate;
            if (unit === 'years') return diffMs / (1000 * 60 * 60 * 24 * 365.25);
            if (unit === 'days') return diffMs / (1000 * 60 * 60 * 24);
            return diffMs;
        },
        formatDate: function(date, format = 'YYYY-MM-DD') {
            const d = new Date(date);
            let month = '' + (d.getMonth() + 1);
            let day = '' + d.getDate();
            const year = d.getFullYear();
            if (month.length < 2) month = '0' + month;
            if (day.length < 2) day = '0' + day;
            
            if (format === 'YYYY-MM-DD') return [year, month, day].join('-');
            if (format === 'MM/DD/YYYY') return [month, day, year].join('/');
            if (format === 'YYYY-MM') return [year, month].join('-');
            return d.toDateString();
        },
        getDayOfWeek: function(date) {
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            return days[date.getDay()];
        },
        getConceptionDate: function(birthDate) {
            // Subtract exactly 38 weeks (266 days)
            const bDate = new Date(birthDate);
            bDate.setDate(bDate.getDate() - 266);
            return bDate;
        },
        getConceptionDateRange: function(birthDate) {
            // Range 37-40 weeks variance (259 to 280 days before)
            const minD = new Date(birthDate);
            minD.setDate(minD.getDate() - 280);
            const maxD = new Date(birthDate);
            maxD.setDate(maxD.getDate() - 259);
            return { min: minD, max: maxD };
        },
        getSeason: function(date) {
            const month = date.getMonth();
            if (month >= 2 && month <= 4) return 'spring';
            if (month >= 5 && month <= 7) return 'summer';
            if (month >= 8 && month <= 10) return 'fall';
            return 'winter';
        }
    },
    
    NumberUtils: {
        formatWithCommas: function(num) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        formatAbbreviated: function(num) {
            if (num >= 1e9) return (num / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
            if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
            if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
            return num.toString();
        },
        padZero: function(num, length) {
            let s = num.toString();
            while (s.length < length) s = '0' + s;
            return s;
        },
        formatDuration: function(seconds) {
            const h = Math.floor(seconds / 3600);
            const m = Math.floor((seconds % 3600) / 60);
            const s = Math.floor(seconds % 60);
            return [
                this.padZero(h, 2),
                this.padZero(m, 2),
                this.padZero(s, 2)
            ].join(':');
        }
    },
    
    AnimationUtils: {
        fadeIn: function(element, duration = 400) {
            element.style.opacity = 0;
            element.style.display = 'block';
            element.style.transition = `opacity ${duration}ms ease-out`;
            // Trigger reflow
            void element.offsetWidth;
            element.style.opacity = 1;
        },
        fadeOut: function(element, duration = 400) {
            element.style.opacity = 1;
            element.style.transition = `opacity ${duration}ms ease-out`;
            element.style.opacity = 0;
            setTimeout(() => { element.style.display = 'none'; }, duration);
        },
        animateCounter: function(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const current = Math.floor(progress * (end - start) + start);
                element.textContent = window.RedactedUtils.NumberUtils.formatWithCommas(current);
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    element.textContent = window.RedactedUtils.NumberUtils.formatWithCommas(end);
                }
            };
            window.requestAnimationFrame(step);
        },
        staggeredReveal: function(elements, delayPerItem = 100) {
            elements.forEach((el, index) => {
                el.style.opacity = 0;
                el.style.transform = 'translateY(10px)';
                el.style.transition = 'opacity 400ms ease, transform 400ms ease';
                setTimeout(() => {
                    el.style.opacity = 1;
                    el.style.transform = 'translateY(0)';
                }, index * delayPerItem);
            });
        }
    },
    
    StorageUtils: {
        set: function(key, value) {
            try {
                localStorage.setItem(`redacted_${key}`, JSON.stringify(value));
                return true;
            } catch (e) {
                console.warn('Storage disabled/full');
                return false;
            }
        },
        get: function(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(`redacted_${key}`);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.warn('Cannot read storage');
                return defaultValue;
            }
        },
        remove: function(key) {
            try {
                localStorage.removeItem(`redacted_${key}`);
                return true;
            } catch (e) {
                return false;
            }
        },
        exists: function(key) {
            try {
                return localStorage.getItem(`redacted_${key}`) !== null;
            } catch(e) {
                return false;
            }
        }
    },
    
    BrowserSupport: {
        camera: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
        audio: () => !!(window.AudioContext || window.webkitAudioContext),
        localStorage: () => {
            try { localStorage.setItem('t','t'); localStorage.removeItem('t'); return true; }
            catch(e) { return false; }
        },
        fetch: () => !!window.fetch,
        canvas: () => {
            const t = document.createElement('canvas');
            return !!(t.getContext && t.getContext('2d'));
        },
        webgl: () => {
            try {
                const canvas = document.createElement('canvas');
                return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
            } catch(e) { return false; }
        },
        visibility: () => {
            return typeof document.hidden !== 'undefined' || typeof document.webkitHidden !== 'undefined';
        },
        video: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
    },

    ArrayUtils: {
        shuffle: function(arr) {
            const a = arr.slice();
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        }
    },
    
    fetchWithFallback: async function(apiUrl, fallbackData, cacheKey) {
        if (cacheKey) {
            const cached = sessionStorage.getItem(`redacted_cache_${cacheKey}`);
            if (cached) return JSON.parse(cached);
        }
        
        try {
            const response = await window.fetch(apiUrl);
            if (!response.ok) throw new Error('API request failed: ' + response.status);
            const data = await response.json();
            if (cacheKey) {
                try { sessionStorage.setItem(`redacted_cache_${cacheKey}`, JSON.stringify(data)); } catch(e){}
            }
            return data;
        } catch (error) {
            console.warn(`API lookup failed for ${apiUrl}, falling back:`, error);
            return fallbackData; // Ensures tool never breaks
        }
    }
};
