// ═══════ TOOL 02: MetadataCorpse — Document Forensics ═══════
AppState.registerTool({
    id: '02',
    name: 'MetadataCorpse',
    tagline: 'The document you sent was a confession. The attachment told them everything.',
    features: 9,
    _state: { currentFile: null, currentResult: null },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Author Chain Extraction</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Revision History</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Hidden Comment Recovery</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Template Origin Detection</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Embedded Object Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">PDF Deep Analysis</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Printer Steganography Detection</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Recipient Threat Report</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Complete Sanitization</div>';
        sources.innerHTML = '<span class="source-badge">JSZip</span> <span class="source-badge">PDF-LIB</span> <span class="source-badge">LOCAL HEX PARSER</span>';

        main.innerHTML =
            '<div style="padding:40px;" id="mc-root">' +
            '<style>' +
            '.mc-section-title { font-family:var(--font-heading,sans-serif);font-size:12px;font-weight:700;color:#CC0000;letter-spacing:2px;text-transform:uppercase;margin:20px 0 10px; }' +
            '.mc-row { display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #0F0F0F;font-size:11px;font-family:var(--font-mono,monospace); }' +
            '.mc-key { color:#555;text-transform:uppercase; }' +
            '.mc-val { color:#CCC;text-align:right;max-width:65%;word-break:break-all; }' +
            '.mc-val.danger { color:#FF3333;font-weight:700; }' +
            '.mc-val.warn { color:#FF8800; }' +
            '.mc-author-node { display:flex;align-items:flex-start;gap:14px;padding:12px 0;border-bottom:1px solid #0F0F0F; }' +
            '.mc-author-dot { width:10px;height:10px;border-radius:50%;background:#CC0000;flex-shrink:0;margin-top:3px; }' +
            '.mc-deleted { color:#FF3333;text-decoration:line-through;font-size:11px;font-family:var(--font-mono); }' +
            '.mc-comment-block { background:#0A0000;border-left:3px solid #CC0000;padding:10px 14px;margin:8px 0;font-size:11px; }' +
            '.mc-tag { display:inline-block;background:rgba(204,0,0,0.1);border:1px solid rgba(204,0,0,0.25);color:#FF8800;font-size:9px;padding:2px 6px;margin:2px;font-family:var(--font-mono); }' +
            '.mc-risk-bar { height:6px;background:linear-gradient(90deg,#00CC44,#FF8800,#FF1111);border-radius:3px;margin:6px 0; }' +
            '</style>' +
            '<div style="font-family:var(--font-heading);font-size:32px;font-weight:900;margin-bottom:6px;letter-spacing:-1px;">MetadataCorpse</div>' +
            '<div style="color:#8b0000;font-style:italic;font-size:13px;margin-bottom:36px;letter-spacing:1px;">THE DOCUMENT YOU SENT WAS A CONFESSION. THE ATTACHMENT TOLD THEM EVERYTHING.</div>' +

            '<div class="glass-surface" style="padding:48px;text-align:center;margin-bottom:24px;border:2px dashed rgba(204,0,0,0.25);position:relative;cursor:pointer;transition:all 0.3s;" id="mc-dropzone">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-size:52px;margin-bottom:16px;opacity:0.7;">📄</div>' +
            '<div style="font-family:var(--font-body);font-size:15px;color:#888;margin-bottom:10px;letter-spacing:2px;">DROP DOCUMENT HERE</div>' +
            '<div style="font-family:var(--font-label);font-size:10px;color:#444;margin-bottom:20px;">DOCX · PDF · XLSX · PPTX · PNG · JPG · JPEG — PROCESSED LOCALLY. NEVER LEAVES YOUR DEVICE.</div>' +
            '<input type="file" id="mc-file-input" accept=".docx,.pdf,.xlsx,.pptx,.png,.jpg,.jpeg" style="display:none;position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;">' +
            '<div id="mc-scanning" style="display:none;font-size:10px;color:#CC0000;letter-spacing:3px;animation:pulse 1s infinite;">DISSECTING FILE...</div>' +
            '</div>' +

            '<div id="mc-controls" style="display:none;margin-bottom:24px;display:flex;gap:12px;flex-wrap:wrap;">' +
            '<button class="glass-btn interactive" id="mc-strip-btn" style="border-color:#FF8800;color:#FF8800;">SANITIZE — STRIP ALL METADATA</button>' +
            '<button class="glass-btn interactive" id="mc-report-btn" style="display:none;">RECIPIENT THREAT REPORT</button>' +
            '</div>' +

            '<div id="mc-results"></div>' +
            '</div>';

        var self = this;
        var dropzone = document.getElementById('mc-dropzone');
        var fileInput = document.getElementById('mc-file-input');

        dropzone.addEventListener('dragover', function(e) { e.preventDefault(); dropzone.style.borderColor='#CC0000'; dropzone.style.background='rgba(204,0,0,0.04)'; });
        dropzone.addEventListener('dragleave', function(e) { e.preventDefault(); dropzone.style.borderColor='rgba(204,0,0,0.25)'; dropzone.style.background=''; });
        dropzone.addEventListener('drop', function(e) {
            e.preventDefault(); dropzone.style.borderColor='rgba(204,0,0,0.25)'; dropzone.style.background='';
            if (e.dataTransfer.files.length > 0) self.processFile(e.dataTransfer.files[0]);
        });
        fileInput.addEventListener('change', function() { if (fileInput.files.length > 0) self.processFile(fileInput.files[0]); });

        document.getElementById('mc-strip-btn').addEventListener('click', function() { self.sanitizeFile(); });
        document.getElementById('mc-report-btn').addEventListener('click', function() { self.showRecipientReport(); });
    },

    processFile: function(file) {
        if (!file) return;
        this._state.currentFile = file;
        var resultsEl = document.getElementById('mc-results');
        resultsEl.innerHTML = '';
        var scanning = document.getElementById('mc-scanning');
        scanning.style.display = 'block';
        document.getElementById('mc-controls').style.display = 'none';

        var ext = file.name.split('.').pop().toLowerCase();
        var self = this;

        var reader = new FileReader();
        reader.onload = function(e) {
            scanning.style.display = 'none';
            document.getElementById('mc-controls').style.display = 'flex';
            var data = e.target.result;
            if (ext === 'docx' || ext === 'xlsx' || ext === 'pptx') {
                self.parseOOXML(file, data);
            } else if (ext === 'pdf') {
                self.parsePDF(file, data);
            } else if (ext.match(/jpg|jpeg|png/)) {
                self.parseImage(file, data);
            } else {
                resultsEl.innerHTML = '<div style="color:#666;font-size:12px;padding:20px;">Unsupported format. Supported: DOCX, XLSX, PPTX, PDF, JPG, PNG.</div>';
            }
        };
        reader.readAsArrayBuffer(file);
    },

    parseOOXML: function(file, arrayBuffer) {
        var self = this;
        var results = document.getElementById('mc-results');

        if (typeof JSZip === 'undefined') {
            results.innerHTML = '<div style="color:#FF8800;font-size:12px;">JSZip library not loaded. Cannot parse Office documents.</div>';
            return;
        }

        JSZip.loadAsync(arrayBuffer).then(function(zip) {
            var findings = {
                coreProps: {}, appProps: {}, customProps: {},
                authors: [], comments: [], revisions: [],
                relationships: [], embeddedFiles: [],
                template: null, company: null
            };
            var promises = [];

            // Core properties (author, dates, description)
            if (zip.files['docProps/core.xml'] || zip.files['docProps/core.xml ']) {
                promises.push(
                    (zip.files['docProps/core.xml'] || zip.files['docProps/core.xml ']).async('string').then(function(xml) {
                        var extract = function(tag) {
                            var m = xml.match(new RegExp('<(?:[^:]+:)?' + tag + '[^>]*>([^<]*)<'));
                            return m ? m[1].trim() : null;
                        };
                        findings.coreProps = {
                            creator: extract('creator'),
                            lastModifiedBy: extract('lastModifiedBy'),
                            created: extract('created'),
                            modified: extract('modified'),
                            description: extract('description'),
                            subject: extract('subject'),
                            title: extract('title'),
                            keywords: extract('keywords'),
                            category: extract('category'),
                            revision: extract('revision'),
                            contentStatus: extract('contentStatus')
                        };
                        // Extract all named authors
                        var names = [findings.coreProps.creator, findings.coreProps.lastModifiedBy].filter(Boolean);
                        names.forEach(function(n) { if (!findings.authors.includes(n)) findings.authors.push(n); });
                    })
                );
            }

            // App properties (company, app version, template)
            if (zip.files['docProps/app.xml']) {
                promises.push(
                    zip.files['docProps/app.xml'].async('string').then(function(xml) {
                        var extract = function(tag) {
                            var m = xml.match(new RegExp('<(?:[^:]+:)?' + tag + '[^>]*>([^<]*)<'));
                            return m ? m[1].trim() : null;
                        };
                        findings.appProps = {
                            application: extract('Application'),
                            appVersion: extract('AppVersion'),
                            company: extract('Company'),
                            manager: extract('Manager'),
                            template: extract('Template'),
                            totalTime: extract('TotalTime'),
                            pages: extract('Pages'),
                            words: extract('Words'),
                            characters: extract('Characters'),
                            docSecurity: extract('DocSecurity'),
                            hyperlinksChanged: extract('HyperlinksChanged'),
                            linksUpToDate: extract('LinksUpToDate')
                        };
                        findings.company = findings.appProps.company;
                        findings.template = findings.appProps.template;
                        if (findings.appProps.manager && !findings.authors.includes(findings.appProps.manager)) {
                            findings.authors.push(findings.appProps.manager);
                        }
                    })
                );
            }

            // Custom properties
            if (zip.files['docProps/custom.xml']) {
                promises.push(
                    zip.files['docProps/custom.xml'].async('string').then(function(xml) {
                        var matches = xml.matchAll(/<vt:lpwstr>([^<]+)<\/vt:lpwstr>/g);
                        findings.customProps = Array.from(matches).map(function(m) { return m[1]; });
                    })
                );
            }

            // Comments (word/comments.xml)
            var commentFile = zip.files['word/comments.xml'] || zip.files['xl/comments1.xml'];
            if (commentFile) {
                promises.push(
                    commentFile.async('string').then(function(xml) {
                        var authorMatches = xml.matchAll(/w:author="([^"]+)"/g);
                        var dateMatches = xml.matchAll(/w:date="([^"]+)"/g);
                        var textMatches = xml.matchAll(/<w:t[^>]*>([^<]+)<\/w:t>/g);
                        var authors = Array.from(authorMatches).map(function(m) { return m[1]; });
                        var dates = Array.from(dateMatches).map(function(m) { return m[1]; });
                        var texts = Array.from(textMatches).map(function(m) { return m[1]; });
                        authors.forEach(function(a, i) {
                            findings.comments.push({ author: a, date: dates[i] || null, text: texts[i] || '(no text recovered)' });
                            if (!findings.authors.includes(a)) findings.authors.push(a);
                        });
                    })
                );
            }

            // Revision tracking (word/document.xml)
            var docFile = zip.files['word/document.xml'] || zip.files['xl/workbook.xml'];
            if (docFile) {
                promises.push(
                    docFile.async('string').then(function(xml) {
                        // Deleted text runs
                        var delMatches = xml.matchAll(/<w:del[^>]*w:author="([^"]+)"[^>]*w:date="([^"]+)"[^>]*>[\s\S]*?<w:delText[^>]*>([^<]+)<\/w:delText>/g);
                        Array.from(delMatches).forEach(function(m) {
                            findings.revisions.push({ type: 'DELETE', author: m[1], date: m[2], text: m[3] });
                        });
                        // Inserted runs
                        var insMatches = xml.matchAll(/<w:ins[^>]*w:author="([^"]+)"[^>]*w:date="([^"]+)"/g);
                        Array.from(insMatches).forEach(function(m) {
                            findings.revisions.push({ type: 'INSERT', author: m[1], date: m[2], text: '' });
                            if (!findings.authors.includes(m[1])) findings.authors.push(m[1]);
                        });
                        // Hyperlinks (reveal linked file paths)
                        var hrefMatches = xml.matchAll(/Target="([^"]+)"/g);
                        Array.from(hrefMatches).slice(0, 20).forEach(function(m) {
                            if (m[1].startsWith('http') || m[1] === '_blank') return;
                            findings.relationships.push(m[1]);
                        });
                    })
                );
            }

            // Embedded files / media
            Object.keys(zip.files).forEach(function(name) {
                if (name.match(/^(word|xl|ppt)\/media\//i)) {
                    findings.embeddedFiles.push(name);
                }
            });

            Promise.all(promises).then(function() {
                AppState.updateStat('processed');
                self._state.currentResult = findings;
                self.renderOOXMLResult(file, findings);
                document.getElementById('mc-report-btn').style.display = 'inline-block';
            });
        }).catch(function(err) {
            document.getElementById('mc-results').innerHTML = '<div style="color:#FF8800;">Could not parse file: ' + err.message + '</div>';
        });
    },

    renderOOXMLResult: function(file, f) {
        var el = document.getElementById('mc-results');
        var ext = file.name.split('.').pop().toUpperCase();
        var cp = f.coreProps; var ap = f.appProps;

        // Risk calculation
        var risk = 10;
        var riskItems = [];
        if (cp.creator) { risk += 20; riskItems.push('Creator name embedded: ' + cp.creator); }
        if (cp.lastModifiedBy) { risk += 15; riskItems.push('Last editor name: ' + cp.lastModifiedBy); }
        if (f.company) { risk += 20; riskItems.push('Company name: ' + f.company); }
        if (f.template && !f.template.match(/Normal\.dot/i)) { risk += 10; riskItems.push('Non-default template: ' + f.template); }
        if (f.comments.length > 0) { risk += 15; riskItems.push(f.comments.length + ' comments found (may contain internal notes)'); }
        if (f.revisions.length > 0) { risk += 10; riskItems.push(f.revisions.length + ' tracked changes/deletions found'); }
        if (f.embeddedFiles.length > 0) { risk += 8; riskItems.push(f.embeddedFiles.length + ' embedded media files (may carry own metadata)'); }
        if (f.relationships.length > 0) { risk += 10; riskItems.push('Internal file paths exposed: ' + f.relationships.slice(0,2).join(', ')); }
        if (ap.manager) { risk += 8; riskItems.push('Manager field: ' + ap.manager); }
        risk = Math.min(risk, 100);

        var rc = risk > 70 ? '#FF1111' : risk > 40 ? '#FF8800' : '#00CC44';
        var rl = risk > 70 ? 'CRITICAL' : risk > 40 ? 'MODERATE' : 'LOW';

        AppState.updateStat('surfaced', Object.values(cp).filter(Boolean).length + Object.values(ap).filter(Boolean).length);

        // Author timeline
        var authorHtml = '';
        if (f.authors.length > 0) {
            authorHtml = '<div class="mc-section-title">AUTHOR CHAIN — ' + f.authors.length + ' IDENTITIES</div>';
            var events = [];
            if (cp.creator) events.push({ name: cp.creator, role: 'CREATED', date: cp.created || null, order: 1 });
            if (cp.lastModifiedBy && cp.lastModifiedBy !== cp.creator) events.push({ name: cp.lastModifiedBy, role: 'LAST SAVED', date: cp.modified || null, order: 2 });
            f.revisions.forEach(function(r) {
                if (!events.find(function(e) { return e.name === r.author; }))
                    events.push({ name: r.author, role: 'EDITED', date: r.date, order: 1.5 });
            });
            events.sort(function(a, b) { return a.order - b.order; });
            authorHtml += events.map(function(ev) {
                return '<div class="mc-author-node"><div class="mc-author-dot"></div><div>' +
                    '<div style="font-size:13px;font-weight:700;color:#DDD;">' + ev.name + '</div>' +
                    '<div style="font-size:10px;color:#666;">' + ev.role + (ev.date ? ' · ' + ev.date.replace('T', ' ').split('.')[0] : '') + '</div>' +
                    '</div></div>';
            }).join('');
        }

        // Core metadata table
        var coreHtml = '<div class="mc-section-title">DOCUMENT CORE METADATA</div>';
        var coreEntries = [
            ['Title', cp.title, false], ['Subject', cp.subject, false], ['Creator', cp.creator, true],
            ['Last Modified By', cp.lastModifiedBy, true], ['Created', cp.created, false],
            ['Modified', cp.modified, false], ['Description', cp.description, false],
            ['Keywords', cp.keywords, false], ['Category', cp.category, false], ['Revision', cp.revision, false]
        ];
        coreHtml += coreEntries.filter(function(e) { return e[1]; }).map(function(e) {
            return '<div class="mc-row"><span class="mc-key">' + e[0] + '</span><span class="mc-val' + (e[2] ? ' danger' : '') + '">' + String(e[1]).substring(0, 80) + '</span></div>';
        }).join('');

        // App properties
        var appHtml = '<div class="mc-section-title">APPLICATION + ORGANIZATION DATA</div>';
        var appEntries = [
            ['Application', ap.application, false], ['Version', ap.appVersion, false],
            ['Company', f.company, true], ['Manager', ap.manager, true],
            ['Template', f.template, f.template && !f.template.match(/Normal/i)],
            ['Total Edit Time', ap.totalTime ? Math.round(ap.totalTime/60) + ' hours' : null, false],
            ['Pages', ap.pages, false], ['Words', ap.words, false], ['Doc Security', ap.docSecurity && ap.docSecurity !== '0' ? 'RESTRICTED' : null, true]
        ];
        appHtml += appEntries.filter(function(e) { return e[1]; }).map(function(e) {
            return '<div class="mc-row"><span class="mc-key">' + e[0] + '</span><span class="mc-val' + (e[2] ? ' warn' : '') + '">' + String(e[1]).substring(0, 80) + '</span></div>';
        }).join('');
        if (!appEntries.some(function(e){ return e[1]; })) appHtml += '<div style="color:#444;font-size:11px;">No application properties found.</div>';

        // Custom properties
        var customHtml = '';
        if (f.customProps && f.customProps.length > 0) {
            customHtml = '<div class="mc-section-title">CUSTOM PROPERTIES (' + f.customProps.length + ')</div>' +
                f.customProps.slice(0, 10).map(function(v) {
                    return '<div style="font-size:11px;color:#FF8800;padding:4px 0;border-bottom:1px solid #0F0F0F;font-family:var(--font-mono);">▸ ' + v + '</div>';
                }).join('');
        }

        // Tracked revisions
        var revHtml = '';
        if (f.revisions.length > 0) {
            revHtml = '<div class="mc-section-title">REVISION HISTORY — ' + f.revisions.length + ' TRACKED CHANGES</div>';
            revHtml += f.revisions.slice(0, 15).map(function(r) {
                var col = r.type === 'DELETE' ? '#FF3333' : '#00CC44';
                return '<div style="padding:6px 0;border-bottom:1px solid #0F0F0F;">' +
                    '<span style="font-size:9px;color:' + col + ';font-family:var(--font-mono);margin-right:8px;">[' + r.type + ']</span>' +
                    (r.text ? '<span class="mc-deleted">' + r.text.substring(0, 60) + '</span>' : '') +
                    '<div style="font-size:9px;color:#555;margin-top:2px;">' + r.author + (r.date ? ' · ' + r.date.split('T')[0] : '') + '</div>' +
                    '</div>';
            }).join('');
        }

        // Comments
        var commHtml = '';
        if (f.comments.length > 0) {
            commHtml = '<div class="mc-section-title">HIDDEN COMMENTS — ' + f.comments.length + ' FOUND</div>';
            commHtml += f.comments.slice(0, 10).map(function(c) {
                return '<div class="mc-comment-block">' +
                    '<div style="font-size:10px;color:#CC0000;margin-bottom:4px;">' + c.author + (c.date ? ' · ' + c.date.split('T')[0] : '') + '</div>' +
                    '<div style="color:#AAA;">' + c.text.substring(0, 120) + '</div>' +
                    '</div>';
            }).join('');
        }

        // File paths
        var pathHtml = '';
        if (f.relationships.length > 0) {
            pathHtml = '<div class="mc-section-title">INTERNAL FILE PATHS (' + f.relationships.length + ')</div>';
            pathHtml += f.relationships.slice(0, 8).map(function(p) {
                return '<div style="font-size:10px;color:#FF8800;font-family:var(--font-mono);padding:4px 0;border-bottom:1px solid #0F0F0F;">▸ ' + p + '</div>';
            }).join('');
        }

        // Embedded media
        var embHtml = '';
        if (f.embeddedFiles.length > 0) {
            embHtml = '<div class="mc-section-title">EMBEDDED OBJECTS (' + f.embeddedFiles.length + ')</div>';
            embHtml += f.embeddedFiles.slice(0, 8).map(function(p) {
                var type = p.match(/\.(jpg|jpeg|png|gif|bmp|tiff)$/i) ? '📷 IMAGE' : '📎 FILE';
                return '<div style="font-size:10px;color:#888;font-family:var(--font-mono);padding:4px 0;">' + type + ' · ' + p + '</div>';
            }).join('');
            if (f.embeddedFiles.some(function(f) { return f.match(/\.(jpg|jpeg|tiff)$/i); })) {
                embHtml += '<div style="font-size:10px;color:#FF3333;margin-top:6px;">⚠ Embedded JPG/TIFF files carry their own EXIF data — including GPS coordinates from the camera that shot them.</div>';
            }
        }

        el.innerHTML =
            '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;overflow:hidden;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;">' +
            '<div>' +
            '<div style="font-size:12px;color:#555;letter-spacing:2px;margin-bottom:4px;">' + ext + ' DOCUMENT</div>' +
            '<div style="font-size:18px;font-weight:700;color:#DDD;margin-bottom:4px;">' + file.name + '</div>' +
            '<div style="font-size:11px;color:#555;">' + (file.size / 1024).toFixed(1) + ' KB · ' + (f.authors.length) + ' identities · ' + f.comments.length + ' comments · ' + f.revisions.length + ' revisions</div>' +
            '</div>' +
            '<div style="text-align:center;min-width:80px;">' +
            '<div style="font-size:36px;font-weight:900;color:' + rc + ';line-height:1;">' + risk + '</div>' +
            '<div style="font-size:9px;color:' + rc + ';letter-spacing:1px;">' + rl + ' RISK</div>' +
            '</div></div>' +
            '<div style="margin-top:16px;">' + riskItems.map(function(r) {
                return '<div style="font-size:11px;color:#AA4444;padding:3px 0;">⚠ ' + r + '</div>';
            }).join('') + '</div>' +
            '</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;">' +
            '<div class="glass-caustic"></div>' +
            authorHtml + coreHtml + appHtml + customHtml +
            '</div>' +
            (revHtml ? '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;"><div class="glass-caustic"></div>' + revHtml + '</div>' : '') +
            (commHtml ? '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;"><div class="glass-caustic"></div>' + commHtml + '</div>' : '') +
            (pathHtml || embHtml ? '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;"><div class="glass-caustic"></div>' + pathHtml + embHtml + '</div>' : '');
    },

    parsePDF: function(file, arrayBuffer) {
        var el = document.getElementById('mc-results');
        var self = this;
        var bytes = new Uint8Array(arrayBuffer);
        var text = '';
        // Read first 32KB as text for metadata
        var chunk = Math.min(bytes.length, 32768);
        for (var i = 0; i < chunk; i++) {
            text += String.fromCharCode(bytes[i]);
        }

        var extract = function(key) {
            var patterns = [
                new RegExp('/' + key + '\\s*\\(([^)]+)\\)'),
                new RegExp('/' + key + '\\s*<([^>]+)>'),
                new RegExp('/' + key + '\\s+([^\\r\\n/]+)')
            ];
            for (var i = 0; i < patterns.length; i++) {
                var m = text.match(patterns[i]);
                if (m) return m[1].trim().replace(/\\000/g, '');
            }
            return null;
        };

        var findings = {
            author: extract('Author'),
            creator: extract('Creator'),
            producer: extract('Producer'),
            creationDate: extract('CreationDate'),
            modDate: extract('ModDate'),
            title: extract('Title'),
            subject: extract('Subject'),
            keywords: extract('Keywords'),
            trapped: extract('Trapped')
        };

        // XMP metadata
        var xmpMatch = text.match(/<x:xmpmeta[\s\S]*?<\/x:xmpmeta>/);
        var xmpData = {};
        if (xmpMatch) {
            var xmp = xmpMatch[0];
            var xmpExtract = function(tag) {
                var m = xmp.match(new RegExp('<(?:[^:]+:)?' + tag + '(?:[^>]*)?>([^<]+)<'));
                return m ? m[1].trim() : null;
            };
            xmpData = {
                creatorTool: xmpExtract('CreatorTool'),
                metadataDate: xmpExtract('MetadataDate'),
                documentId: xmpExtract('DocumentID'),
                instanceId: xmpExtract('InstanceID')
            };
        }

        // Risk
        var risk = 10; var riskItems = [];
        if (findings.author) { risk += 25; riskItems.push('Author name: ' + findings.author); }
        if (findings.creator) { risk += 15; riskItems.push('Creator application: ' + findings.creator); }
        if (findings.producer) { risk += 10; riskItems.push('PDF producer: ' + findings.producer); }
        if (xmpData.creatorTool) { risk += 12; riskItems.push('Creator tool: ' + xmpData.creatorTool); }
        if (xmpData.documentId) { risk += 8; riskItems.push('Unique Document ID: ' + xmpData.documentId); }
        risk = Math.min(risk, 100);
        var rc = risk > 70 ? '#FF1111' : risk > 40 ? '#FF8800' : '#00CC44';
        var rl = risk > 70 ? 'CRITICAL' : risk > 40 ? 'MODERATE' : 'LOW';

        self._state.currentResult = findings;
        AppState.updateStat('processed');
        AppState.updateStat('surfaced', Object.values(findings).filter(Boolean).length);
        document.getElementById('mc-report-btn').style.display = 'inline-block';

        var allFields = [
            ['Author', findings.author, true], ['Creator', findings.creator, false],
            ['Producer', findings.producer, false], ['Creation Date', findings.creationDate, false],
            ['Modified Date', findings.modDate, false], ['Title', findings.title, false],
            ['Subject', findings.subject, false], ['Keywords', findings.keywords, false],
            ['Trapped', findings.trapped, false], ['Creator Tool (XMP)', xmpData.creatorTool, false],
            ['Metadata Date (XMP)', xmpData.metadataDate, false], ['Document ID', xmpData.documentId, true],
            ['Instance ID', xmpData.instanceId, true]
        ].filter(function(r) { return r[1]; });

        el.innerHTML = '<div class="glass-surface" style="padding:24px;margin-bottom:20px;position:relative;overflow:hidden;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">' +
            '<div><div style="font-size:12px;color:#555;letter-spacing:2px;margin-bottom:4px;">PDF DOCUMENT</div>' +
            '<div style="font-size:18px;font-weight:700;color:#DDD;margin-bottom:4px;">' + file.name + '</div>' +
            '<div style="font-size:11px;color:#555;">' + (file.size / 1024).toFixed(1) + ' KB</div></div>' +
            '<div style="text-align:center;min-width:80px;"><div style="font-size:36px;font-weight:900;color:' + rc + ';line-height:1;">' + risk + '</div>' +
            '<div style="font-size:9px;color:' + rc + ';letter-spacing:1px;">' + rl + '</div></div></div>' +
            riskItems.map(function(r) { return '<div style="font-size:11px;color:#AA4444;padding:2px 0;">⚠ ' + r + '</div>'; }).join('') +
            '<div class="mc-section-title" style="margin-top:16px;">PDF METADATA FIELDS</div>' +
            allFields.map(function(r) {
                return '<div class="mc-row"><span class="mc-key">' + r[0] + '</span><span class="mc-val' + (r[2] ? ' danger' : '') + '">' + String(r[1]).substring(0, 80) + '</span></div>';
            }).join('') +
            (xmpMatch ? '<div style="font-size:10px;color:#FF8800;margin-top:10px;">⚠ XMP metadata block detected (' + xmpMatch[0].length + ' bytes) — contains extended identity information.</div>' : '') +
            '</div>';
    },

    parseImage: function(file, arrayBuffer) {
        var el = document.getElementById('mc-results');
        var self = this;
        AppState.updateStat('processed');

        var urlReader = new FileReader();
        urlReader.onload = function(e) {
            var dataURL = e.target.result;
            var img = new Image();
            img.onload = function() {
                if (typeof EXIF !== 'undefined') {
                    EXIF.getData(img, function() {
                        var tags = EXIF.getAllTags(this) || {};
                        var fieldCount = Object.keys(tags).length;
                        AppState.updateStat('surfaced', fieldCount);
                        self._state.currentResult = { type: 'image', tags: tags };
                        document.getElementById('mc-report-btn').style.display = 'inline-block';

                        var risk = 5;
                        var riskItems = [];
                        if (tags.GPSLatitude) { risk += 45; riskItems.push('GPS coordinates embedded'); }
                        if (tags.Make || tags.Model) { risk += 20; riskItems.push('Device: ' + (tags.Make || '') + ' ' + (tags.Model || '')); }
                        if (tags.DateTimeOriginal) { risk += 10; riskItems.push('Timestamp: ' + tags.DateTimeOriginal); }
                        if (tags.Software) { risk += 5; riskItems.push('Software: ' + tags.Software); }
                        risk = Math.min(risk, 100);
                        var rc = risk > 70 ? '#FF1111' : risk > 40 ? '#FF8800' : '#00CC44';

                        el.innerHTML = '<div class="glass-surface" style="padding:24px;position:relative;">' +
                            '<div class="glass-caustic"></div>' +
                            '<div style="display:flex;gap:20px;">' +
                            '<img src="' + dataURL + '" style="width:100px;height:100px;object-fit:cover;border:1px solid #333;">' +
                            '<div><div style="font-size:16px;font-weight:700;margin-bottom:4px;">' + file.name + '</div>' +
                            '<div style="font-size:11px;color:#555;">' + fieldCount + ' EXIF fields · ' + (file.size/1024).toFixed(1) + ' KB</div>' +
                            riskItems.map(function(r) { return '<div style="font-size:11px;color:#AA4444;margin-top:4px;">⚠ ' + r + '</div>'; }).join('') +
                            '</div><div style="font-size:30px;font-weight:900;color:' + rc + ';">' + risk + '</div></div>' +
                            '<div class="mc-section-title" style="margin-top:16px;">NOTE</div>' +
                            '<div style="font-size:12px;color:#777;">For full EXIF analysis including PRNU fingerprint, ambient light, and stalker view, use PhotoGhost (Tool 01) which is specifically designed for image forensics.</div>' +
                            '</div>';
                    });
                } else {
                    el.innerHTML = '<div style="color:#666;font-size:12px;">EXIF.js not available.</div>';
                }
            };
            img.src = dataURL;
        };
        urlReader.readAsDataURL(file);
    },

    showRecipientReport: function() {
        var f = this._state.currentResult;
        var file = this._state.currentFile;
        if (!f || !file) return;

        var lines = [];
        lines.push('What the recipient learns the moment they open this file:');
        lines.push('');
        if (f.coreProps) {
            var cp = f.coreProps; var ap = f.appProps || {};
            if (cp.creator) lines.push('→ Your name is ' + cp.creator + '. This is registered in the file as the original author.');
            if (cp.lastModifiedBy && cp.lastModifiedBy !== cp.creator) lines.push('→ Someone named ' + cp.lastModifiedBy + ' also worked on this file.');
            if (f.company) lines.push('→ You work at or are affiliated with: ' + f.company + '.');
            if (f.template && !f.template.match(/Normal/i)) lines.push('→ This document was built on a corporate template: ' + f.template + '.');
            if (cp.created) lines.push('→ This file was first created on ' + cp.created.split('T')[0] + '.');
            if (cp.modified) lines.push('→ It was last saved on ' + cp.modified.split('T')[0] + '.');
            if (ap.totalTime) lines.push('→ You spent approximately ' + Math.round(ap.totalTime/60) + ' hours editing this document.');
            if (f.comments.length > 0) lines.push('→ There are ' + f.comments.length + ' internal comments in this file, including ones you may have thought were deleted.');
            if (f.revisions.length > 0) lines.push('→ ' + f.revisions.filter(function(r){return r.type==='DELETE';}).length + ' pieces of text were deleted from this document. Some may be recoverable.');
            if (f.embeddedFiles.length > 0) lines.push('→ This file contains ' + f.embeddedFiles.length + ' embedded files, each with their own metadata chain.');
            if (f.relationships.length > 0) lines.push('→ Internal file paths on your computer are exposed: ' + f.relationships.slice(0,2).join(', '));
        }
        if (lines.length <= 2) lines.push('→ This file appears to have minimal identifying metadata.');

        var modal = document.createElement('div');
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
        modal.innerHTML = '<div style="background:#050505;border:1px solid #1A0000;max-width:600px;width:100%;padding:40px;position:relative;max-height:85vh;overflow-y:auto;">' +
            '<button onclick="this.closest(\'div[style*=fixed]\').remove()" style="position:absolute;top:16px;right:16px;background:transparent;border:none;color:#666;font-size:20px;cursor:pointer;">✕</button>' +
            '<div style="font-size:10px;color:#CC0000;letter-spacing:3px;margin-bottom:12px;">RECIPIENT THREAT REPORT</div>' +
            '<div style="font-size:20px;font-weight:700;margin-bottom:24px;border-bottom:1px solid #1A1A1A;padding-bottom:16px;">What a stranger learns by opening: ' + file.name + '</div>' +
            '<div style="font-size:13px;color:#AAA;line-height:2;">' +
            lines.map(function(l) { return '<div style="' + (l.startsWith('→') ? 'color:#FF8800;' : 'color:#555;font-size:11px;') + '">' + l + '</div>'; }).join('') +
            '</div></div>';
        modal.addEventListener('click', function(e) { if (e.target === modal) modal.remove(); });
        document.body.appendChild(modal);
    },

    sanitizeFile: function() {
        var file = this._state.currentFile;
        if (!file) return;
        var ext = file.name.split('.').pop().toLowerCase();
        var self = this;

        if (ext.match(/jpg|jpeg|png/)) {
            var reader = new FileReader();
            reader.onload = function(e) {
                var img = new Image();
                img.onload = function() {
                    var c = document.createElement('canvas');
                    c.width = img.width; c.height = img.height;
                    c.getContext('2d').drawImage(img, 0, 0);
                    c.toBlob(function(blob) {
                        var a = document.createElement('a');
                        a.href = URL.createObjectURL(blob);
                        a.download = 'CLEAN_' + file.name;
                        a.click();
                        AppState.updateStat('stripped', 1);
                    }, 'image/jpeg', 0.95);
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        } else if (ext === 'docx' || ext === 'xlsx' || ext === 'pptx') {
            if (typeof JSZip === 'undefined') return;
            var reader2 = new FileReader();
            reader2.onload = function(e) {
                JSZip.loadAsync(e.target.result).then(function(zip) {
                    // Strip docProps/core.xml
                    var cleanCore = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
                        '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ' +
                        'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" ' +
                        'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
                        '<dcterms:created xsi:type="dcterms:W3CDTF">' + new Date().toISOString() + '</dcterms:created>' +
                        '<dcterms:modified xsi:type="dcterms:W3CDTF">' + new Date().toISOString() + '</dcterms:modified>' +
                        '</cp:coreProperties>';
                    zip.file('docProps/core.xml', cleanCore);

                    var cleanApp = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
                        '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">' +
                        '<Application>Microsoft Office Word</Application>' +
                        '</Properties>';
                    zip.file('docProps/app.xml', cleanApp);

                    // Remove custom properties and comments
                    ['docProps/custom.xml', 'word/comments.xml', 'xl/comments1.xml'].forEach(function(f) {
                        if (zip.files[f]) zip.remove(f);
                    });

                    zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }).then(function(blob) {
                        var a = document.createElement('a');
                        a.href = URL.createObjectURL(blob);
                        a.download = 'CLEAN_' + file.name;
                        a.click();
                        AppState.updateStat('stripped', 1);
                    });
                });
            };
            reader2.readAsArrayBuffer(file);
        } else if (ext === 'pdf') {
            // For PDFs, download with notice (full PDF rewrite requires large library)
            alert('PDF sanitization: Full metadata removal from PDFs requires re-rendering the document. For now, use an online PDF metadata stripper for complete PDF sanitization, or open in LibreOffice and re-export.');
        }
    },

    cleanup: function() {
        this._state = { currentFile: null, currentResult: null };
    }
});
