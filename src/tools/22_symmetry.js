class SymmetryBrutalist {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.video = null;
        this.canvas = null;
        this.ctx = null;
        this.stream = null;
        this.detector = null;
        this.animationFrameId = null;
        this.isActive = false;
        this.lastFrameTime = 0;
        this.TARGET_FPS = 24;
        this.stillnessTimer = 0;
        this.lastFaceBox = null;
        this.capturedStill = false;
        this.init();
    }

    async init() {
        this.addStyles();
        this.renderUI();
        if (!window.RedactedUtils.BrowserSupport.video()) {
            this.handleError(new Error("Camera not supported in this browser."));
            return;
        }
        this.attachEventListeners();
    }

    addStyles() {
        if (document.getElementById('tool-22-styles')) return;
        const s = document.createElement('style');
        s.id = 'tool-22-styles';
        s.textContent = `
            .t22-layout{min-height:85vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;color:#e8e8e8;font-family:var(--font-body,monospace);overflow:hidden}
            .t22-header{position:absolute;top:20px;left:20px;z-index:10;opacity:0.3;transition:opacity 0.5s}
            .t22-layout:hover .t22-header{opacity:1}
            .t22-title{font-family:var(--font-heading,sans-serif);font-size:20px;font-weight:700;letter-spacing:2px;margin-bottom:3px}
            .t22-subtitle{font-size:10px;color:#666;letter-spacing:1px}
            .t22-viewer{display:flex;gap:2px;align-items:center;justify-content:center;background:#000;padding:10px;flex-wrap:wrap}
            .t22-canvas-wrap{position:relative;border:1px solid #1a1a1a;overflow:hidden;background:#050505}
            .t22-canvas-wrap canvas{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(100%) contrast(1.2) brightness(0.9)}
            .t22-canvas-label{position:absolute;bottom:8px;left:8px;font-size:9px;color:#8b0000;letter-spacing:2px;z-index:5;background:rgba(0,0,0,0.7);padding:2px 6px}
            .t22-guard{position:fixed;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(5,5,5,0.97);z-index:20;text-align:center;padding:40px}
            .t22-guard-text{font-size:14px;color:#aaa;line-height:1.6;max-width:500px;margin-bottom:30px}
            .t22-guard-warn{color:#8b0000;font-size:11px;margin-top:10px}
            .t22-status{position:absolute;bottom:15px;display:flex;gap:30px;font-size:10px;color:#444;letter-spacing:2px;z-index:10}
            .t22-error{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#050505;z-index:15}
            .t22-expression-hint{position:absolute;top:15px;right:15px;font-size:10px;color:#333;letter-spacing:1px;z-index:10}
            .t22-save-btn{position:absolute;bottom:50px;padding:6px 15px;border:1px solid #222;background:transparent;color:#444;font-size:9px;letter-spacing:2px;cursor:pointer;font-family:var(--font-body);transition:all 0.3s;z-index:10}
            .t22-save-btn:hover{border-color:#8b0000;color:#fff}
            @media(max-width:768px){.t22-viewer{flex-direction:column}.t22-canvas-wrap{width:280px!important;height:280px!important}}
        `;
        document.head.appendChild(s);
    }

    renderUI() {
        this.container.innerHTML = `
            <div class="t22-layout" id="t22-layout">
                <button class="back-button interactive" id="t22-back-btn" aria-label="Return" style="position:absolute;top:20px;right:20px;z-index:25">←</button>
                <div class="t22-header">
                    <div class="t22-title">PERFECT SYMMETRY</div>
                    <div class="t22-subtitle">NO FILTERS. PURE MATHEMATICS.</div>
                </div>

                <div class="t22-guard" id="t22-guard">
                    <div class="t22-guard-text">
                        Your left half and your right half are two different people. You have never seen either one.<br><br>
                        This tool splits your face at the centerline and mirrors each half, showing you two composite faces: one made entirely from your left side, one from your right. They are both you. They are not the same person.<br><br>
                        <span class="t22-guard-warn">No filters. No beautification. No data transmission. Processed locally.</span>
                    </div>
                    <button class="btn-primary interactive" id="t22-start-btn">INITIALIZE MIRROR</button>
                </div>

                <div class="t22-viewer" id="t22-viewer" style="display:none">
                    <div class="t22-canvas-wrap" style="width:250px;height:320px">
                        <canvas id="t22-left-canvas"></canvas>
                        <div class="t22-canvas-label">LEFT — LEFT</div>
                    </div>
                    <div class="t22-canvas-wrap" style="width:200px;height:260px">
                        <canvas id="t22-orig-canvas"></canvas>
                        <div class="t22-canvas-label">ORIGINAL</div>
                    </div>
                    <div class="t22-canvas-wrap" style="width:250px;height:320px">
                        <canvas id="t22-right-canvas"></canvas>
                        <div class="t22-canvas-label">RIGHT — RIGHT</div>
                    </div>
                </div>

                <div class="t22-expression-hint" id="t22-hint" style="display:none">TRY: SMILE · FROWN · NEUTRAL · SURPRISED</div>
                <button class="t22-save-btn interactive" id="t22-save-btn" style="display:none">CAPTURE & SAVE</button>
                <div class="t22-status" id="t22-status" style="display:none">
                    <span id="t22-fps">FPS: 0</span>
                    <span id="t22-state">STANDBY</span>
                </div>
                <div class="t22-error" id="t22-error" style="display:none"></div>
            </div>
        `;

        this.video = document.createElement('video');
        this.video.setAttribute('playsinline', '');
        this.video.setAttribute('autoplay', '');
        this.video.style.display = 'none';
        document.body.appendChild(this.video);
    }

    handleError(error) {
        console.error("T22 Error:", error);
        this.stopProcessing();
        const guard = document.getElementById('t22-guard');
        if (guard) guard.style.display = 'none';
        const errEl = document.getElementById('t22-error');
        if (errEl) {
            errEl.style.display = 'flex';
            errEl.innerHTML = `
                <div style="font-size:24px;margin-bottom:15px;opacity:0.3">⚠</div>
                <div style="font-size:14px;color:#888;margin-bottom:5px">EXECUTION FAILED</div>
                <div style="font-size:12px;color:#555;margin-bottom:20px">${error.message}</div>
                <button class="btn-primary interactive" id="t22-retry-btn">RETRY</button>
            `;
            document.getElementById('t22-retry-btn')?.addEventListener('click', () => {
                errEl.style.display = 'none';
                if (guard) guard.style.display = 'flex';
            });
        }
    }

    attachEventListeners() {
        document.getElementById('t22-back-btn')?.addEventListener('click', () => {
            if (window.AppState) window.AppState.navigateTo('category', '03');
        });
        document.getElementById('t22-start-btn')?.addEventListener('click', () => this.boot());
        document.getElementById('t22-save-btn')?.addEventListener('click', () => this.saveCapture());
    }

    async boot() {
        try {
            const btn = document.getElementById('t22-start-btn');
            if (btn) btn.textContent = 'LOADING TENSORFLOW...';

            await this.loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.10.0/dist/tf.min.js');
            if (btn) btn.textContent = 'LOADING FACE DETECTION...';
            await this.loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/face-detection@1.0.2/dist/face-detection.min.js');

            if (btn) btn.textContent = 'ACCESSING CAMERA...';
            await this.initCamera();

            if (btn) btn.textContent = 'COMPILING MODEL...';
            await this.initDetector();

            // Hide guard, show viewer
            document.getElementById('t22-guard').style.display = 'none';
            document.getElementById('t22-viewer').style.display = 'flex';
            document.getElementById('t22-status').style.display = 'flex';
            document.getElementById('t22-hint').style.display = 'block';
            document.getElementById('t22-save-btn').style.display = 'block';

            this.isActive = true;
            this.lastFrameTime = performance.now();
            this.animationFrameId = requestAnimationFrame((ts) => this.processFrame(ts));
        } catch(e) {
            this.handleError(e);
        }
    }

    loadScript(url) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${url}"]`)) return resolve();
            const s = document.createElement('script');
            s.src = url;
            s.onload = resolve;
            s.onerror = () => reject(new Error(`Failed to load ${url}`));
            document.head.appendChild(s);
        });
    }

    async initCamera() {
        this.stream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
            audio: false
        });
        this.video.srcObject = this.stream;
        return new Promise(resolve => {
            this.video.onloadedmetadata = () => {
                this.video.play();
                resolve();
            };
        });
    }

    async initDetector() {
        const model = window.faceDetection.SupportedModels.MediaPipeFaceDetector;
        this.detector = await window.faceDetection.createDetector(model, { runtime: 'tfjs', maxFaces: 1 });
    }

    async processFrame(timestamp) {
        if (!this.isActive || !this.video) return;
        const elapsed = timestamp - this.lastFrameTime;
        const interval = 1000 / this.TARGET_FPS;

        if (elapsed > interval && this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
            this.lastFrameTime = timestamp - (elapsed % interval);
            const vw = this.video.videoWidth;
            const vh = this.video.videoHeight;

            const fpsEl = document.getElementById('t22-fps');
            if (fpsEl) fpsEl.textContent = `FPS: ${Math.round(1000 / elapsed)}`;

            if (this.detector) {
                try {
                    const faces = await this.detector.estimateFaces(this.video, { flipHorizontal: false });
                    if (faces && faces.length > 0) {
                        const box = faces[0].box;
                        const cx = box.xMin + box.width / 2;
                        const stateEl = document.getElementById('t22-state');
                        if (stateEl) stateEl.textContent = 'SYMMETRY LOCKED';
                        this.renderComposites(vw, vh, cx);
                    } else {
                        const stateEl = document.getElementById('t22-state');
                        if (stateEl) stateEl.textContent = 'SEARCHING...';
                        this.drawOriginal(vw, vh);
                    }
                } catch(e) { console.error("T22 detect:", e); }
            }
        }
        this.animationFrameId = requestAnimationFrame((ts) => this.processFrame(ts));
    }

    renderComposites(vw, vh, cx) {
        const leftCanvas = document.getElementById('t22-left-canvas');
        const origCanvas = document.getElementById('t22-orig-canvas');
        const rightCanvas = document.getElementById('t22-right-canvas');
        if (!leftCanvas || !origCanvas || !rightCanvas) return;

        // Set canvas sizes
        [leftCanvas, origCanvas, rightCanvas].forEach(c => { c.width = vw; c.height = vh; });

        const leftCtx = leftCanvas.getContext('2d');
        const origCtx = origCanvas.getContext('2d');
        const rightCtx = rightCanvas.getContext('2d');

        // Draw original
        origCtx.drawImage(this.video, 0, 0, vw, vh);

        // Left-Left composite: left half + mirrored left half
        const leftWidth = Math.max(1, Math.floor(cx));
        if (leftWidth >= vw || leftWidth < 1) return;

        leftCtx.drawImage(this.video, 0, 0, vw, vh);
        leftCtx.save();
        leftCtx.translate(cx + leftWidth, 0);
        leftCtx.scale(-1, 1);
        leftCtx.drawImage(this.video, 0, 0, leftWidth, vh, 0, 0, leftWidth, vh);
        leftCtx.restore();

        // Right-Right composite: mirrored right half + right half
        const rightWidth = vw - Math.floor(cx);
        rightCtx.drawImage(this.video, 0, 0, vw, vh);
        rightCtx.save();
        // Draw mirrored right side onto the left
        rightCtx.translate(cx - rightWidth, 0);
        rightCtx.scale(-1, 1);
        rightCtx.drawImage(this.video, Math.floor(cx), 0, rightWidth, vh, 0, 0, rightWidth, vh);
        rightCtx.restore();

        if (window.AppState) window.AppState.updateStat('processed');
    }

    drawOriginal(vw, vh) {
        const origCanvas = document.getElementById('t22-orig-canvas');
        if (!origCanvas) return;
        origCanvas.width = vw;
        origCanvas.height = vh;
        origCanvas.getContext('2d').drawImage(this.video, 0, 0, vw, vh);
    }

    saveCapture() {
        const leftCanvas = document.getElementById('t22-left-canvas');
        const origCanvas = document.getElementById('t22-orig-canvas');
        const rightCanvas = document.getElementById('t22-right-canvas');
        if (!leftCanvas || !origCanvas) return;

        // Combine into one image
        const combined = document.createElement('canvas');
        const cw = leftCanvas.width;
        const ch = leftCanvas.height;
        combined.width = cw * 3 + 20;
        combined.height = ch + 40;
        const ctx = combined.getContext('2d');
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, combined.width, combined.height);
        ctx.drawImage(leftCanvas, 0, 0);
        ctx.drawImage(origCanvas, cw + 10, 0);
        ctx.drawImage(rightCanvas, cw * 2 + 20, 0);

        // Labels
        ctx.fillStyle = '#8b0000';
        ctx.font = '12px monospace';
        ctx.fillText('LEFT-LEFT', 10, ch + 25);
        ctx.fillText('ORIGINAL', cw + 20, ch + 25);
        ctx.fillText('RIGHT-RIGHT', cw * 2 + 30, ch + 25);

        const link = document.createElement('a');
        link.download = `symmetry_${Date.now()}.png`;
        link.href = combined.toDataURL('image/png');
        link.click();
    }

    stopProcessing() {
        this.isActive = false;
        if (this.animationFrameId) { cancelAnimationFrame(this.animationFrameId); this.animationFrameId = null; }
        if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
    }

    destroy() {
        this.stopProcessing();
        if (this.video && this.video.parentNode) this.video.parentNode.removeChild(this.video);
        if (this.detector) { try { this.detector.dispose(); } catch(e){} this.detector = null; }
        this.container.innerHTML = '';
        console.log("Tool 22: SymmetryBrutalist destroyed");
    }
}
