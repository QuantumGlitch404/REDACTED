// ═══════ TOOL 05: SurvivorKit — Encrypted Digital Estate Planning ═══════
AppState.registerTool({
    id: '05',
    name: 'SurvivorKit',
    tagline: 'When you leave, you leave with proof.',
    features: 6,
    _state: { completeness: 0 },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">6-Section Estate Kit</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">AES-256 Encryption</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">.RKT Offline Export</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">PDF Export</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Completeness Tracker</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Annual Review Reminder</div>';
        sources.innerHTML = '<span class="source-badge">WEB CRYPTO API</span> <span class="source-badge">LOCAL ONLY</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">SurvivorKit</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The document your loved ones will need when you can no longer speak for yourself.</div>' +

            // Annual reminder banner placeholder
            '<div id="sk-annual-banner" style="display:none;padding:12px 16px;margin-bottom:24px;background:rgba(255,200,0,0.1);border:1px solid rgba(255,200,0,0.3);border-radius:2px;color:#FFD700;font-size:13px;"></div>' +

            // Completeness bar
            '<div class="glass-surface" style="padding:16px;margin-bottom:24px;display:flex;align-items:center;gap:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-label);font-size:11px;color:#666;">COMPLETENESS</div>' +
            '<div style="flex-grow:1;height:6px;background:#1A1A1A;border-radius:2px;">' +
            '<div id="sk-progress-bar" style="width:0%;height:100%;background:var(--accent-red-primary);border-radius:2px;transition:width 0.3s;"></div></div>' +
            '<div id="sk-progress-pct" style="font-family:var(--font-mono);font-size:14px;color:#FFF;">0%</div></div>' +

            // Section 1: Financial Accounts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 1 — FINANCIAL ACCOUNTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Banks, investments, retirement, crypto wallets</div>' +
            '<div id="sk-financial-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'financial\')">+ ADD ACCOUNT</button></div>' +

            // Section 2: Insurance Policies
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 2 — INSURANCE POLICIES</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Life, health, home, vehicle, disability</div>' +
            '<div id="sk-insurance-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'insurance\')">+ ADD POLICY</button></div>' +

            // Section 3: Digital Accounts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 3 — DIGITAL ACCOUNTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Email, social media, cloud storage, subscriptions</div>' +
            '<div id="sk-digital-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'digital\')">+ ADD ACCOUNT</button></div>' +

            // Section 4: Important Contacts
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 4 — IMPORTANT CONTACTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Attorney, accountant, doctor, financial advisor, trusted persons</div>' +
            '<div id="sk-contacts-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'contacts\')">+ ADD CONTACT</button></div>' +

            // Section 5: Property and Documents
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 5 — PROPERTY & DOCUMENTS</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Physical locations of deeds, titles, safes, valuables</div>' +
            '<div style="display:grid;gap:12px;">' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">REAL ESTATE — WHERE DEEDS ARE STORED</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="realEstate" rows="2" style="resize:vertical;font-size:13px;" placeholder="Location of deeds, property addresses, mortgage company..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">VEHICLE TITLES — LOCATION AND DETAILS</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="vehicles" rows="2" style="resize:vertical;font-size:13px;" placeholder="Where titles are stored, VINs, loan companies..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">SAFE OR LOCKBOX — LOCATION AND COMBINATION HINT</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="safe" rows="2" style="resize:vertical;font-size:13px;" placeholder="Location of safe, combination hint (NOT the actual combination)..."></textarea></div>' +
            '<div><div style="font-family:var(--font-label);font-size:10px;color:#888;margin-bottom:4px;">OTHER VALUABLES — DESCRIPTION AND LOCATION</div>' +
            '<textarea class="glass-input sk-field" data-section="property" data-field="valuables" rows="2" style="resize:vertical;font-size:13px;" placeholder="Jewelry, collections, heirlooms, storage units..."></textarea></div>' +
            '</div></div>' +

            // Section 6: Personal Messages
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:4px;">SECTION 6 — PERSONAL MESSAGES</div>' +
            '<div style="font-size:12px;color:#666;margin-bottom:16px;">Words for the people who matter most</div>' +
            '<div id="sk-messages-rows"></div>' +
            '<button class="glass-btn interactive" onclick="AppState.tools[\'05\'].addRow(\'messages\')">+ ADD RECIPIENT</button></div>' +

            // Action buttons
            '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px;">' +
            '<button class="glass-btn interactive" id="sk-encrypt-save">ENCRYPT & SAVE LOCAL</button>' +
            '<button class="glass-btn interactive" id="sk-load">LOAD SAVED</button>' +
            '<button class="glass-btn interactive" id="sk-export-rkt">EXPORT .RKT FILE</button>' +
            '<button class="glass-btn interactive" id="sk-export-pdf">EXPORT PDF</button>' +
            '<button class="glass-btn interactive" id="sk-reminder">SET ANNUAL REMINDER</button>' +
            '</div></div>';

        var self = this;

        // Add initial empty rows
        this.addRow('financial');
        this.addRow('insurance');
        this.addRow('digital');
        this.addRow('contacts');
        this.addRow('messages');

        // Live completeness tracking
        main.addEventListener('input', function() { self.updateCompleteness(); });

        document.getElementById('sk-encrypt-save').addEventListener('click', function() { self.encryptAndSave(); });
        document.getElementById('sk-load').addEventListener('click', function() { self.loadSaved(); });
        document.getElementById('sk-export-rkt').addEventListener('click', function() { self.exportRKT(); });
        document.getElementById('sk-export-pdf').addEventListener('click', function() { self.exportPDF(); });
        document.getElementById('sk-reminder').addEventListener('click', function() { self.setReminder(); });

        // Check annual reminder
        this.checkAnnualReminder();
    },

    addRow: function(section) {
        var container = document.getElementById('sk-' + section + '-rows');
        if (!container) return;
        var rowDiv = document.createElement('div');
        rowDiv.className = 'sk-row sk-' + section + '-row';
        rowDiv.style.cssText = 'display:grid;gap:8px;padding:12px;margin-bottom:8px;background:rgba(255,255,255,0.02);border:1px solid #1A1A1A;border-radius:2px;position:relative;';

        var html = '';
        if (section === 'financial') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 100px 1fr 1fr auto';
            html =
                '<input class="glass-input sk-field" data-field="institution" placeholder="Institution name" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="accountType" style="font-size:12px;">' +
                '<option value="">Account type...</option><option value="Bank">Bank</option><option value="Investment">Investment</option>' +
                '<option value="Retirement">Retirement</option><option value="Crypto">Crypto</option><option value="Other">Other</option></select>' +
                '<input class="glass-input sk-field" data-field="last4" placeholder="Last 4" maxlength="4" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="contactPhone" placeholder="Contact phone" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="passwordHint" placeholder="Password hint (NOT password)" style="font-size:12px;">';
        } else if (section === 'insurance') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<select class="glass-input sk-field" data-field="insuranceType" style="font-size:12px;">' +
                '<option value="">Type...</option><option value="Life">Life</option><option value="Health">Health</option>' +
                '<option value="Home">Home</option><option value="Vehicle">Vehicle</option><option value="Disability">Disability</option></select>' +
                '<input class="glass-input sk-field" data-field="company" placeholder="Company name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="policyNumber" placeholder="Policy number" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="agentContact" placeholder="Agent name & contact" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="beneficiary" placeholder="Beneficiary" style="font-size:12px;">';
        } else if (section === 'digital') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<input class="glass-input sk-field" data-field="platform" placeholder="Platform (Gmail, iCloud...)" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="username" placeholder="Username or email" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="passwordHint" placeholder="Password hint" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="deathAction" style="font-size:12px;">' +
                '<option value="">After death...</option><option value="Memorialize">Memorialize</option><option value="Delete">Delete</option>' +
                '<option value="Transfer">Transfer</option><option value="Archive">Archive</option></select>' +
                '<input class="glass-input sk-field" data-field="manager" placeholder="Who manages it" style="font-size:12px;">';
        } else if (section === 'contacts') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr 1fr 1fr 1fr auto';
            html =
                '<select class="glass-input sk-field" data-field="role" style="font-size:12px;">' +
                '<option value="">Role...</option><option value="Attorney">Attorney</option><option value="Accountant">Accountant</option>' +
                '<option value="Doctor">Doctor</option><option value="Employer">Employer</option><option value="Financial Advisor">Financial Advisor</option>' +
                '<option value="Landlord">Landlord</option><option value="Mortgage">Mortgage</option>' +
                '<option value="Trusted Person">Trusted Person</option><option value="Other">Other</option></select>' +
                '<input class="glass-input sk-field" data-field="name" placeholder="Name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="phone" placeholder="Phone" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="instructions" placeholder="What to tell them" style="font-size:12px;">' +
                '<select class="glass-input sk-field" data-field="timing" style="font-size:12px;">' +
                '<option value="">When to contact...</option><option value="Immediately">Immediately</option>' +
                '<option value="Within 24hrs">Within 24hrs</option><option value="Within 1 week">Within 1 week</option>' +
                '<option value="After funeral">After funeral</option></select>';
        } else if (section === 'messages') {
            rowDiv.style.gridTemplateColumns = '1fr 1fr';
            rowDiv.style.gap = '8px';
            html =
                '<input class="glass-input sk-field" data-field="recipientName" placeholder="Recipient name" style="font-size:12px;">' +
                '<input class="glass-input sk-field" data-field="relationship" placeholder="Relationship" style="font-size:12px;">' +
                '<textarea class="glass-input sk-field" data-field="message" rows="4" style="grid-column:1/-1;resize:vertical;font-size:13px;" placeholder="Your personal message to this person..."></textarea>';
        }

        html += '<button class="glass-btn interactive" style="padding:4px 8px;font-size:10px;align-self:start;" onclick="this.parentElement.remove();AppState.tools[\'05\'].updateCompleteness();">REMOVE</button>';
        rowDiv.innerHTML = html;
        container.appendChild(rowDiv);
        this.updateCompleteness();
    },

    updateCompleteness: function() {
        var totalFields = 0;
        var filledFields = 0;
        document.querySelectorAll('.sk-field').forEach(function(el) {
            totalFields++;
            var val = el.value ? el.value.trim() : '';
            if (val.length > 0) filledFields++;
        });
        var pct = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;
        var bar = document.getElementById('sk-progress-bar');
        var label = document.getElementById('sk-progress-pct');
        if (bar) {
            bar.style.width = pct + '%';
            if (pct >= 80) bar.style.background = '#00CC44';
            else if (pct >= 40) bar.style.background = '#FF8800';
            else bar.style.background = 'var(--accent-red-primary)';
        }
        if (label) label.textContent = pct + '%';
    },

    collectData: function() {
        var data = { financial: [], insurance: [], digital: [], contacts: [], property: {}, messages: [] };

        document.querySelectorAll('.sk-financial-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.financial.push(obj);
        });
        document.querySelectorAll('.sk-insurance-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.insurance.push(obj);
        });
        document.querySelectorAll('.sk-digital-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.digital.push(obj);
        });
        document.querySelectorAll('.sk-contacts-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.contacts.push(obj);
        });
        document.querySelectorAll('[data-section="property"]').forEach(function(el) {
            if (el.dataset.field) data.property[el.dataset.field] = el.value;
        });
        document.querySelectorAll('.sk-messages-row').forEach(function(row) {
            var obj = {};
            row.querySelectorAll('.sk-field').forEach(function(el) {
                if (el.dataset.field) obj[el.dataset.field] = el.value;
            });
            if (Object.values(obj).some(function(v) { return v && v.trim(); })) data.messages.push(obj);
        });
        return data;
    },

    restoreData: function(data) {
        var self = this;
        // Clear existing rows
        ['financial', 'insurance', 'digital', 'contacts', 'messages'].forEach(function(sec) {
            var container = document.getElementById('sk-' + sec + '-rows');
            if (container) container.innerHTML = '';
        });

        // Restore financial
        if (data.financial) data.financial.forEach(function(item) {
            self.addRow('financial');
            var rows = document.querySelectorAll('.sk-financial-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore insurance
        if (data.insurance) data.insurance.forEach(function(item) {
            self.addRow('insurance');
            var rows = document.querySelectorAll('.sk-insurance-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore digital
        if (data.digital) data.digital.forEach(function(item) {
            self.addRow('digital');
            var rows = document.querySelectorAll('.sk-digital-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore contacts
        if (data.contacts) data.contacts.forEach(function(item) {
            self.addRow('contacts');
            var rows = document.querySelectorAll('.sk-contacts-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });
        // Restore property
        if (data.property) {
            Object.keys(data.property).forEach(function(k) {
                var el = document.querySelector('[data-section="property"][data-field="' + k + '"]');
                if (el) el.value = data.property[k];
            });
        }
        // Restore messages
        if (data.messages) data.messages.forEach(function(item) {
            self.addRow('messages');
            var rows = document.querySelectorAll('.sk-messages-row');
            var row = rows[rows.length - 1];
            Object.keys(item).forEach(function(k) {
                var el = row.querySelector('[data-field="' + k + '"]');
                if (el) el.value = item[k];
            });
        });

        // Add at least one empty row if sections are empty
        ['financial', 'insurance', 'digital', 'contacts', 'messages'].forEach(function(sec) {
            var container = document.getElementById('sk-' + sec + '-rows');
            if (container && container.children.length === 0) self.addRow(sec);
        });

        this.updateCompleteness();
    },

    encrypt: function(plaintext, passphrase) {
        var enc = new TextEncoder();
        var salt = crypto.getRandomValues(new Uint8Array(16));
        var iv = crypto.getRandomValues(new Uint8Array(12));
        return crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']).then(function(keyMaterial) {
            return crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' },
                keyMaterial,
                { name: 'AES-GCM', length: 256 },
                false, ['encrypt', 'decrypt']
            );
        }).then(function(key) {
            return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, enc.encode(plaintext));
        }).then(function(encrypted) {
            return {
                ciphertext: btoa(String.fromCharCode.apply(null, new Uint8Array(encrypted))),
                salt: btoa(String.fromCharCode.apply(null, salt)),
                iv: btoa(String.fromCharCode.apply(null, iv))
            };
        });
    },

    decrypt: function(stored, passphrase) {
        var enc = new TextEncoder();
        var salt = Uint8Array.from(atob(stored.salt), function(c) { return c.charCodeAt(0); });
        var iv = Uint8Array.from(atob(stored.iv), function(c) { return c.charCodeAt(0); });
        var ct = Uint8Array.from(atob(stored.ciphertext), function(c) { return c.charCodeAt(0); });
        return crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']).then(function(keyMaterial) {
            return crypto.subtle.deriveKey(
                { name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' },
                keyMaterial,
                { name: 'AES-GCM', length: 256 },
                false, ['encrypt', 'decrypt']
            );
        }).then(function(key) {
            return crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, ct);
        }).then(function(decrypted) {
            return JSON.parse(new TextDecoder().decode(decrypted));
        });
    },

    encryptAndSave: function() {
        var self = this;
        var data = this.collectData();
        var hasContent = data.financial.length > 0 || data.insurance.length > 0 || data.digital.length > 0 ||
                         data.contacts.length > 0 || data.messages.length > 0 ||
                         Object.values(data.property).some(function(v) { return v && v.trim(); });
        if (!hasContent) {
            showModal({ title: 'EMPTY KIT', message: 'Fill in at least one section before encrypting.', type: 'alert' });
            return;
        }
        showModal({
            title: 'SET ENCRYPTION PASSPHRASE',
            message: 'This passphrase encrypts your data with AES-256-GCM.\nThere is NO recovery if you forget it.\n\nMinimum 8 characters.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Strong passphrase...',
            confirmText: 'NEXT'
        }).then(function(pass1) {
            if (!pass1 || pass1.length < 8) {
                showModal({ title: 'TOO SHORT', message: 'Minimum 8 characters required.', type: 'alert' });
                return;
            }
            showModal({
                title: 'CONFIRM PASSPHRASE',
                message: 'Enter the same passphrase again to confirm.',
                type: 'prompt', inputType: 'password', inputPlaceholder: 'Confirm passphrase...',
                confirmText: 'ENCRYPT'
            }).then(function(pass2) {
                if (pass1 !== pass2) {
                    showModal({ title: 'MISMATCH', message: 'Passphrases do not match. Try again.', type: 'alert' });
                    return;
                }
                self.encrypt(JSON.stringify(data), pass1).then(function(encrypted) {
                    localStorage.setItem('sk_encrypted', JSON.stringify(encrypted));
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                    AppState.updateStat('processed');
                    showModal({ title: 'ENCRYPTED & SAVED', message: 'Your kit has been encrypted with AES-256-GCM and stored locally.\nIt cannot be read without your passphrase.\n\nConsider exporting a .RKT backup file.', type: 'alert' });
                });
            });
        });
    },

    loadSaved: function() {
        var self = this;
        var stored = localStorage.getItem('sk_encrypted');
        if (!stored) {
            showModal({ title: 'NO DATA', message: 'No encrypted kit found in local storage.', type: 'alert' });
            return;
        }
        showModal({
            title: 'DECRYPT KIT',
            message: 'Enter your encryption passphrase.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Passphrase...',
            confirmText: 'DECRYPT'
        }).then(function(passphrase) {
            if (!passphrase) return;
            var parsed = JSON.parse(stored);
            self.decrypt(parsed, passphrase).then(function(data) {
                self.restoreData(data);
                showModal({ title: 'DECRYPTED', message: 'Kit loaded successfully. All fields restored.', type: 'alert' });
            }).catch(function() {
                showModal({ title: 'DECRYPTION FAILED', message: 'Incorrect passphrase or corrupted data.', type: 'alert' });
            });
        });
    },

    exportRKT: function() {
        var self = this;
        var data = this.collectData();
        showModal({
            title: 'EXPORT .RKT FILE',
            message: 'This creates a self-decrypting HTML file that works offline.\nSet a passphrase for the exported file.',
            type: 'prompt', inputType: 'password', inputPlaceholder: 'Export passphrase...',
            confirmText: 'ENCRYPT & EXPORT'
        }).then(function(passphrase) {
            if (!passphrase || passphrase.length < 8) {
                showModal({ title: 'TOO SHORT', message: 'Minimum 8 characters.', type: 'alert' });
                return;
            }
            self.encrypt(JSON.stringify(data), passphrase).then(function(encrypted) {
                var SCR = '<' + 'script>';
                var SCRC = '</' + 'script>';
                var STY = '<' + 'style>';
                var STYC = '</' + 'style>';

                var rktHtml = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>SurvivorKit — Encrypted Estate Kit</title>' +
                    STY +
                    '*{margin:0;padding:0;box-sizing:border-box;}' +
                    'body{background:#080808;color:#F0F0F0;font-family:"Courier New",monospace;min-height:100vh;}' +
                    '.container{max-width:700px;margin:0 auto;padding:40px 20px;}' +
                    'h1{font-size:24px;color:#CC0000;margin-bottom:8px;letter-spacing:0.05em;}' +
                    'h2{font-size:16px;color:#CC0000;margin:24px 0 12px;border-bottom:1px solid #333;padding-bottom:8px;}' +
                    '.subtitle{font-size:12px;color:#666;margin-bottom:32px;}' +
                    'input[type=password]{width:100%;padding:12px;background:#111;color:#FFF;border:1px solid #333;font-family:inherit;font-size:14px;margin:12px 0;}' +
                    'button{padding:10px 24px;background:#CC0000;color:#FFF;border:none;cursor:pointer;font-family:inherit;font-size:13px;letter-spacing:0.05em;margin-right:8px;margin-bottom:8px;}' +
                    'button:hover{background:#FF1111;}' +
                    '.error{color:#FF4444;font-size:13px;margin-top:8px;}' +
                    '.section{margin-bottom:24px;padding:16px;border:1px solid #222;background:#0A0A0A;}' +
                    '.row{display:grid;grid-template-columns:120px 1fr;gap:8px;padding:4px 0;border-bottom:1px solid #1A1A1A;font-size:13px;}' +
                    '.row-label{color:#888;font-size:11px;text-transform:uppercase;}' +
                    '.row-value{color:#DDD;}' +
                    '.msg-block{border:1px solid #333;padding:16px;margin-bottom:12px;background:#0D0D0D;}' +
                    '.msg-to{color:#CC0000;font-weight:bold;margin-bottom:4px;}' +
                    '.msg-rel{color:#666;font-size:12px;margin-bottom:8px;}' +
                    '.msg-text{color:#CCC;white-space:pre-wrap;line-height:1.6;}' +
                    '#decrypted-content{display:none;}' +
                    '@media print{body{background:#fff;color:#000;}.section{border-color:#ccc;}h1,h2,.msg-to{color:#000;}.row-label{color:#666;}.row-value,.msg-text{color:#333;}}' +
                    STYC + '</head><body><div class="container">' +
                    '<div id="login-view">' +
                    '<h1>SURVIVORKIT</h1>' +
                    '<div class="subtitle">Encrypted Digital Estate Kit &mdash; This file works offline.</div>' +
                    '<input type="password" id="pw" placeholder="Enter decryption passphrase">' +
                    '<div><button onclick="decryptKit()">DECRYPT KIT</button></div>' +
                    '<div id="error" class="error"></div></div>' +
                    '<div id="decrypted-content"><div id="kit-output"></div>' +
                    '<div style="margin-top:32px;padding-top:16px;border-top:1px solid #333;">' +
                    '<button onclick="window.print()">PRINT</button>' +
                    '<button onclick="clearKit()">CLOSE & CLEAR</button></div></div></div>' +
                    SCR +
                    'var PAYLOAD=' + JSON.stringify(encrypted) + ';' +
                    'async function decryptKit(){' +
                    'var p=document.getElementById("pw").value;' +
                    'if(!p){document.getElementById("error").textContent="Enter passphrase.";return;}' +
                    'try{' +
                    'var enc=new TextEncoder();' +
                    'var salt=Uint8Array.from(atob(PAYLOAD.salt),function(c){return c.charCodeAt(0);});' +
                    'var iv=Uint8Array.from(atob(PAYLOAD.iv),function(c){return c.charCodeAt(0);});' +
                    'var ct=Uint8Array.from(atob(PAYLOAD.ciphertext),function(c){return c.charCodeAt(0);});' +
                    'var km=await crypto.subtle.importKey("raw",enc.encode(p),"PBKDF2",false,["deriveKey"]);' +
                    'var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:100000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);' +
                    'var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:iv},key,ct);' +
                    'var data=JSON.parse(new TextDecoder().decode(pt));' +
                    'renderKit(data);' +
                    '}catch(e){document.getElementById("error").textContent="INCORRECT PASSPHRASE";}}' +
                    'function renderKit(d){' +
                    'document.getElementById("login-view").style.display="none";' +
                    'document.getElementById("decrypted-content").style.display="block";' +
                    'var h="<h1>SURVIVORKIT &mdash; DECRYPTED</h1><div class=\\"subtitle\\">Generated: ' + new Date().toISOString().split('T')[0] + '</div>";' +
                    'if(d.financial&&d.financial.length){h+="<h2>FINANCIAL ACCOUNTS</h2><div class=\\"section\\">";' +
                    'd.financial.forEach(function(f){h+="<div class=\\"row\\"><span class=\\"row-label\\">Institution</span><span class=\\"row-value\\">"+esc(f.institution||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Type</span><span class=\\"row-value\\">"+esc(f.accountType||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Last 4</span><span class=\\"row-value\\">"+esc(f.last4||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Contact</span><span class=\\"row-value\\">"+esc(f.contactPhone||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Hint</span><span class=\\"row-value\\">"+esc(f.passwordHint||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.insurance&&d.insurance.length){h+="<h2>INSURANCE POLICIES</h2><div class=\\"section\\">";' +
                    'd.insurance.forEach(function(i){h+="<div class=\\"row\\"><span class=\\"row-label\\">Type</span><span class=\\"row-value\\">"+esc(i.insuranceType||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Company</span><span class=\\"row-value\\">"+esc(i.company||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Policy #</span><span class=\\"row-value\\">"+esc(i.policyNumber||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Agent</span><span class=\\"row-value\\">"+esc(i.agentContact||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Beneficiary</span><span class=\\"row-value\\">"+esc(i.beneficiary||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.digital&&d.digital.length){h+="<h2>DIGITAL ACCOUNTS</h2><div class=\\"section\\">";' +
                    'd.digital.forEach(function(a){h+="<div class=\\"row\\"><span class=\\"row-label\\">Platform</span><span class=\\"row-value\\">"+esc(a.platform||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Username</span><span class=\\"row-value\\">"+esc(a.username||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Hint</span><span class=\\"row-value\\">"+esc(a.passwordHint||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Action</span><span class=\\"row-value\\">"+esc(a.deathAction||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Manager</span><span class=\\"row-value\\">"+esc(a.manager||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.contacts&&d.contacts.length){h+="<h2>IMPORTANT CONTACTS</h2><div class=\\"section\\">";' +
                    'd.contacts.forEach(function(c){h+="<div class=\\"row\\"><span class=\\"row-label\\">Role</span><span class=\\"row-value\\">"+esc(c.role||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Name</span><span class=\\"row-value\\">"+esc(c.name||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Phone</span><span class=\\"row-value\\">"+esc(c.phone||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Instructions</span><span class=\\"row-value\\">"+esc(c.instructions||"")+"</span></div>";' +
                    'h+="<div class=\\"row\\"><span class=\\"row-label\\">Timing</span><span class=\\"row-value\\">"+esc(c.timing||"")+"</span></div>";' +
                    'h+="<div style=\\"border-bottom:2px solid #333;margin:8px 0;\\"></div>";});h+="</div>";}' +
                    'if(d.property){h+="<h2>PROPERTY & DOCUMENTS</h2><div class=\\"section\\">";' +
                    'if(d.property.realEstate)h+="<div class=\\"row\\"><span class=\\"row-label\\">Real Estate</span><span class=\\"row-value\\">"+esc(d.property.realEstate)+"</span></div>";' +
                    'if(d.property.vehicles)h+="<div class=\\"row\\"><span class=\\"row-label\\">Vehicles</span><span class=\\"row-value\\">"+esc(d.property.vehicles)+"</span></div>";' +
                    'if(d.property.safe)h+="<div class=\\"row\\"><span class=\\"row-label\\">Safe/Lockbox</span><span class=\\"row-value\\">"+esc(d.property.safe)+"</span></div>";' +
                    'if(d.property.valuables)h+="<div class=\\"row\\"><span class=\\"row-label\\">Valuables</span><span class=\\"row-value\\">"+esc(d.property.valuables)+"</span></div>";' +
                    'h+="</div>";}' +
                    'if(d.messages&&d.messages.length){h+="<h2>PERSONAL MESSAGES</h2>";' +
                    'd.messages.forEach(function(m){h+="<div class=\\"msg-block\\"><div class=\\"msg-to\\">To: "+esc(m.recipientName||"")+"</div>";' +
                    'h+="<div class=\\"msg-rel\\">"+esc(m.relationship||"")+"</div>";' +
                    'h+="<div class=\\"msg-text\\">"+esc(m.message||"")+"</div></div>";});}' +
                    'document.getElementById("kit-output").innerHTML=h;}' +
                    'function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}' +
                    'function clearKit(){document.getElementById("kit-output").innerHTML="";' +
                    'document.getElementById("decrypted-content").style.display="none";' +
                    'document.getElementById("login-view").style.display="block";' +
                    'document.getElementById("pw").value="";document.getElementById("error").textContent="";}' +
                    SCRC + '</body></html>';

                var blob = new Blob([rktHtml], { type: 'text/html' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'survivorkit_' + new Date().toISOString().split('T')[0] + '.rkt.html';
                a.click();
                AppState.updateStat('processed');
                showModal({ title: 'EXPORTED', message: 'Self-decrypting .RKT file downloaded.\nThis file works offline with zero dependencies.', type: 'alert' });
            });
        });
    },

    exportPDF: function() {
        var jsPDF = window.jspdf ? window.jspdf.jsPDF : null;
        if (!jsPDF) {
            showModal({ title: 'PDF UNAVAILABLE', message: 'jsPDF library not loaded.', type: 'alert' });
            return;
        }
        var data = this.collectData();
        var doc = new jsPDF();
        var y = 20;
        var pageWidth = doc.internal.pageSize.getWidth();

        // Title page
        doc.setFont('courier', 'bold');
        doc.setFontSize(20);
        doc.text('SURVIVOR KIT', 20, y);
        y += 8;
        doc.setDrawColor(204, 0, 0);
        doc.setLineWidth(0.5);
        doc.line(20, y, pageWidth - 20, y);
        y += 10;
        doc.setFontSize(10);
        doc.setFont('courier', 'normal');
        doc.text('CONFIDENTIAL — Generated: ' + new Date().toISOString(), 20, y);
        y += 8;
        doc.text('Encrypted Digital Estate Planning Document', 20, y);
        y += 16;

        function checkPage() {
            if (y > 270) { doc.addPage(); y = 20; }
        }

        function addSection(title) {
            checkPage();
            doc.setFont('courier', 'bold');
            doc.setFontSize(14);
            doc.setTextColor(204, 0, 0);
            doc.text(title, 20, y);
            y += 4;
            doc.setDrawColor(204, 0, 0);
            doc.line(20, y, pageWidth - 20, y);
            y += 8;
            doc.setTextColor(0, 0, 0);
            doc.setFont('courier', 'normal');
            doc.setFontSize(10);
        }

        function addRow(label, value) {
            checkPage();
            doc.setFont('courier', 'bold');
            doc.text(label + ':', 20, y);
            doc.setFont('courier', 'normal');
            var lines = doc.splitTextToSize(value || '(empty)', 120);
            doc.text(lines, 60, y);
            y += Math.max(lines.length * 5, 6);
        }

        // Financial
        if (data.financial.length) {
            addSection('FINANCIAL ACCOUNTS');
            data.financial.forEach(function(f, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Account #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Institution', f.institution);
                addRow('Type', f.accountType);
                addRow('Last 4', f.last4);
                addRow('Contact', f.contactPhone);
                addRow('Hint', f.passwordHint);
                y += 4;
            });
        }

        // Insurance
        if (data.insurance.length) {
            addSection('INSURANCE POLICIES');
            data.insurance.forEach(function(p, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Policy #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Type', p.insuranceType);
                addRow('Company', p.company);
                addRow('Policy #', p.policyNumber);
                addRow('Agent', p.agentContact);
                addRow('Beneficiary', p.beneficiary);
                y += 4;
            });
        }

        // Digital
        if (data.digital.length) {
            addSection('DIGITAL ACCOUNTS');
            data.digital.forEach(function(a, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Account #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Platform', a.platform);
                addRow('Username', a.username);
                addRow('Hint', a.passwordHint);
                addRow('Action', a.deathAction);
                addRow('Manager', a.manager);
                y += 4;
            });
        }

        // Contacts
        if (data.contacts.length) {
            addSection('IMPORTANT CONTACTS');
            data.contacts.forEach(function(c, i) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('Contact #' + (i + 1), 20, y); y += 6;
                doc.setFont('courier', 'normal');
                addRow('Role', c.role);
                addRow('Name', c.name);
                addRow('Phone', c.phone);
                addRow('Instructions', c.instructions);
                addRow('Timing', c.timing);
                y += 4;
            });
        }

        // Property
        var prop = data.property;
        if (prop.realEstate || prop.vehicles || prop.safe || prop.valuables) {
            addSection('PROPERTY & DOCUMENTS');
            if (prop.realEstate) addRow('Real Estate', prop.realEstate);
            if (prop.vehicles) addRow('Vehicles', prop.vehicles);
            if (prop.safe) addRow('Safe/Lockbox', prop.safe);
            if (prop.valuables) addRow('Valuables', prop.valuables);
        }

        // Messages
        if (data.messages.length) {
            addSection('PERSONAL MESSAGES');
            data.messages.forEach(function(m) {
                checkPage();
                doc.setFont('courier', 'bold');
                doc.text('To: ' + (m.recipientName || '') + ' (' + (m.relationship || '') + ')', 20, y);
                y += 6;
                doc.setFont('courier', 'normal');
                var lines = doc.splitTextToSize(m.message || '', 170);
                lines.forEach(function(line) {
                    checkPage();
                    doc.text(line, 20, y);
                    y += 5;
                });
                y += 6;
            });
        }

        doc.save('survivorkit_' + new Date().toISOString().split('T')[0] + '.pdf');
        AppState.updateStat('processed');
    },

    setReminder: function() {
        if ('Notification' in window) {
            Notification.requestPermission().then(function(perm) {
                if (perm === 'granted') {
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                    showModal({
                        title: 'REMINDER SET',
                        message: 'Your kit was last updated today.\nYou will see a reminder banner when 365 days have passed.\nKeep this browser profile active.',
                        type: 'alert'
                    });
                } else {
                    showModal({ title: 'NOTIFICATIONS BLOCKED', message: 'Enable browser notifications to use this feature.\nThe annual banner will still appear in the tool.', type: 'alert' });
                    localStorage.setItem('sk_last_updated', new Date().toISOString());
                }
            });
        } else {
            localStorage.setItem('sk_last_updated', new Date().toISOString());
            showModal({ title: 'REMINDER SET', message: 'Annual review date recorded.\nThe banner will appear when 365 days have passed.', type: 'alert' });
        }
    },

    checkAnnualReminder: function() {
        var lastUpdated = localStorage.getItem('sk_last_updated');
        var graceUntil = localStorage.getItem('sk_reminder_grace');
        if (!lastUpdated) return;

        var daysSince = Math.floor((Date.now() - new Date(lastUpdated).getTime()) / 86400000);
        if (graceUntil && Date.now() < new Date(graceUntil).getTime()) return;

        if (daysSince >= 365) {
            var banner = document.getElementById('sk-annual-banner');
            if (banner) {
                banner.style.display = 'block';
                banner.innerHTML = '';
                
                var t = document.createElement('div');
                t.textContent = '\u26A0 ANNUAL REVIEW DUE \u2014 Your kit was last updated ' + daysSince + ' days ago. Details change. People change. Update your kit.';
                banner.appendChild(t);
                
                var c = document.createElement('div');
                c.style.marginTop = '8px';
                
                var b1 = document.createElement('button');
                b1.className = 'glass-btn interactive';
                b1.style = 'margin-right:8px;padding:4px 12px;font-size:11px;';
                b1.textContent = 'UPDATE NOW';
                b1.onclick = function() { document.querySelector('.sk-financial-row .sk-field').focus(); banner.style.display = 'none'; };
                c.appendChild(b1);
                
                var b2 = document.createElement('button');
                b2.className = 'glass-btn interactive';
                b2.style = 'padding:4px 12px;font-size:11px;';
                b2.textContent = 'REMIND IN 30 DAYS';
                b2.onclick = function() { localStorage.setItem('sk_reminder_grace', new Date(Date.now() + 30*86400000).toISOString()); banner.style.display = 'none'; };
                c.appendChild(b2);
                
                banner.appendChild(c);
            }
        }
    },

    cleanup: function() { this._state = { completeness: 0 }; }
});
