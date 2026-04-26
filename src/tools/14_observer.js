class TheObserver {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container ${containerId} not found`);
            return;
        }

        // Configuration
        this.TARGET_FPS = 30;
        this.DELAY_MS = 7000; // 7 seconds precisely
        this.BUFFER_SIZE = Math.ceil((this.DELAY_MS / 1000) * this.TARGET_FPS); // 210 frames
        this.INACTIVITY_THRESHOLD_MS = 15000; // 15 seconds

        // State
        this.video = null;
        this.canvas = null;
        this.ctx = null;
        this.stream = null;
        this.frames = []; // Buffer of ImageDatas or OffscreenCanvases
        this.animationFrameId = null;
        this.lastFrameTime = 0;
        this.inactivityTimer = null;
        this.isActive = false;

        this.init();
    }

    async init() {
        this.addStyles();
        this.renderInitialUI();

        if (!window.RedactedUtils.BrowserSupport.video()) {
            this.handleError(new Error("Video capabilities not supported by browser"));
            return;
        }

        this.attachEventListeners();
    }

    addStyles() {
        if (document.getElementById('tool-14-styles')) return;
        const styles = document.createElement('style');
        styles.id = 'tool-14-styles';
        styles.textContent = `
            .t14-layout {
                min-height: 80vh;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                position: relative;
                color: #e8e8e8;
                font-family: var(--font-body, monospace);
                overflow: hidden;
            }
            .t14-header {
                position: absolute;
                top: 20px;
                left: 20px;
                z-index: 10;
                opacity: 0.3;
                transition: opacity 1s ease;
            }
            .t14-layout:hover .t14-header {
                opacity: 1;
            }
            .t14-title {
                font-family: var(--font-heading, sans-serif);
                font-size: 24px;
                font-weight: bold;
                letter-spacing: 2px;
            }
            .t14-subtitle {
                font-size: 11px;
                color: #888;
                margin-top: 5px;
            }
            .t14-viewer-container {
                position: relative;
                width: 100%;
                max-width: 900px;
                aspect-ratio: 16/9;
                background: #050505;
                border: 1px solid #222;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                box-shadow: 0 0 50px rgba(0,0,0,0.8);
            }
            .t14-canvas {
                width: 100%;
                height: 100%;
                object-fit: cover;
                /* Crucial: UNMIRRORED */
                transform: scaleX(1);
                filter: grayscale(100%) contrast(1.2) brightness(0.8);
                opacity: 0;
                transition: opacity 2s ease;
            }
            .t14-canvas.live {
                opacity: 1;
            }
            .t14-permission-overlay {
                position: absolute;
                top: 0; left: 0; right: 0; bottom: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: rgba(10, 10, 10, 0.9);
                z-index: 5;
                text-align: center;
                padding: 40px;
            }
            .t14-prompt-text {
                font-size: 18px;
                margin-bottom: 30px;
                line-height: 1.6;
                color: #aaa;
                max-width: 500px;
            }
            .t14-status-indicator {
                position: absolute;
                bottom: 20px;
                right: 20px;
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 10px;
                letter-spacing: 2px;
                color: #444;
                z-index: 10;
            }
            .t14-recording-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #8b0000;
                opacity: 0;
            }
            .t14-recording-dot.active {
                animation: t14-blink 2s infinite;
            }
            @keyframes t14-blink {
                0%, 100% { opacity: 0.2; }
                50% { opacity: 1; box-shadow: 0 0 10px #8b0000; }
            }
            
            /* Inactivity styling */
            .t14-layout.inactive {
                cursor: none;
            }
            .t14-layout.inactive .t14-header {
                opacity: 0;
            }
            
            @media (prefers-reduced-motion: reduce) {
                .t14-canvas { transition: none !important; }
                .t14-recording-dot.active { animation: none; opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }

    renderInitialUI() {
        this.container.innerHTML = `
            <div class="t14-layout" id="t14-main-layout">
                <button class="back-button interactive" id="t14-back-btn" aria-label="Return to category view" style="position:absolute; top:20px; right:20px; z-index:20;">←</button>
                
                <div class="t14-header">
                    <div class="t14-title">THE OBSERVER EFFECT</div>
                    <div class="t14-subtitle">DELAY: 7000ms | BUFFER: 210F | MIRROR: FALSE</div>
                </div>

                <div class="t14-viewer-container">
                    <canvas class="t14-canvas" id="t14-output-canvas" aria-hidden="true"></canvas>
                    
                    <div class="t14-permission-overlay" id="t14-permission-guard">
                        <div class="t14-prompt-text">
                            To observe yourself precisely 7 seconds in the past, camera access is required. 
                            <br><br>No data leaves your device. The buffer holds exactly 210 frames dynamically in memory and destroys them iteratively.
                        </div>
                        <button class="btn-primary interactive" id="t14-start-btn">ENABLE OPTICS</button>
                    </div>

                    <div id="t14-error-state" class="error-state" style="display: none; position: absolute; z-index: 6; background: #0a0a0a;"></div>
                </div>

                <div class="t14-status-indicator">
                    <span id="t14-status-text">STANDBY</span>
                    <div class="t14-recording-dot" id="t14-dot"></div>
                </div>
            </div>
        `;

        this.canvas = document.getElementById('t14-output-canvas');
        this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
        
        // Setup hidden video element
        this.video = document.createElement('video');
        this.video.setAttribute('playsinline', '');
        this.video.setAttribute('autoplay', '');
        this.video.style.display = 'none';
        document.body.appendChild(this.video);
    }

    attachEventListeners() {
        const backBtn = document.getElementById('t14-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                if (window.AppState) window.AppState.navigateTo('category', '03');
            });
        }

        const startBtn = document.getElementById('t14-start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startStream());
        }

        // Inactivity mouse tracker
        const layout = document.getElementById('t14-main-layout');
        if (layout) {
            layout.addEventListener('mousemove', () => this.resetInactivityTimer());
            layout.addEventListener('touchstart', () => this.resetInactivityTimer());
            layout.addEventListener('keydown', () => this.resetInactivityTimer());
        }
    }

    resetInactivityTimer() {
        if (!this.isActive) return;
        
        const layout = document.getElementById('t14-main-layout');
        layout.classList.remove('inactive');
        
        clearTimeout(this.inactivityTimer);
        this.inactivityTimer = setTimeout(() => {
            layout.classList.add('inactive');
        }, this.INACTIVITY_THRESHOLD_MS);
    }

    handleError(error) {
        console.error("TheObserverEffect Error:", error);
        this.stop();
        
        const overlay = document.getElementById('t14-permission-guard');
        if (overlay) overlay.style.display = 'none';
        
        const errContainer = document.getElementById('t14-error-state');
        if (errContainer) {
            errContainer.style.display = 'flex';
            errContainer.innerHTML = `
                <div class="error-icon">⚠</div>
                <div class="error-title">OPTICAL INTERFERENCE</div>
                <div class="error-message">Failed to access camera hardware. ${error.message}</div>
                <div class="error-actions">
                    <button class="btn-primary interactive" id="t14-retry-btn">RETRY</button>
                </div>
            `;
            const retryBtn = document.getElementById('t14-retry-btn');
            if(retryBtn) retryBtn.addEventListener('click', () => {
                errContainer.style.display = 'none';
                overlay.style.display = 'flex';
            });
        }
    }

    async startStream() {
        try {
            document.getElementById('t14-start-btn').textContent = "CALIBRATING...";
            
            this.stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    width: { ideal: 1280 }, 
                    height: { ideal: 720 },
                    facingMode: "user"
                }, 
                audio: false 
            });

            this.video.srcObject = this.stream;
            
            // Wait for video metadata to set canvas dimensions correctly
            this.video.onloadedmetadata = () => {
                this.canvas.width = this.video.videoWidth;
                this.canvas.height = this.video.videoHeight;
                this.video.play();
                
                document.getElementById('t14-permission-guard').style.display = 'none';
                document.getElementById('t14-dot').classList.add('active');
                
                let countdown = this.DELAY_MS / 1000;
                document.getElementById('t14-status-text').textContent = `BUFFERING: ${countdown}s`;
                
                // Pre-fill countdown UI
                const preBufInt = setInterval(() => {
                    countdown--;
                    if(countdown > 0) {
                        document.getElementById('t14-status-text').textContent = `BUFFERING: ${countdown}s`;
                    } else {
                        clearInterval(preBufInt);
                    }
                }, 1000);

                this.isActive = true;
                this.frames = []; // Clear any old buffer
                this.lastFrameTime = performance.now();
                this.animationFrameId = requestAnimationFrame((ts) => this.processFrame(ts));
                
                this.resetInactivityTimer();
            };

        } catch (e) {
            this.handleError(e);
        }
    }

    processFrame(timestamp) {
        if (!this.isActive) return;

        // Throttle to TARGET_FPS
        const elapsed = timestamp - this.lastFrameTime;
        const fpsInterval = 1000 / this.TARGET_FPS;

        if (elapsed > fpsInterval && this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
            this.lastFrameTime = timestamp - (elapsed % fpsInterval);

            // Create an offscreen canvas for the current video frame
            const offscreenCanvas = document.createElement('canvas');
            offscreenCanvas.width = this.canvas.width;
            offscreenCanvas.height = this.canvas.height;
            const offCtx = offscreenCanvas.getContext('2d', { willReadFrequently: true });
            
            // Draw current video state
            offCtx.drawImage(this.video, 0, 0, offscreenCanvas.width, offscreenCanvas.height);
            
            // Push to buffer
            this.frames.push(offscreenCanvas);

            // If buffer is full, pop oldest and render
            if (this.frames.length >= this.BUFFER_SIZE) {
                const delayedFrame = this.frames.shift();
                
                // Render delayed frame UNMIRRORED (scaleX(1) via CSS covers the flip, 
                // typically webcams feel normal when mirrored, so unmirrored feels alien)
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.ctx.drawImage(delayedFrame, 0, 0);

                if (!this.canvas.classList.contains('live')) {
                    this.canvas.classList.add('live');
                    document.getElementById('t14-status-text').textContent = "OBSERVING PAST";
                }
            }
        }

        this.animationFrameId = requestAnimationFrame((ts) => this.processFrame(ts));
    }

    stop() {
        this.isActive = false;
        
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }

        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }

        if (this.video) {
            this.video.srcObject = null;
        }

        clearTimeout(this.inactivityTimer);
        
        // Clear buffer memory aggressively
        this.frames = [];
        
        const dot = document.getElementById('t14-dot');
        if (dot) dot.classList.remove('active');
        
        const statusText = document.getElementById('t14-status-text');
        if (statusText) statusText.textContent = "OFFLINE";
    }

    destroy() {
        this.stop();

        if (this.video && this.video.parentNode) {
            this.video.parentNode.removeChild(this.video);
        }
        
        this.container.innerHTML = '';
        console.log("Tool 14: TheObserverEffect Cleaned up successfully");
    }
}
