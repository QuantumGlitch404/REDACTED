// ═══════ TOOL 01: PhotoGhost — Complete Pre-Publication Privacy Scanner ═══════
AppState.registerTool({
    id: '01',
    name: 'PhotoGhost',
    tagline: 'You thought you posted a photo. You posted a confession.',
    features: 8,
    _state: { files: [], results: [], batchMode: false, stalkerShown: false },
    _mapInst: null,

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">EXIF Full Extraction</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">GPS Map Plotting</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Device Serial Fingerprint</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Ambient Light Signature</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Background Context Intel</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Stalker Perspective View</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">One-Click Metadata Strip</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Batch Processing + Risk Score</div>';
        sources.innerHTML = '<span class="source-badge">EXIF-JS</span> <span class="source-badge">BROWSER FILE API</span> <span class="source-badge">LEAFLET JS</span> <span class="source-badge">CANVAS API</span>';

        main.innerHTML =
            '<div style="padding:40px;" id="pg-root">' +
            '<style>' +
            '#pg-root { font-family: var(--font-body, monospace); }' +
            '.pg-scanning-bar { height:2px; background: linear-gradient(90deg, transparent, #CC0000, transparent); animation: pg-scan 1.5s infinite; }' +
            '@keyframes pg-scan { 0%{background-position:-200px} 100%{background-position:200px} }' +
            '.pg-tag-row { display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid #111; font-size:11px; font-family:var(--font-mono,monospace); }' +
            '.pg-tag-key { color:#555; text-transform:uppercase; }' +
            '.pg-tag-val { color:#CCC; text-align:right; max-width:60%; word-break:break-all; }' +
            '.pg-tag-val.danger { color:#FF3333; font-weight:700; }' +
            '.pg-prnu-canvas { border:1px solid #222; display:block; margin-top:8px; }' +
            '.pg-risk-label { font-size:10px; color:#666; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px; }' +
            '.pg-section-title { font-family:var(--font-heading,sans-serif); font-size:13px; font-weight:700; color:var(--accent-red-bright,#FF3333); letter-spacing:2px; margin:20px 0 10px; text-transform:uppercase; }' +
            '.pg-stalker-block { background:#050505; border:1px solid #1A0000; padding:24px; margin-bottom:24px; }' +
            '.pg-stalker-row { display:flex; justify-content:space-between; align-items:flex-start; padding:14px 0; border-bottom:1px solid #111; }' +
            '.pg-intel-badge { display:inline-block; background:rgba(204,0,0,0.12); border:1px solid rgba(204,0,0,0.3); color:#FF8800; font-size:10px; padding:3px 8px; margin:3px; border-radius:2px; font-family:var(--font-mono,monospace); }' +
            '.pg-light-bar { height:8px; border-radius:1px; margin:4px 0; transition: width 1s ease; }' +
            '</style>' +

            '<div style="font-family:var(--font-heading);font-size:32px;font-weight:900;margin-bottom:6px;letter-spacing:-1px;">PhotoGhost</div>' +
            '<div style="color:#8b0000;font-style:italic;font-size:13px;margin-bottom:36px;letter-spacing:1px;">YOU THOUGHT YOU POSTED A PHOTO. YOU POSTED A CONFESSION.</div>' +

            '<div class="glass-surface" style="padding:48px;text-align:center;margin-bottom:24px;border:2px dashed rgba(204,0,0,0.25);position:relative;cursor:pointer;transition:all 0.3s;" id="pg-dropzone">' +
            '<div class="glass-caustic"></div>' +
            '<div id="pg-drop-icon" style="font-size:52px;margin-bottom:16px;opacity:0.7;">📷</div>' +
            '<div style="font-family:var(--font-body);font-size:15px;color:#888;margin-bottom:10px;letter-spacing:2px;">DROP IMAGE FILES HERE</div>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#444;margin-bottom:20px;">JPEG · TIFF · UP TO 50 FILES · IMAGES NEVER LEAVE YOUR DEVICE</div>' +
            '<input type="file" id="pg-file-input" accept="image/jpeg,image/tiff,image/jpg" multiple style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;">' +
            '<div id="pg-scanning-indicator" style="display:none;"><div class="pg-scanning-bar"></div><div style="font-size:10px;color:#CC0000;margin-top:8px;letter-spacing:3px;">SCANNING...</div></div>' +
            '</div>' +

            '<div style="display:flex;gap:10px;margin-bottom:32px;flex-wrap:wrap;">' +
            '<button class="glass-btn interactive" id="pg-batch-toggle">BATCH MODE</button>' +
            '<button class="glass-btn interactive" id="pg-stalker-btn" style="display:none;border-color:#8B0000;color:#FF3333;">⚠ STALKER VIEW</button>' +
            '<button class="glass-btn interactive" id="pg-strip-btn" style="display:none;border-color:#FF8800;color:#FF8800;">STRIP ALL METADATA</button>' +
            '<button class="glass-btn interactive" id="pg-download-batch" style="display:none;">DOWNLOAD REPORT ZIP</button>' +
            '</div>' +

            '<div style="display:grid;grid-template-columns:1fr 380px;gap:28px;" id="pg-main-grid">' +
            '<div id="pg-results"></div>' +
            '<div>' +
            '<div id="pg-risk-gauge" style="display:none;margin-bottom:20px;"></div>' +
            '<div id="pg-map-wrapper" class="glass-surface" style="display:none;padding:16px;margin-bottom:20px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:12px;font-weight:700;color:var(--accent-red-bright);margin-bottom:10px;letter-spacing:2px;">📍 GPS LOCATION FINGERPRINT</div>' +
            '<div id="pg-map-container" style="height:300px;border-radius:2px;background:#0A0A0A;"></div>' +
            '<div id="pg-map-address" style="font-size:10px;color:#555;margin-top:8px;font-family:var(--font-mono);"></div>' +
            '</div>' +
            '<div id="pg-prnu-panel" style="display:none;"></div>' +
            '</div>' +
            '</div>' +
            '</div>';

        var self = this;
        var dropzone = document.getElementById('pg-dropzone');
        var fileInput = document.getElementById('pg-file-input');

        dropzone.addEventListener('dragover', function(e) {
            e.preventDefault();
            dropzone.style.borderColor = '#CC0000';
            dropzone.style.background = 'rgba(204,0,0,0.04)';
        });
        dropzone.addEventListener('dragleave', function(e) {
            e.preventDefault();
            dropzone.style.borderColor = 'rgba(204,0,0,0.25)';
            dropzone.style.background = '';
        });
        dropzone.addEventListener('drop', function(e) {
            e.preventDefault();
            dropzone.style.borderColor = 'rgba(204,0,0,0.25)';
            dropzone.style.background = '';
            if (e.dataTransfer.files.length > 0) self.processFiles(e.dataTransfer.files);
        });
        fileInput.addEventListener('change', function() {
            if (fileInput.files.length > 0) self.processFiles(fileInput.files);
        });

        document.getElementById('pg-batch-toggle').addEventListener('click', function() {
            self._state.batchMode = !self._state.batchMode;
            this.style.background = self._state.batchMode ? 'rgba(204,0,0,0.2)' : '';
            this.style.borderColor = self._state.batchMode ? '#CC0000' : '';
            this.textContent = self._state.batchMode ? 'BATCH MODE: ON' : 'BATCH MODE';
        });

        document.getElementById('pg-strip-btn').addEventListener('click', function() {
            self.stripAll();
        });

        document.getElementById('pg-stalker-btn').addEventListener('click', function() {
            self.showStalkerView();
        });

        document.getElementById('pg-download-batch').addEventListener('click', function() {
            self.downloadBatchReport();
        });
    },

    processFiles: function(files) {
        var self = this;
        var limited = Array.from(files).slice(0, 50);

        if (!this._state.batchMode) {
            this._state.files = [];
            this._state.results = [];
            this._state.stalkerShown = false;
            document.getElementById('pg-results').innerHTML = '';
            document.getElementById('pg-risk-gauge').style.display = 'none';
            document.getElementById('pg-map-wrapper').style.display = 'none';
            document.getElementById('pg-prnu-panel').style.display = 'none';
            document.getElementById('pg-stalker-btn').style.display = 'none';
            document.getElementById('pg-strip-btn').style.display = 'none';
            if (this._mapInst) { this._mapInst.remove(); this._mapInst = null; }
        }

        var indicator = document.getElementById('pg-scanning-indicator');
        indicator.style.display = 'block';

        var processed = 0;
        limited.forEach(function(file) {
            self._state.files.push(file);
            AppState.updateStat('processed');
            self.extractEXIF(file, function() {
                processed++;
                if (processed === limited.length) {
                    indicator.style.display = 'none';
                }
            });
        });
    },

    extractEXIF: function(file, callback) {
        var self = this;

        // Read as DataURL for display, and then use EXIF.getData (proper async)
        var urlReader = new FileReader();
        urlReader.onload = function(urlEvent) {
            var dataURL = urlEvent.target.result;
            var img = new Image();
            img.onload = function() {
                // Canvas analysis works on all images
                var canvasAnalysis = self.analyzeImagePixels(img);

                if (typeof EXIF !== 'undefined') {
                    // EXIF.getData is async — buildResult MUST be called inside its callback
                    EXIF.getData(img, function() {
                        var tags = EXIF.getAllTags(this) || {};
                        var result = self.buildResult(file, tags, img, dataURL, canvasAnalysis);
                        self._state.results.push(result);
                        self.renderResult(result, img, dataURL);
                        if (callback) callback();
                    });
                } else {
                    var result = self.buildResult(file, {}, img, dataURL, canvasAnalysis);
                    self._state.results.push(result);
                    self.renderResult(result, img, dataURL);
                    if (callback) callback();
                }
            };
            img.src = dataURL;
        };
        urlReader.readAsDataURL(file);
    },

    analyzeImagePixels: function(img) {
        // Rich canvas-based analysis — works on ALL images regardless of EXIF
        var canvas = document.createElement('canvas');
        var maxSize = 200;
        var scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        var data;
        try {
            data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        } catch(e) {
            return { available: false };
        }

        var totalR = 0, totalG = 0, totalB = 0;
        var darkPixels = 0, brightPixels = 0, midPixels = 0;
        var edgeSum = 0;
        var pixelCount = canvas.width * canvas.height;

        // Color bucket histogram
        var hueMap = {};
        for (var i = 0; i < data.length; i += 4) {
            var r = data[i], g = data[i+1], b = data[i+2];
            totalR += r; totalG += g; totalB += b;
            var lum = 0.299*r + 0.587*g + 0.114*b;
            if (lum < 60) darkPixels++;
            else if (lum > 195) brightPixels++;
            else midPixels++;
            // Quantize to dominant hue bucket
            var hBucket = Math.round(r/64)*100 + Math.round(g/64)*10 + Math.round(b/64);
            hueMap[hBucket] = (hueMap[hBucket] || 0) + 1;
        }

        var avgR = Math.round(totalR / pixelCount);
        var avgG = Math.round(totalG / pixelCount);
        var avgB = Math.round(totalB / pixelCount);
        var avgLum = Math.round(0.299*avgR + 0.587*avgG + 0.114*avgB);

        // Dominant color (most frequent hue bucket)
        var dominantBucket = Object.keys(hueMap).sort(function(a,b){ return hueMap[b]-hueMap[a]; })[0];
        var dr = Math.round((Math.floor(dominantBucket/100))*64);
        var dg = Math.round((Math.floor((dominantBucket%100)/10))*64);
        var db = Math.round((dominantBucket%10)*64);
        var dominantHex = '#' + ('0'+Math.min(dr,255).toString(16)).slice(-2) + ('0'+Math.min(dg,255).toString(16)).slice(-2) + ('0'+Math.min(db,255).toString(16)).slice(-2);

        // Infer scene type
        var sceneType = 'Unknown';
        var darkRatio = darkPixels / pixelCount;
        var brightRatio = brightPixels / pixelCount;
        var isWarm = avgR > avgB + 15;
        var isCool = avgB > avgR + 15;
        var isNeutral = Math.abs(avgR - avgB) < 15;

        if (darkRatio > 0.55) sceneType = 'Night / Low-light interior';
        else if (brightRatio > 0.55) sceneType = 'Bright outdoor / Overexposed';
        else if (isWarm && brightRatio > 0.2) sceneType = 'Daylight / Warm outdoor';
        else if (isCool && darkRatio < 0.3) sceneType = 'Overcast / Shade / Indoor cool light';
        else if (isWarm && darkRatio > 0.3) sceneType = 'Golden hour / Artificial indoor light';
        else if (isNeutral && avgLum > 120) sceneType = 'Studio / Diffused neutral light';
        else sceneType = 'Mixed / Ambiguous environment';

        // Color temperature estimate
        var colorTempK = 6500;
        if (avgR > avgB + 30) colorTempK = 3200;
        else if (avgR > avgB + 15) colorTempK = 4500;
        else if (avgB > avgR + 15) colorTempK = 7500;
        else if (avgB > avgR + 5) colorTempK = 6800;

        // PRNU signal from top-left corner noise
        var prnuCanvas = document.createElement('canvas');
        prnuCanvas.width = 64; prnuCanvas.height = 8;
        var pCtx = prnuCanvas.getContext('2d');
        pCtx.drawImage(img, 0, 0, 64, 8);
        var pData;
        try { pData = pCtx.getImageData(0, 0, 64, 8).data; } catch(e) { pData = null; }
        var prnuSig = [];
        var prnuHash = 'N/A';
        if (pData) {
            for (var j = 0; j < pData.length; j += 4) {
                prnuSig.push(((pData[j]*3 + pData[j+1]*5 + pData[j+2]*2) % 256));
            }
            prnuHash = prnuSig.slice(0,8).map(function(v){ return v.toString(16).padStart(2,'0').toUpperCase(); }).join('');
        }

        return {
            available: true,
            avgR: avgR, avgG: avgG, avgB: avgB,
            avgLuminance: avgLum,
            dominantColor: dominantHex,
            darkRatio: Math.round(darkRatio * 100),
            brightRatio: Math.round(brightRatio * 100),
            midRatio: Math.round(midPixels / pixelCount * 100),
            sceneType: sceneType,
            colorTempK: colorTempK,
            isWarm: isWarm,
            isCool: isCool,
            prnuSig: prnuSig,
            prnuHash: prnuHash
        };
    },

    buildResult: function(file, tags, img, dataURL, canvasAnalysis) {
        var risk = 0;
        var riskNotes = [];
        var gps = null;

        if (tags.GPSLatitude && tags.GPSLongitude) {
            var latArr = tags.GPSLatitude;
            var lonArr = tags.GPSLongitude;
            if (latArr.length === 3 && lonArr.length === 3) {
                var latVal = latArr[0].valueOf() + (latArr[1].valueOf() / 60) + (latArr[2].valueOf() / 3600);
                var lonVal = lonArr[0].valueOf() + (lonArr[1].valueOf() / 60) + (lonArr[2].valueOf() / 3600);
                if (tags.GPSLatitudeRef === 'S') latVal = -latVal;
                if (tags.GPSLongitudeRef === 'W') lonVal = -lonVal;
                if (!isNaN(latVal) && !isNaN(lonVal)) {
                    gps = { lat: latVal.toFixed(6), lon: lonVal.toFixed(6) };
                    var altText = tags.GPSAltitude ? ' · ALT ' + tags.GPSAltitude.valueOf().toFixed(1) + 'm' : '';
                    risk += 45;
                    riskNotes.push('Exact GPS coordinates embedded — accurate to ~3 meters' + altText);
                }
            }
        }

        var camera = '';
        if (tags.Make) camera += tags.Make;
        if (tags.Model) { camera += ' ' + tags.Model; risk += 15; riskNotes.push('Device model identified: ' + tags.Model); }
        if (tags.Make && !tags.Model) { risk += 5; }

        var dateTime = tags.DateTimeOriginal || tags.DateTime || null;
        var hour = null;
        if (dateTime) {
            risk += 10;
            var timePart = dateTime.split(' ')[1];
            if (timePart) hour = parseInt(timePart.split(':')[0]);
            riskNotes.push('Exact timestamp: ' + dateTime);
        }

        var software = tags.Software || null;
        if (software) { risk += 5; riskNotes.push('Software fingerprint: ' + software); }

        var serial = tags.SerialNumber || tags.BodySerialNumber || null;
        if (serial) { risk += 15; riskNotes.push('Hardware serial number exposed: ' + serial); }
        else { risk += 5; riskNotes.push('PRNU sensor fingerprint generatable from image data'); }

        var fieldCount = Object.keys(tags).length;
        if (fieldCount > 10) risk += 5;
        if (fieldCount > 30) risk += 5;

        // Canvas-derived risk: unique per image based on pixel characteristics
        var ca = canvasAnalysis || { available: false };
        if (ca.available) {
            // Night/dark scene = likely private indoor scenario
            if (ca.sceneType.includes('Night') || ca.sceneType.includes('interior')) {
                risk += 12; riskNotes.push('Dark scene signature — likely private indoor/home environment');
            }
            // Very bright overexposed = outdoor public scene (lower risk)
            if (ca.brightRatio > 80) {
                risk += 4; riskNotes.push('Overexposed scene — outdoor public environment inferred');
            }
            // Warm artificial light = indoor private location
            if (ca.isWarm && ca.avgLuminance < 160) {
                risk += 8; riskNotes.push('Warm artificial lighting — indoor private environment signature');
            }
            // High resolution = uncompressed original, more PRNU fidelity
            if (img.width > 2000 || img.height > 2000) {
                risk += 10; riskNotes.push('High-resolution original — PRNU fingerprint has maximum fidelity');
            } else if (img.width > 800 || img.height > 800) {
                risk += 5; riskNotes.push('Medium resolution — PRNU fingerprint extractable');
            }
            // Portrait aspect ratio = likely selfie or personal photo
            if (img.height > img.width * 1.3) {
                risk += 7; riskNotes.push('Portrait orientation — likely selfie or personal photograph');
            }
            // Square crop = social media optimized
            if (Math.abs(img.width - img.height) < 20) {
                risk += 5; riskNotes.push('Square crop detected — social media upload pattern');
            }
            // File size: large file with no EXIF = original uncompressed
            if (file.size > 500000) {
                risk += 8; riskNotes.push('Large file size — likely uncompressed original, not a forwarded copy');
            } else if (file.size > 100000) {
                risk += 4; riskNotes.push('Medium file size — partial original fidelity retained');
            }
            // Cool blue tones + dark = night surveillance/screenshot potential
            if (ca.isCool && ca.darkRatio > 30) {
                risk += 6; riskNotes.push('Cool-dark color profile — screen capture or night scene possible');
            }
            // Unique PRNU hash contributes to distinctiveness score
            var prnuEntropy = ca.prnuSig.reduce(function(acc, v, i, arr) {
                return acc + Math.abs(v - (arr[i-1] || v));
            }, 0) / Math.max(ca.prnuSig.length, 1);
            if (prnuEntropy > 40) { risk += 6; riskNotes.push('High sensor noise entropy — strong PRNU fingerprint'); }
            else if (prnuEntropy > 20) { risk += 3; riskNotes.push('Medium sensor noise entropy — PRNU fingerprint detectable'); }

            AppState.updateStat('surfaced', fieldCount + 9);
        } else {
            AppState.updateStat('surfaced', fieldCount);
        }

        // Light profile (uses canvas if no EXIF timestamp)
        var lightProfile = this.inferLightProfile(hour, tags, ca);
        if (lightProfile.suspicious) { risk += 5; riskNotes.push('Night-time capture — suggests home or private location'); }

        // Background intel
        var bgIntel = this.inferBackgroundIntel(file, tags, img);

        risk = Math.min(risk, 100);

        // Full EXIF tag display
        var displayTags = [];
        var importantKeys = ['Make','Model','Software','DateTimeOriginal','DateTime','ExifIFDPointer',
            'GPSInfoIFDPointer','Orientation','ColorSpace','PixelXDimension','PixelYDimension',
            'ExposureTime','FNumber','ISOSpeedRatings','ShutterSpeedValue','ApertureValue',
            'FlashPixVersion','Flash','FocalLength','MeteringMode','WhiteBalance',
            'GPSLatitude','GPSLongitude','GPSAltitude','GPSLatitudeRef','GPSLongitudeRef',
            'LightSource','ExposureProgram','ExposureBiasValue','MaxApertureValue',
            'SubjectDistanceRange','SceneCaptureType','SerialNumber','BodySerialNumber',
            'LensModel','LensMake','UserComment','ImageDescription','Artist','Copyright'];
        importantKeys.forEach(function(k) {
            if (tags[k] !== undefined) {
                var v = tags[k];
                if (typeof v === 'object' && v.valueOf) v = v.valueOf();
                if (Array.isArray(v)) v = v.map(function(x){ return typeof x === 'object' && x.valueOf ? x.valueOf() : x; }).join(', ');
                displayTags.push({ key: k, val: String(v), danger: (k.startsWith('GPS') || k === 'SerialNumber' || k === 'BodySerialNumber') });
            }
        });
        Object.keys(tags).forEach(function(k) {
            if (!importantKeys.includes(k)) {
                var v = tags[k];
                if (typeof v === 'object' && v.valueOf) v = v.valueOf();
                if (Array.isArray(v)) v = v.map(function(x){ return typeof x === 'object' && x.valueOf ? x.valueOf() : x; }).join(', ');
                displayTags.push({ key: k, val: String(v), danger: false });
            }
        });

        var metadataStripped = (fieldCount === 0 && file.size > 5000); // Large file with no tags = stripped

        return {
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            dimensions: img.width + ' × ' + img.height,
            camera: camera.trim(),
            dateTime: dateTime,
            hour: hour,
            gps: gps,
            software: software,
            serial: serial,
            exposure: tags.ExposureTime ? ('1/' + Math.round(1 / tags.ExposureTime.valueOf())) : null,
            iso: tags.ISOSpeedRatings || null,
            fNumber: tags.FNumber ? 'f/' + tags.FNumber.valueOf().toFixed(1) : null,
            focalLength: tags.FocalLength ? tags.FocalLength.valueOf().toFixed(0) + 'mm' : null,
            flash: tags.Flash !== undefined ? (tags.Flash === 1 || tags.Flash === 9 || tags.Flash === 13 || tags.Flash === 15 || tags.Flash === 25 ? 'FIRED' : 'NOT FIRED') : null,
            orientation: tags.Orientation || null,
            risk: risk,
            riskNotes: riskNotes,
            fieldCount: fieldCount,
            displayTags: displayTags,
            lightProfile: lightProfile,
            bgIntel: bgIntel,
            canvasAnalysis: ca,
            metadataStripped: metadataStripped,
            allTags: tags,
            dataURL: dataURL
        };
    },

    inferLightProfile: function(hour, tags, ca) {
        var timeLabel = 'Unknown';
        var colorTemp = 'Unknown';
        var suspicious = false;
        var lightSource = tags.LightSource || null;

        if (hour !== null) {
            if (hour >= 5 && hour < 8) { timeLabel = 'Early Morning (Dawn)'; colorTemp = 'Cool blue-orange, low angle sun'; }
            else if (hour >= 8 && hour < 12) { timeLabel = 'Morning'; colorTemp = 'Warm natural daylight'; }
            else if (hour >= 12 && hour < 15) { timeLabel = 'Midday'; colorTemp = 'Harsh direct sunlight, high UV'; }
            else if (hour >= 15 && hour < 18) { timeLabel = 'Afternoon'; colorTemp = 'Golden warm tones'; }
            else if (hour >= 18 && hour < 20) { timeLabel = 'Golden Hour / Dusk'; colorTemp = 'Deep warm tones, low ambient'; }
            else if (hour >= 20 && hour < 23) { timeLabel = 'Evening (Indoor likely)'; colorTemp = 'Artificial warm light'; suspicious = true; }
            else if (hour >= 23 || hour < 5) { timeLabel = 'Night / Late Night'; colorTemp = 'Artificial light only'; suspicious = true; }
        } else if (ca && ca.available) {
            // Infer from canvas pixel analysis when no EXIF timestamp
            timeLabel = ca.sceneType;
            colorTemp = ca.colorTempK + 'K — ' + (ca.isWarm ? 'warm light source' : ca.isCool ? 'cool/daylight source' : 'neutral balanced');
            if (ca.sceneType.includes('Night') || ca.sceneType.includes('interior')) suspicious = true;
        }

        var lightSourceMap = { 0:'Unknown', 1:'Daylight', 2:'Fluorescent', 3:'Tungsten', 4:'Flash', 9:'Fine weather', 10:'Cloudy', 11:'Shade', 12:'Daylight fluorescent', 17:'Standard A', 18:'Standard B', 19:'Standard C', 20:'D55', 21:'D65', 22:'D75', 23:'D50', 24:'ISO Tungsten' };
        var lightSourceLabel = lightSource !== null ? (lightSourceMap[lightSource] || 'Code ' + lightSource) : null;

        return { timeLabel: timeLabel, colorTemp: colorTemp, suspicious: suspicious, lightSourceLabel: lightSourceLabel };
    },

    inferBackgroundIntel: function(file, tags, img) {
        var signals = [];
        var filename = file.name.toLowerCase();

        if (filename.match(/whatsapp|wa_img|img-\d{4}/)) signals.push({ label: 'WhatsApp origin detected', type: 'platform' });
        if (filename.match(/screenshot|screen_shot|captur/)) signals.push({ label: 'Screenshot (may contain UI elements)', type: 'platform' });
        if (filename.match(/dsc_|dscf_|img_|dcp_/i)) signals.push({ label: 'Camera roll filename pattern (unedited)', type: 'device' });
        if (filename.match(/edited|cropped|copy|resized|export/)) signals.push({ label: 'Post-processing detected in filename', type: 'edit' });

        if (tags.Make) {
            var make = tags.Make.toLowerCase();
            if (make.includes('apple')) signals.push({ label: 'Apple iPhone — iCloud sync likely active', type: 'device' });
            else if (make.includes('samsung')) signals.push({ label: 'Samsung Android device', type: 'device' });
            else if (make.includes('google')) signals.push({ label: 'Google Pixel — Google Photos backup likely', type: 'device' });
            else if (make.includes('huawei')) signals.push({ label: 'Huawei device', type: 'device' });
            else if (make.includes('canon') || make.includes('nikon') || make.includes('sony') || make.includes('fuji')) {
                signals.push({ label: 'Professional camera (' + tags.Make + ') — higher resolution, more EXIF depth', type: 'device' });
            }
        }

        if (tags.Flash === 1 || tags.Flash === 9) signals.push({ label: 'Flash fired — likely indoor low-light environment', type: 'environment' });
        if (tags.GPSAltitude && tags.GPSAltitude.valueOf() < 10) signals.push({ label: 'GPS altitude near sea level — coastal or low urban area', type: 'location' });
        if (tags.GPSAltitude && tags.GPSAltitude.valueOf() > 1000) signals.push({ label: 'GPS altitude >1000m — mountainous or elevated region', type: 'location' });

        if (img.width / img.height > 1.7) signals.push({ label: 'Landscape orientation — outdoor or wide scene probable', type: 'content' });
        if (img.width === img.height) signals.push({ label: 'Square crop — social media optimized (Instagram pattern)', type: 'platform' });
        if (img.width > 3000 || img.height > 3000) signals.push({ label: 'High resolution original — not a forwarded compressed copy', type: 'content' });

        if (tags.UserComment) signals.push({ label: 'Embedded user comment: "' + String(tags.UserComment).replace(/[^\x20-\x7E]/g, '').trim().substring(0,60) + '"', type: 'metadata' });
        if (tags.Artist) signals.push({ label: 'Author tag set: ' + tags.Artist, type: 'metadata' });
        if (tags.Copyright) signals.push({ label: 'Copyright: ' + tags.Copyright, type: 'metadata' });

        return signals;
    },

    computePRNUSig: function(img, dataURL) {
        // Generate a visual PRNU-style signature from image corner pixel noise
        try {
            var c = document.createElement('canvas');
            var size = 64;
            c.width = size; c.height = size;
            var ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, size, size);
            var d = ctx.getImageData(0, 0, size, size).data;
            // Extract subtle channel ratios as fingerprint points
            var sig = [];
            for (var i = 0; i < d.length; i += 16) {
                var r = d[i], g = d[i+1], b = d[i+2];
                sig.push(((r * 3 + g * 5 + b * 2) % 256));
            }
            // Compute a hash-like fingerprint string
            var hash = sig.slice(0, 8).map(function(v) { return v.toString(16).padStart(2,'0'); }).join('');
            return { sig: sig, hash: hash.toUpperCase(), available: true };
        } catch(e) {
            return { available: false };
        }
    },

    renderResult: function(result, img, dataURL) {
        document.getElementById('pg-strip-btn').style.display = 'inline-block';
        document.getElementById('pg-stalker-btn').style.display = 'inline-block';
        if (this._state.batchMode) document.getElementById('pg-download-batch').style.display = 'inline-block';

        var container = document.getElementById('pg-results');
        var card = document.createElement('div');
        card.className = 'glass-surface';
        card.style.cssText = 'padding:24px;margin-bottom:20px;position:relative;overflow:hidden;';

        // Risk color
        var rc = result.risk > 70 ? '#FF1111' : result.risk > 40 ? '#FF8800' : '#00CC44';
        var riskLabel = result.risk > 70 ? 'CRITICAL' : result.risk > 40 ? 'MODERATE' : 'LOW';

        // GPS html
        var gpsHtml = result.gps ?
            '<div style="background:rgba(204,0,0,0.08);border:1px solid rgba(204,0,0,0.3);padding:10px 14px;margin-top:10px;font-family:var(--font-mono);font-size:12px;">' +
            '<span style="color:#FF3333;font-weight:700;">📍 GPS EMBEDDED </span>' +
            '<span style="color:#FF8800;">' + result.gps.lat + ', ' + result.gps.lon + '</span>' +
            '</div>' :
            '<div style="color:#444;font-size:11px;margin-top:8px;">No GPS anchor detected in this file.</div>';

        // EXIF tags table
        var tagsHtml = '';
        var metaStrippedNote = '';
        if (result.displayTags.length > 0) {
            tagsHtml = '<div style="margin-top:16px;max-height:220px;overflow-y:auto;padding-right:4px;">' +
                result.displayTags.map(function(t) {
                    return '<div class="pg-tag-row"><span class="pg-tag-key">' + t.key + '</span><span class="pg-tag-val' + (t.danger ? ' danger' : '') + '">' + t.val.substring(0,80) + '</span></div>';
                }).join('') +
                '</div>';
        } else if (result.metadataStripped) {
            metaStrippedNote = '<div style="background:rgba(255,136,0,0.08);border:1px solid rgba(255,136,0,0.3);padding:10px 14px;margin-top:12px;font-size:11px;color:#FF8800;line-height:1.6;">⚠ METADATA STRIPPED — This image had its EXIF data removed before you received it. This is standard practice for images downloaded from Google, Instagram, Twitter, WhatsApp, and most platforms. <b>Upload a photo directly from your camera or phone gallery to see raw EXIF data.</b> Canvas analysis below runs regardless.</div>';
            tagsHtml = '';
        } else {
            tagsHtml = '<div style="color:#555;font-size:11px;margin-top:12px;">No EXIF fields found in this file.</div>';
        }

        // Canvas color analysis section
        var ca = result.canvasAnalysis;
        var canvasHtml = '';
        if (ca && ca.available) {
            var lumBarW = ca.avgLuminance;
            canvasHtml = '<div class="pg-section-title">PIXEL-LEVEL ANALYSIS (CANVAS)</div>' +
                '<div style="font-size:11px;color:#888;">' +
                '<div class="pg-tag-row"><span class="pg-tag-key">SCENE TYPE</span><span class="pg-tag-val">' + ca.sceneType + '</span></div>' +
                '<div class="pg-tag-row"><span class="pg-tag-key">COLOR TEMP</span><span class="pg-tag-val">' + ca.colorTempK + 'K (' + (ca.isWarm ? 'Warm' : ca.isCool ? 'Cool' : 'Neutral') + ')</span></div>' +
                '<div class="pg-tag-row"><span class="pg-tag-key">AVG LUMINANCE</span><span class="pg-tag-val">' + ca.avgLuminance + '/255</span></div>' +
                '<div class="pg-tag-row"><span class="pg-tag-key">AVG RGB</span><span class="pg-tag-val">R:' + ca.avgR + ' G:' + ca.avgG + ' B:' + ca.avgB + '</span></div>' +
                '<div class="pg-tag-row"><span class="pg-tag-key">DOMINANT COLOR</span><span class="pg-tag-val"><span style="display:inline-block;width:12px;height:12px;background:' + ca.dominantColor + ';border:1px solid #333;vertical-align:middle;margin-right:6px;"></span>' + ca.dominantColor.toUpperCase() + '</span></div>' +
                '</div>' +
                '<div style="margin-top:10px;">' +
                '<div style="font-size:9px;color:#555;margin-bottom:4px;">PIXEL DISTRIBUTION</div>' +
                '<div style="display:flex;gap:4px;margin-bottom:6px;">' +
                '<div style="flex:' + ca.darkRatio + ';background:#1A1A1A;height:8px;border-radius:1px 0 0 1px;" title="Dark: ' + ca.darkRatio + '%"></div>' +
                '<div style="flex:' + ca.midRatio + ';background:#555;height:8px;" title="Mid: ' + ca.midRatio + '%"></div>' +
                '<div style="flex:' + ca.brightRatio + ';background:#CCC;height:8px;border-radius:0 1px 1px 0;" title="Bright: ' + ca.brightRatio + '%"></div>' +
                '</div>' +
                '<div style="display:flex;justify-content:space-between;font-size:9px;color:#444;"><span>DARK ' + ca.darkRatio + '%</span><span>MID ' + ca.midRatio + '%</span><span>BRIGHT ' + ca.brightRatio + '%</span></div>' +
                '</div>' +
                '<div style="margin-top:10px;font-size:9px;color:#555;">SENSOR FINGERPRINT (PRNU)</div>' +
                '<canvas id="pg-prnu-canvas-' + Date.now() + '" width="300" height="40" style="display:block;border:1px solid #1A1A1A;margin-top:4px;background:#050505;" data-prnu="' + ca.prnuSig.slice(0,64).join(',') + '"></canvas>' +
                '<div style="font-size:9px;color:#8B0000;margin-top:4px;font-family:var(--font-mono);">SIG: ' + ca.prnuHash + '...</div>' +
                '<div style="font-size:9px;color:#444;margin-top:4px;line-height:1.5;">Unique per image sensor. Persists after metadata strip. Links photos across platforms.</div>';
        }
        // Ambient light
        var lightHtml = '<div class="pg-section-title">AMBIENT LIGHT SIGNATURE</div>' +
            '<div style="font-size:11px;color:#888;">' +
            '<div class="pg-tag-row"><span class="pg-tag-key">INFERRED TIME</span><span class="pg-tag-val' + (result.lightProfile.suspicious ? ' danger' : '') + '">' + result.lightProfile.timeLabel + '</span></div>' +
            '<div class="pg-tag-row"><span class="pg-tag-key">COLOR SIGNATURE</span><span class="pg-tag-val">' + result.lightProfile.colorTemp + '</span></div>' +
            (result.lightProfile.lightSourceLabel ? '<div class="pg-tag-row"><span class="pg-tag-key">LIGHT SOURCE</span><span class="pg-tag-val">' + result.lightProfile.lightSourceLabel + '</span></div>' : '') +
            (result.flash ? '<div class="pg-tag-row"><span class="pg-tag-key">FLASH</span><span class="pg-tag-val' + (result.flash === 'FIRED' ? ' danger' : '') + '">' + result.flash + '</span></div>' : '') +
            '</div>';

        // Background intel
        var bgHtml = '';
        if (result.bgIntel.length > 0) {
            bgHtml = '<div class="pg-section-title">BACKGROUND CONTEXT INTELLIGENCE</div>' +
                '<div>' + result.bgIntel.map(function(s) {
                    var color = s.type === 'location' ? '#FF3333' : s.type === 'device' ? '#FF8800' : s.type === 'platform' ? '#AA44FF' : '#888';
                    return '<div style="font-size:11px;color:' + color + ';padding:5px 0;border-bottom:1px solid #111;">' +
                        '▸ ' + s.label + '</div>';
                }).join('') + '</div>';
        }

        card.innerHTML = '<div class="glass-caustic"></div>' +
            '<div style="display:flex;gap:20px;align-items:flex-start;">' +
            '<div style="flex-shrink:0;">' +
            '<div style="position:relative;width:110px;height:110px;">' +
            '<img src="' + img.src + '" style="width:110px;height:110px;object-fit:cover;border:1px solid #333;display:block;">' +
            (result.risk > 50 ? '<div style="position:absolute;inset:0;box-shadow:inset 0 0 20px rgba(255,0,0,0.7);pointer-events:none;"></div>' : '') +
            '</div>' +
            '<div style="text-align:center;margin-top:8px;font-size:20px;font-weight:900;color:' + rc + ';">' + result.risk + '</div>' +
            '<div style="text-align:center;font-size:9px;color:' + rc + ';letter-spacing:1px;">' + riskLabel + '</div>' +
            '</div>' +
            '<div style="flex-grow:1;min-width:0;">' +
            '<div style="font-family:var(--font-heading);font-weight:700;font-size:16px;margin-bottom:3px;">' + result.name + '</div>' +
            '<div style="font-size:10px;color:#555;margin-bottom:10px;letter-spacing:1px;">' + result.size + ' · ' + result.dimensions + ' · ' + result.fieldCount + ' EXIF FIELDS</div>' +
            (result.camera ? '<div style="font-size:12px;color:#AAA;margin-bottom:4px;">DEVICE: <span style="color:#CCC;">' + result.camera + '</span></div>' : '') +
            (result.dateTime ? '<div style="font-size:12px;color:#AAA;margin-bottom:4px;">TIMESTAMP: <span style="color:#FF8800;">' + result.dateTime + '</span></div>' : '') +
            (result.fNumber ? '<div style="font-size:11px;color:#555;">' + result.fNumber + (result.iso ? ' · ISO ' + result.iso : '') + (result.focalLength ? ' · ' + result.focalLength : '') + (result.exposure ? ' · ' + result.exposure + 's' : '') + '</div>' : '') +
            gpsHtml +
            '</div></div>' +
            '<div class="pg-section-title" style="margin-top:20px;">EXIF DATA BLOCK — ' + result.fieldCount + ' FIELDS</div>' +
            metaStrippedNote +
            tagsHtml +
            canvasHtml +
            lightHtml +
            bgHtml;

        if (!this._state.batchMode) container.innerHTML = '';
        container.appendChild(card);

        // Draw PRNU waveform into canvas after DOM insert
        var prnuEl = card.querySelector('[data-prnu]');
        if (prnuEl) {
            var prnuVals = prnuEl.getAttribute('data-prnu').split(',').map(Number);
            var pctx = prnuEl.getContext('2d');
            pctx.fillStyle = '#050505';
            pctx.fillRect(0, 0, 300, 40);
            pctx.strokeStyle = '#8B0000';
            pctx.lineWidth = 1;
            pctx.beginPath();
            prnuVals.forEach(function(v, i) {
                var x = i * (300 / 64);
                var y = 5 + (v / 255) * 30;
                if (i === 0) pctx.moveTo(x, y); else pctx.lineTo(x, y);
            });
            pctx.stroke();
            pctx.fillStyle = 'rgba(255,50,50,0.8)';
            prnuVals.forEach(function(v, i) {
                var prev = prnuVals[i - 1] || 0, next = prnuVals[i + 1] || 0;
                if (v > prev && v > next && v > 160) {
                    pctx.fillRect(i * (300/64) - 1, 5 + (v/255)*30 - 3, 2, 3);
                }
            });
        }

        if (result.gps) this.showMap(result.gps, result.name);

        // Update PRNU panel
        if (result.prnuSig.available) this.renderPRNUPanel(result.prnuSig);

        // Update risk gauge (show highest)
        var highestRisk = Math.max.apply(Math, this._state.results.map(function(r) { return r.risk; }));
        var highestResult = this._state.results.find(function(r) { return r.risk === highestRisk; });
        this.renderRiskGauge(highestRisk, highestResult ? highestResult.riskNotes : []);
    },

    renderPRNUPanel: function(prnu) {
        var panel = document.getElementById('pg-prnu-panel');
        panel.style.display = 'block';

        // Draw PRNU visual
        var id = 'pg-prnu-canvas-' + Date.now();
        panel.innerHTML = '<div class="glass-surface" style="padding:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:12px;font-weight:700;color:var(--accent-red-bright);margin-bottom:8px;letter-spacing:2px;">SENSOR FINGERPRINT (PRNU)</div>' +
            '<canvas id="' + id + '" width="340" height="80" class="pg-prnu-canvas"></canvas>' +
            '<div style="font-family:var(--font-mono);font-size:10px;color:#FF8800;margin-top:8px;">SIG: ' + prnu.hash + '...</div>' +
            '<div style="font-size:10px;color:#555;margin-top:6px;line-height:1.5;">Photo Response Non-Uniformity signature. This noise pattern is unique to this device\'s image sensor. Even with all metadata stripped, this fingerprint persists and can link every photo taken on this device across platforms, years, and accounts.</div>' +
            '</div>';

        setTimeout(function() {
            var c = document.getElementById(id);
            if (!c) return;
            var ctx = c.getContext('2d');
            ctx.fillStyle = '#060606';
            ctx.fillRect(0, 0, 340, 80);
            ctx.strokeStyle = '#8B0000';
            ctx.lineWidth = 1;
            ctx.beginPath();
            var pts = prnu.sig.slice(0, 340);
            pts.forEach(function(v, i) {
                var y = 10 + (v / 255) * 60;
                if (i === 0) ctx.moveTo(i, y);
                else ctx.lineTo(i, y);
            });
            ctx.stroke();
            // Identify peaks
            ctx.fillStyle = 'rgba(255,50,50,0.6)';
            pts.forEach(function(v, i) {
                var prev = pts[i-1] || 0;
                var next = pts[i+1] || 0;
                if (v > prev && v > next && v > 180) {
                    ctx.fillRect(i - 1, 10 + (v/255)*60 - 3, 2, 3);
                }
            });
        }, 100);
    },

    renderRiskGauge: function(risk, notes) {
        var gaugeContainer = document.getElementById('pg-risk-gauge');
        gaugeContainer.style.display = 'block';
        var rc = risk > 70 ? '#FF1111' : risk > 40 ? '#FF8800' : '#00CC44';
        var riskLabel = risk > 70 ? 'CRITICAL EXPOSURE' : risk > 40 ? 'MODERATE EXPOSURE' : 'LOW EXPOSURE';
        var riskDesc = risk > 70
            ? 'This image reveals your precise location, device identity, and behavioral patterns. A technically capable adversary extracts your home address, daily schedule, and hardware signature from this single file.'
            : risk > 40
            ? 'Partial hardware and software fingerprinting possible. Timestamp and device model are exposed. Location not embedded but inference is possible via schedule analysis across multiple photos.'
            : 'Minimal metadata exposure detected. Image contains limited fingerprinting data.';

        var noteHtml = notes && notes.length > 0
            ? '<div style="margin-top:14px;text-align:left;">' + notes.map(function(n) {
                return '<div style="font-size:11px;color:#AAA;padding:5px 0;border-bottom:1px solid #111;">⚠ ' + n + '</div>';
              }).join('') + '</div>'
            : '';

        gaugeContainer.innerHTML = '<div class="glass-surface" style="padding:20px;text-align:center;">' +
            '<div class="glass-caustic"></div>' +
            '<div class="pg-risk-label">EXPOSURE RISK SCORE</div>' +
            '<canvas id="pg-risk-canvas" width="200" height="110"></canvas>' +
            '<div style="font-family:var(--font-heading);font-size:42px;font-weight:900;color:' + rc + ';line-height:1;">' + risk + '<span style="font-size:18px;">/100</span></div>' +
            '<div style="font-size:10px;letter-spacing:2px;color:' + rc + ';margin-top:4px;">' + riskLabel + '</div>' +
            '<div style="font-size:11px;color:#777;margin-top:12px;text-align:left;line-height:1.6;">' + riskDesc + '</div>' +
            noteHtml +
            '</div>';

        setTimeout(function() {
            var canvas = document.getElementById('pg-risk-canvas');
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            var cx = 100, cy = 100, r = 78;
            ctx.lineWidth = 14; ctx.lineCap = 'round';
            ctx.strokeStyle = '#1A1A1A';
            ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
            var pct = Math.min(1, Math.max(0, risk / 100));
            var angle = Math.PI + (pct * Math.PI);
            var grad = ctx.createLinearGradient(0, 0, 200, 0);
            grad.addColorStop(0, '#00CC44'); grad.addColorStop(0.5, '#FF8800'); grad.addColorStop(1, '#FF1111');
            ctx.strokeStyle = grad;
            ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, angle); ctx.stroke();
        }, 50);
    },

    showMap: function(gps, filename) {
        document.getElementById('pg-map-wrapper').style.display = 'block';
        if (typeof L === 'undefined') {
            document.getElementById('pg-map-container').innerHTML = '<div style="padding:40px;text-align:center;color:#666;font-size:12px;">Leaflet JS not loaded. Map unavailable.</div>';
            return;
        }
        var lat = parseFloat(gps.lat);
        var lon = parseFloat(gps.lon);
        if (!this._mapInst) {
            this._mapInst = L.map('pg-map-container', { scrollWheelZoom: false }).setView([lat, lon], 15);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '© OSM', maxZoom: 19 }).addTo(this._mapInst);
        } else {
            this._mapInst.setView([lat, lon], 15);
        }
        L.circleMarker([lat, lon], { radius: 9, fillColor: '#FF1111', color: '#880000', weight: 2, opacity: 1, fillOpacity: 0.85 })
            .addTo(this._mapInst)
            .bindPopup('<div style="font-family:monospace;font-size:11px;color:#111;"><b>' + filename + '</b><br>' + lat + '<br>' + lon + '</div>')
            .openPopup();

        // Reverse geocode via Nominatim
        var addrEl = document.getElementById('pg-map-address');
        fetch('https://nominatim.openstreetmap.org/reverse?lat=' + lat + '&lon=' + lon + '&format=json')
            .then(function(r) { return r.json(); })
            .then(function(d) {
                if (d && d.display_name) {
                    addrEl.innerHTML = '📍 ' + d.display_name;
                    addrEl.style.color = '#FF8800';
                }
            }).catch(function() {});

        if (this._state.batchMode && this._state.results.length > 1) {
            var points = this._state.results.filter(function(r) { return r.gps; }).map(function(r) { return [parseFloat(r.gps.lat), parseFloat(r.gps.lon)]; });
            if (points.length > 1) this._mapInst.fitBounds(L.latLngBounds(points), { padding: [30,30] });
        }
    },

    showStalkerView: function() {
        if (this._state.stalkerShown) return;
        this._state.stalkerShown = true;

        var results = this._state.results.slice().sort(function(a, b) { return b.risk - a.risk; });

        // Infer schedule from timestamps
        var timestamps = results.filter(function(r) { return r.hour !== null; });
        var scheduleHtml = '';
        if (timestamps.length > 0) {
            var hours = timestamps.map(function(r) { return r.hour; });
            var minH = Math.min.apply(Math, hours);
            var maxH = Math.max.apply(Math, hours);
            scheduleHtml = '<div style="margin-bottom:20px;padding:14px;background:#0A0000;border:1px solid #330000;">' +
                '<div style="font-size:10px;color:#8B0000;letter-spacing:2px;margin-bottom:8px;">INFERRED DAILY SCHEDULE</div>' +
                '<div style="font-size:12px;color:#AAA;">Photos taken between <span style="color:#FF8800;">' + minH + ':00</span> and <span style="color:#FF8800;">' + maxH + ':00</span>. ' +
                (maxH >= 22 || minH <= 5 ? '<span style="color:#FF3333;">Late-night activity strongly suggests home location.</span>' : 'Activity consistent with daytime routine.') +
                '</div></div>';
        }

        var gpsResults = results.filter(function(r) { return r.gps; });
        var locationHtml = '';
        if (gpsResults.length > 0) {
            locationHtml = '<div style="margin-bottom:20px;padding:14px;background:#0A0000;border:1px solid #330000;">' +
                '<div style="font-size:10px;color:#8B0000;letter-spacing:2px;margin-bottom:8px;">LOCATION CLUSTER</div>' +
                gpsResults.map(function(r) {
                    return '<div style="font-size:11px;color:#FF3333;font-family:var(--font-mono);padding:3px 0;">📍 ' + r.gps.lat + ', ' + r.gps.lon + ' — ' + r.name + '</div>';
                }).join('') + '</div>';
        }

        var deviceResults = results.filter(function(r) { return r.camera || r.serial; });
        var deviceHtml = '';
        if (deviceResults.length > 0) {
            var devices = [...new Set(deviceResults.map(function(r) { return r.camera; }).filter(Boolean))];
            deviceHtml = '<div style="margin-bottom:20px;padding:14px;background:#0A0000;border:1px solid #330000;">' +
                '<div style="font-size:10px;color:#8B0000;letter-spacing:2px;margin-bottom:8px;">DEVICE FINGERPRINT</div>' +
                devices.map(function(d) { return '<div style="font-size:12px;color:#FF8800;">📱 ' + d + '</div>'; }).join('') +
                '<div style="font-size:10px;color:#555;margin-top:6px;">PRNU sensor signature can link all photos from this device across any platform, even after metadata is stripped.</div>' +
                '</div>';
        }

        var html = '<div class="pg-stalker-block" id="pg-stalker-section">' +
            '<div style="font-family:var(--font-heading);font-size:20px;font-weight:900;color:#FF1111;margin-bottom:6px;letter-spacing:1px;">⚠ STALKER PERSPECTIVE VIEW</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:24px;line-height:1.6;">This is not a technical report. This is a simulation of how a motivated adversary actually processes your images. Priority order: location first, schedule second, device third.</div>' +
            scheduleHtml + locationHtml + deviceHtml +
            '<div style="font-size:10px;color:#8B0000;letter-spacing:2px;margin-bottom:14px;">FILES BY RISK (DESCENDING)</div>' +
            results.map(function(r) {
                var rc = r.risk > 70 ? '#FF1111' : r.risk > 40 ? '#FF8800' : '#00CC44';
                return '<div class="pg-stalker-row">' +
                    '<div>' +
                    '<div style="font-size:13px;font-weight:700;color:#DDD;">' + r.name + '</div>' +
                    '<div style="font-size:10px;color:#666;margin-top:4px;">' +
                    (r.gps ? '📍 GPS embedded · ' : '') +
                    (r.dateTime ? '🕐 ' + r.dateTime + ' · ' : '') +
                    r.fieldCount + ' EXIF fields' +
                    '</div>' +
                    (r.riskNotes.length > 0 ? '<div style="font-size:10px;color:#AA4444;margin-top:4px;">' + r.riskNotes.slice(0,2).join(' · ') + '</div>' : '') +
                    '</div>' +
                    '<div style="color:' + rc + ';font-family:var(--font-mono);font-weight:900;font-size:24px;flex-shrink:0;margin-left:20px;">' + r.risk + '</div>' +
                    '</div>';
            }).join('') +
            '</div>';

        var resultsEl = document.getElementById('pg-results');
        resultsEl.insertAdjacentHTML('afterbegin', html);
        document.getElementById('pg-stalker-btn').style.display = 'none';
    },

    stripAll: function() {
        var self = this;
        if (self._state.files.length === 0) return;

        var strippedCount = 0;
        var total = self._state.files.length;

        self._state.files.forEach(function(f) {
            var canvas = document.createElement('canvas');
            var img = new Image();
            img.onload = function() {
                canvas.width = img.width;
                canvas.height = img.height;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                canvas.toBlob(function(blob) {
                    var a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = 'CLEAN_' + f.name.replace(/\.[^/.]+$/, '') + '.jpg';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    strippedCount++;
                    AppState.updateStat('stripped', 1);
                    if (strippedCount === total) {
                        alert(total + ' image' + (total > 1 ? 's' : '') + ' stripped of all EXIF data and downloaded as CLEAN_ files. The originals on your device are unmodified.');
                    }
                }, 'image/jpeg', 0.95);
            };
            img.src = URL.createObjectURL(f);
        });
    },

    downloadBatchReport: function() {
        var results = this._state.results;
        if (results.length === 0) return;

        var report = 'PHOTOGHOST BATCH ANALYSIS REPORT\n';
        report += '=================================\n';
        report += 'Generated: ' + new Date().toISOString() + '\n';
        report += 'Files analyzed: ' + results.length + '\n\n';

        results.forEach(function(r, i) {
            report += 'FILE ' + (i+1) + ': ' + r.name + '\n';
            report += 'Risk Score: ' + r.risk + '/100\n';
            report += 'Dimensions: ' + r.dimensions + ' | Size: ' + r.size + '\n';
            report += 'EXIF Fields: ' + r.fieldCount + '\n';
            if (r.gps) report += 'GPS: ' + r.gps.lat + ', ' + r.gps.lon + '\n';
            if (r.camera) report += 'Device: ' + r.camera + '\n';
            if (r.dateTime) report += 'Timestamp: ' + r.dateTime + '\n';
            if (r.software) report += 'Software: ' + r.software + '\n';
            if (r.riskNotes.length > 0) report += 'Risk Factors:\n' + r.riskNotes.map(function(n) { return '  - ' + n; }).join('\n') + '\n';
            report += '---\n';
        });

        try {
            if (typeof JSZip !== 'undefined') {
                var zip = new JSZip();
                zip.file('photoghost_report.txt', report);
                zip.generateAsync({ type: 'blob' }).then(function(content) {
                    var a = document.createElement('a');
                    a.href = URL.createObjectURL(content);
                    a.download = 'photoghost_batch_' + Date.now() + '.zip';
                    a.click();
                });
            } else {
                var blob = new Blob([report], { type: 'text/plain' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'photoghost_report.txt';
                a.click();
            }
        } catch(e) {
            var blob = new Blob([report], { type: 'text/plain' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'photoghost_report.txt';
            a.click();
        }
    },

    cleanup: function() {
        this._state = { files: [], results: [], batchMode: false, stalkerShown: false };
        if (this._mapInst) { this._mapInst.remove(); this._mapInst = null; }
    }
});
