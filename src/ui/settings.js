// --- UI: Settings Panel ---
const SettingsPanel = {
    init: function() {
        // Add settings button to navbar specifically
        const statusDiv = document.getElementById('nav-status');
        const btn = document.createElement('div');
        btn.innerHTML = `<span style="margin-left: 16px; font-family: var(--font-label); font-size: 10px; color: #666; cursor: none;" class="interactive">SETTINGS</span>`;
        btn.onclick = () => this.toggle();
        statusDiv.appendChild(btn);

        const panel = document.createElement('div');
        panel.id = 'settings-panel-ui';
        panel.className = 'glass-surface';
        panel.style.cssText = `
            position: fixed; top: 60px; right: -350px; width: 320px; bottom: 0;
            z-index: 10000; border-top: none; border-bottom: none; border-right: none;
            transition: right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        `;
        
        panel.innerHTML = `
            <div class="glass-tx"></div>
            <div class="glass-content" style="padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
                    <div style="font-family: var(--font-heading); font-weight: 700; font-size: 18px;">SYSTEM SETTINGS</div>
                    <div class="interactive" onclick="SettingsPanel.close()" style="color: var(--accent-red-primary);">&times;</div>
                </div>
                
                <div style="margin-bottom: 24px;">
                    <label style="display: flex; align-items: center; justify-content: space-between; cursor: none;" class="interactive">
                        <span style="font-family: var(--font-body); font-size: 14px;">Privacy Mode</span>
                        <input type="checkbox" id="toggle-privacy" \${AppState.privacyMode ? 'checked' : ''} style="margin: 0; cursor: none;">
                    </label>
                    <div style="font-family: var(--font-body); font-size: 12px; color: #666; margin-top: 8px; font-style: italic;">
                        When active, strictly blocks ALL external API calls. Features relying on Nomimatim, USGS, Entso-e etc. will degrade gracefully.
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        document.getElementById('toggle-privacy').addEventListener('change', (e) => {
            AppState.privacyMode = e.target.checked;
            const statusText = document.querySelector('#nav-status').childNodes[0];
            if(AppState.privacyMode) {
                statusText.textContent = "STRICT OFFLINE (NO APIS) ";
                statusText.parentElement.style.color = "var(--status-yellow)";
            } else {
                statusText.textContent = "NO DATA TRANSMITTED ";
                statusText.parentElement.style.color = "var(--status-green)";
            }
        });
    },
    
    toggle: function() {
        AppState.settingsOpen = !AppState.settingsOpen;
        const panel = document.getElementById('settings-panel-ui');
        if(AppState.settingsOpen) {
            panel.style.right = '0';
        } else {
            panel.style.right = '-350px';
        }
    },
    
    close: function() {
        AppState.settingsOpen = false;
        document.getElementById('settings-panel-ui').style.right = '-350px';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => { SettingsPanel.init(); }, 500);
});
