// --- UI: Source Badge ---
const SourceBadge = {
    create: (label, url) => {
        if(url) {
            return `<a href="\${url}" target="_blank" class="source-badge interactive" title="Source: \${url}">\${label}</a>`;
        }
        return `<span class="source-badge" title="Local/System Data">\${label}</span>`;
    }
};
