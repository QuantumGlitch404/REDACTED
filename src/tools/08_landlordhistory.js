// ═══════ TOOL 08: LandlordHistory — Building & Landlord Intelligence ═══════
AppState.registerTool({
    id: '08',
    name: 'LandlordHistory',
    tagline: 'The building remembers what the landlord hopes you forget.',
    features: 6,

    _courtPortals: {
        'AL':{ name:'Alabama Courts', url:'https://pa.alacourt.com/' },
        'AK':{ name:'Alaska CourtView', url:'https://records.courts.alaska.gov/' },
        'AZ':{ name:'Arizona eCourt', url:'https://apps.supremecourt.az.gov/eCourt/' },
        'AR':{ name:'Arkansas Courts', url:'https://caseinfo.arcourts.gov/' },
        'CA':{ name:'California Courts', url:'https://www.courts.ca.gov/7198.htm' },
        'CO':{ name:'Colorado Courts', url:'https://www.courts.state.co.us/' },
        'CT':{ name:'Connecticut Courts', url:'https://www.jud.ct.gov/jud2.htm' },
        'DE':{ name:'Delaware Courts', url:'https://courts.delaware.gov/forms/search.aspx' },
        'FL':{ name:'Florida Clerk', url:'https://www.myfloridacounty.com/' },
        'GA':{ name:'Georgia Courts', url:'https://georgiacourts.gov/' },
        'HI':{ name:'Hawaii eCourt', url:'https://www.courts.state.hi.us/' },
        'ID':{ name:'Idaho Courts', url:'https://www.idcourts.us/repository/start.do' },
        'IL':{ name:'Illinois Courts', url:'https://www.illinoiscourts.gov/' },
        'IN':{ name:'Indiana Courts', url:'https://public.courts.in.gov/mycase/' },
        'IA':{ name:'Iowa Courts', url:'https://www.iowacourts.gov/for-the-public/court-case-online' },
        'KS':{ name:'Kansas Courts', url:'https://www.kscourts.gov/' },
        'KY':{ name:'Kentucky Courts', url:'https://courts.ky.gov/courts/Pages/default.aspx' },
        'LA':{ name:'Louisiana Courts', url:'https://www.lasc.org/' },
        'ME':{ name:'Maine Courts', url:'https://www.courts.maine.gov/' },
        'MD':{ name:'Maryland Case Search', url:'https://casesearch.courts.state.md.us/casesearch/' },
        'MA':{ name:'Massachusetts Trial Court', url:'https://www.mass.gov/orgs/trial-court' },
        'MI':{ name:'Michigan Courts', url:'https://courts.michigan.gov/' },
        'MN':{ name:'Minnesota Courts', url:'https://www.mncourts.gov/Access-Case-Records.aspx' },
        'MS':{ name:'Mississippi Courts', url:'https://courts.ms.gov/' },
        'MO':{ name:'Missouri CaseNet', url:'https://www.courts.mo.gov/casenet/base/welcome.do' },
        'MT':{ name:'Montana Courts', url:'https://courts.mt.gov/' },
        'NE':{ name:'Nebraska Courts', url:'https://supremecourt.nebraska.gov/courts' },
        'NV':{ name:'Nevada Courts', url:'https://nvcourts.gov/' },
        'NH':{ name:'NH Court System', url:'https://www.courts.state.nh.us/' },
        'NJ':{ name:'NJ Courts', url:'https://www.njcourts.gov/' },
        'NM':{ name:'NM Courts', url:'https://caselookup.nmcourts.gov/' },
        'NY':{ name:'NY Courts', url:'https://iapps.courts.state.ny.us/webcivil/FCASSearch' },
        'NC':{ name:'NC Courts', url:'https://www.nccourts.gov/search' },
        'ND':{ name:'ND Courts', url:'https://www.ndcourts.gov/' },
        'OH':{ name:'Ohio Courts', url:'https://www.supremecourt.ohio.gov/' },
        'OK':{ name:'Oklahoma Courts', url:'https://www.oscn.net/dockets/' },
        'OR':{ name:'Oregon eCourt', url:'https://www.courts.oregon.gov/pages/ojcin.aspx' },
        'PA':{ name:'PA UJS Portal', url:'https://ujsportal.pacourts.us/CaseSearch' },
        'RI':{ name:'RI Courts', url:'https://www.courts.ri.gov/' },
        'SC':{ name:'SC Courts', url:'https://www.sccourts.org/' },
        'SD':{ name:'SD Courts', url:'https://ujs.sd.gov/' },
        'TN':{ name:'TN Courts', url:'https://www.tncourts.gov/' },
        'TX':{ name:'TX Courts', url:'https://www.txcourts.gov/' },
        'UT':{ name:'Utah Courts', url:'https://www.utcourts.gov/' },
        'VT':{ name:'Vermont Courts', url:'https://www.vermontjudiciary.org/' },
        'VA':{ name:'Virginia Courts', url:'https://www.vacourts.gov/' },
        'WA':{ name:'WA Courts', url:'https://www.courts.wa.gov/' },
        'WV':{ name:'WV Courts', url:'https://www.courtswv.gov/' },
        'WI':{ name:'Wisconsin CCAP', url:'https://wcca.wicourts.gov/' },
        'WY':{ name:'Wyoming Courts', url:'https://www.courts.state.wy.us/' },
        'DC':{ name:'DC Courts', url:'https://www.dccourts.gov/' }
    },

    _sosLinks: {
        'AL':'https://www.sos.alabama.gov/government-records/business-entity-records','AK':'https://www.commerce.alaska.gov/cbp/main/Search/Entities',
        'AZ':'https://ecorp.azcc.gov/EntitySearch/Index','AR':'https://www.sos.arkansas.gov/corps/search_all.php',
        'CA':'https://bizfileonline.sos.ca.gov/search/business','CO':'https://www.sos.state.co.us/biz/BusinessEntityCriteriaExt.do',
        'CT':'https://service.ct.gov/business/s/onlinebusinesssearch','DE':'https://icis.corp.delaware.gov/ecorp/entitysearch/namesearch.aspx',
        'FL':'https://search.sunbiz.org/Inquiry/CorporationSearch/ByName','GA':'https://ecorp.sos.ga.gov/BusinessSearch',
        'HI':'https://hbe.ehawaii.gov/documents/search.html','ID':'https://sosbiz.idaho.gov/search/business',
        'IL':'https://apps.ilsos.gov/corporatellc/','IN':'https://bsd.sos.in.gov/PublicBusinessSearch',
        'IA':'https://sos.iowa.gov/search/business/(S(0))/search.aspx','KS':'https://www.kansas.gov/bess/flow/main',
        'KY':'https://web.sos.ky.gov/ftsearch/','LA':'https://coraweb.sos.la.gov/CommercialSearch/CommercialSearch.aspx',
        'ME':'https://www.maine.gov/sos/cec/corp/','MD':'https://egov.maryland.gov/BusinessExpress/EntitySearch',
        'MA':'https://corp.sec.state.ma.us/CorpWeb/CorpSearch/CorpSearch.aspx','MI':'https://cofs.lara.state.mi.us/SearchApi/Search/Search',
        'MN':'https://mblsportal.sos.state.mn.us/Business/Search','MS':'https://corp.sos.ms.gov/corp/soskb/csearch.asp',
        'MO':'https://bsd.sos.mo.gov/BusinessEntity/BESearch.aspx','MT':'https://sosmt.gov/business/',
        'NE':'https://www.nebraska.gov/sos/corp/corpsearch.cgi','NV':'https://esos.nv.gov/EntitySearch/OnlineEntitySearch',
        'NH':'https://quickstart.sos.nh.gov/online/BusinessInquire','NJ':'https://www.njportal.com/DOR/BusinessNameSearch',
        'NM':'https://portal.sos.state.nm.us/BFS/online/CorporationBusinessSearch','NY':'https://apps.dos.ny.gov/publicInquiry/',
        'NC':'https://www.sosnc.gov/online_services/search/by_title/_Business_Registration','ND':'https://firststop.sos.nd.gov/search/business',
        'OH':'https://businesssearch.ohiosos.gov/','OK':'https://www.sos.ok.gov/corp/corpInquiryFind.aspx',
        'OR':'https://sos.oregon.gov/business/Pages/find.aspx','PA':'https://www.corporations.pa.gov/search/corpsearch',
        'RI':'https://business.sos.ri.gov/CorpWeb/CorpSearch/CorpSearch.aspx','SC':'https://businessfilings.sc.gov/BusinessFiling/Entity/Search',
        'SD':'https://sosenterprise.sd.gov/BusinessServices/Business/FilingSearch.aspx','TN':'https://tnbear.tn.gov/Ecommerce/FilingSearch.aspx',
        'TX':'https://mycpa.cpa.state.tx.us/coa/','UT':'https://secure.utah.gov/bes/',
        'VT':'https://sos.vermont.gov/corporations/registration/search/','VA':'https://cis.scc.virginia.gov/EntitySearch.aspx',
        'WA':'https://ccfs.sos.wa.gov/#/','WV':'https://apps.wv.gov/SOS/BusinessEntitySearch/',
        'WI':'https://www.wdfi.org/apps/CorpSearch/Search.aspx','WY':'https://wyobiz.wyo.gov/Business/FilingSearch.aspx',
        'DC':'https://corponline.dcra.dc.gov/BizEntity.aspx'
    },

    _rentControl: {
        'new york':{ status:'RENT STABILIZED', note:'NYC has ~1M rent stabilized units. Rent Stabilization Board sets annual increase. Check DHCR for unit status.' },
        'san francisco':{ status:'RENT CONTROLLED', note:'Pre-1979 buildings covered. Annual allowable increase tied to CPI (typically 0-7%).' },
        'los angeles':{ status:'RENT STABILIZED (RSO)', note:'Buildings built before 10/1/1978 with 2+ units. LAHD Rent Registry. Annual increases ~3-8%.' },
        'washington':{ status:'RENT CONTROLLED', note:'DC Rental Housing Act covers most buildings. Annual CPI-based increases. OTA administers.' },
        'seattle':{ status:'NO RENT CONTROL', note:'Washington state preempts local rent control (RCW 35.21.830). No cap on increases.' },
        'portland':{ status:'STATEWIDE RENT CONTROL', note:'Oregon SB 608 (2019): max increase 7% + CPI per year. Applies to buildings 15+ years old.' },
        'chicago':{ status:'NO RENT CONTROL', note:'Illinois Rent Control Preemption Act (1997) prohibits local rent control ordinances.' },
        'boston':{ status:'NO RENT CONTROL', note:'Massachusetts banned rent control statewide via 1994 ballot measure.' },
        'denver':{ status:'NO RENT CONTROL', note:'Colorado state law prohibits local rent control.' },
        'austin':{ status:'NO RENT CONTROL', note:'Texas state law prohibits local rent control (Property Code Chapter 214).' },
        'philadelphia':{ status:'NO RENT CONTROL', note:'Pennsylvania has no statewide rent control. Philadelphia has no local ordinance.' },
        'oakland':{ status:'RENT CONTROLLED', note:'Just Cause for Eviction + annual CPI-based increase cap for pre-1983 buildings.' },
        'minneapolis':{ status:'RENT STABILIZED', note:'Approved 2021 ballot measure: 3% annual cap. Implementation ongoing.' },
        'st paul':{ status:'RENT STABILIZED', note:'3% annual cap approved 2021. Applies to most residential units.' },
        'jersey city':{ status:'RENT CONTROLLED', note:'Annual CPI-based increases. Applies to buildings with 3+ units.' },
        'hoboken':{ status:'RENT CONTROLLED', note:'Hoboken Rent Control Ordinance covers pre-1987 buildings.' }
    },

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Geocoded Building Data</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">City Violations API</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Rent Stabilization Status</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Court Portal Directory</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">LLC Investigation</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Building Score</div>';
        sources.innerHTML = '<span class="source-badge">NOMINATIM</span> <span class="source-badge">OVERPASS API</span> <span class="source-badge">CITY OPEN DATA</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">LandlordHistory</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">The building remembers what the landlord hopes you forget.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input class="glass-input" id="lh-address" placeholder="Full address: 123 Main St, City, State" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="lh-search-btn">INVESTIGATE ADDRESS</button></div>' +
            '<div id="lh-results"></div></div>';

        var self = this;
        document.getElementById('lh-search-btn').addEventListener('click', function() {
            var addr = document.getElementById('lh-address').value.trim();
            if (addr.length < 5) { showModal({ title: 'INVALID', message: 'Enter a full address.', type: 'alert' }); return; }
            self.investigate(addr);
        });
    },

    parseAddress: function(addr) {
        var parts = addr.split(',').map(function(s) { return s.trim(); });
        var street = (parts[0] || '').trim();
        var streetParts = street.split(' ');
        var houseNumber = streetParts[0] || '';
        var streetName = streetParts.slice(1).join(' ');
        var city = (parts[1] || '').trim();
        var stateZip = (parts[2] || '').trim();
        var state = stateZip.split(' ')[0] || '';
        return { houseNumber: houseNumber, streetName: streetName, city: city, state: state, full: addr };
    },

    detectState: function(addr) {
        var states = { 'alabama':'AL','alaska':'AK','arizona':'AZ','arkansas':'AR','california':'CA','colorado':'CO',
            'connecticut':'CT','delaware':'DE','florida':'FL','georgia':'GA','hawaii':'HI','idaho':'ID',
            'illinois':'IL','indiana':'IN','iowa':'IA','kansas':'KS','kentucky':'KY','louisiana':'LA',
            'maine':'ME','maryland':'MD','massachusetts':'MA','michigan':'MI','minnesota':'MN','mississippi':'MS',
            'missouri':'MO','montana':'MT','nebraska':'NE','nevada':'NV','new hampshire':'NH','new jersey':'NJ',
            'new mexico':'NM','new york':'NY','north carolina':'NC','north dakota':'ND','ohio':'OH','oklahoma':'OK',
            'oregon':'OR','pennsylvania':'PA','rhode island':'RI','south carolina':'SC','south dakota':'SD',
            'tennessee':'TN','texas':'TX','utah':'UT','vermont':'VT','virginia':'VA','washington':'WA',
            'west virginia':'WV','wisconsin':'WI','wyoming':'WY','district of columbia':'DC' };
        var abbrevs = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA',
            'ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA',
            'RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC'];
        var lower = addr.toLowerCase();
        for (var name in states) {
            if (lower.indexOf(name) !== -1) return states[name];
        }
        for (var i = 0; i < abbrevs.length; i++) {
            var re = new RegExp('\\b' + abbrevs[i] + '\\b');
            if (re.test(addr)) return abbrevs[i];
        }
        return '';
    },

    investigate: function(address) {
        var self = this;
        var container = document.getElementById('lh-results');
        var parsed = this.parseAddress(address);
        var stateCode = this.detectState(address);
        container.innerHTML = '<div style="color:#CC0000;font-family:var(--font-mono);font-size:13px;padding:20px;">GEOCODING ADDRESS...</div>';
        AppState.updateStat('processed');

        fetch('https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=' + encodeURIComponent(address) + '&limit=1', {
            headers: { 'User-Agent': 'REDACTED.SO/1.0' }
        }).then(function(r) { return r.json(); }).then(function(geo) {
            if (!geo || geo.length === 0) {
                container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">ADDRESS NOT FOUND — Check spelling and try again.</div></div>';
                return;
            }
            var loc = geo[0];
            var lat = parseFloat(loc.lat);
            var lon = parseFloat(loc.lon);
            var displayName = loc.display_name;
            if (loc.address && loc.address.state) {
                var stAll = { 'Alabama':'AL','Alaska':'AK','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO',
                    'Connecticut':'CT','Delaware':'DE','Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID',
                    'Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS','Kentucky':'KY','Louisiana':'LA',
                    'Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN','Mississippi':'MS',
                    'Missouri':'MO','Montana':'MT','Nebraska':'NE','Nevada':'NV','New Hampshire':'NH','New Jersey':'NJ',
                    'New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK',
                    'Oregon':'OR','Pennsylvania':'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD',
                    'Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA','Washington':'WA',
                    'West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY' };
                if (!stateCode && stAll[loc.address.state]) stateCode = stAll[loc.address.state];
            }
            var detectedCity = (loc.address ? (loc.address.city || loc.address.town || loc.address.village || parsed.city) : parsed.city).toLowerCase();

            AppState.updateStat('surfaced', 8);

            // Overpass building query
            var bldgQuery = '[out:json][timeout:15];(way["building"](around:100,' + lat + ',' + lon + ');node["building"](around:100,' + lat + ',' + lon + '););out body;';
            fetch('https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(bldgQuery)).then(function(r) { return r.json(); }).then(function(ovp) {
                var bldgInfo = { type: 'Unknown', levels: 'Unknown', year: 'Unknown' };
                if (ovp.elements && ovp.elements.length > 0) {
                    var el = ovp.elements[0];
                    bldgInfo.type = el.tags ? (el.tags.building || 'yes') : 'Unknown';
                    bldgInfo.levels = el.tags && el.tags['building:levels'] ? el.tags['building:levels'] + ' floors' : 'Unknown';
                    bldgInfo.year = el.tags && el.tags.start_date ? el.tags.start_date : 'Unknown';
                }
                self.renderResults(container, displayName, lat, lon, bldgInfo, stateCode, detectedCity, parsed);
            }).catch(function() {
                self.renderResults(container, displayName, lat, lon, { type:'Unknown', levels:'Unknown', year:'Unknown' }, stateCode, detectedCity, parsed);
            });
        }).catch(function() {
            container.innerHTML = '<div class="glass-surface" style="padding:24px;"><div style="color:#FF4444;">GEOCODING FAILED — Network error or service unavailable.</div></div>';
        });
    },

    renderResults: function(container, displayName, lat, lon, bldgInfo, stateCode, city, parsed) {
        var self = this;

        // Rent control status
        var rentInfo = null;
        for (var rc in self._rentControl) {
            if (city.indexOf(rc) !== -1) { rentInfo = self._rentControl[rc]; break; }
        }

        // Court portal
        var court = stateCode && self._courtPortals[stateCode] ? self._courtPortals[stateCode] : null;
        var sosLink = stateCode && self._sosLinks[stateCode] ? self._sosLinks[stateCode] : null;

        // Map
        var mapHtml = '<div id="lh-map" style="height:250px;border:1px solid #1A1A1A;border-radius:2px;margin-bottom:16px;"></div>';

        container.innerHTML =
            // Geocoded header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">LOCATION CONFIRMED</div>' +
            '<div style="font-size:13px;color:#CCC;margin-bottom:12px;">' + displayName + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:#666;">LAT ' + lat.toFixed(6) + ' / LON ' + lon.toFixed(6) + '</div></div>' +

            // Map
            '<div class="glass-surface" style="padding:16px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' + mapHtml + '</div>' +

            // Building data
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:16px;">BUILDING DATA (OpenStreetMap)</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;">' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">TYPE</div><div style="font-size:14px;">' + bldgInfo.type + '</div></div>' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">FLOORS</div><div style="font-size:14px;">' + bldgInfo.levels + '</div></div>' +
            '<div><div style="font-family:var(--font-label);font-size:9px;color:#666;">CONSTRUCTION</div><div style="font-size:14px;">' + bldgInfo.year + '</div></div></div></div>' +

            // Rent control
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">RENT STABILIZATION STATUS</div>' +
            (rentInfo ?
                '<div style="padding:12px;background:rgba(204,0,0,0.1);border-left:3px solid #CC0000;margin-bottom:8px;"><div style="font-weight:700;color:#FFF;">' + rentInfo.status + '</div></div>' +
                '<div style="font-size:13px;color:#AAA;">' + rentInfo.note + '</div>'
            :
                '<div style="color:#888;">No rent stabilization ordinance detected for ' + city + '.<br>Check your local housing authority for details.</div>'
            ) + '</div>' +

            // City violations
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">BUILDING VIOLATIONS</div>' +
            '<div id="lh-violations" style="color:#888;">Checking city databases...</div></div>' +

            // Court records
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">COURT & EVICTION RECORDS</div>' +
            (court ?
                '<div style="font-size:13px;color:#CCC;margin-bottom:12px;">Search ' + stateCode + ' court records for landlord/tenant cases:</div>' +
                '<a href="' + court.url + '" target="_blank" class="glass-btn interactive" style="display:inline-block;margin-bottom:8px;">' + court.name + ' \u2192</a>'
            :
                '<div style="color:#888;">No court portal mapped for this state. Check your county clerk of courts website.</div>'
            ) + '</div>' +

            // LLC Investigation
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">LLC INVESTIGATION</div>' +
            '<div style="font-size:13px;color:#AAA;margin-bottom:16px;">Many landlords operate behind LLCs. Search your state\u2019s Secretary of State business registry to find the real owner.</div>' +
            (sosLink ?
                '<a href="' + sosLink + '" target="_blank" class="glass-btn interactive" style="display:inline-block;margin-bottom:12px;">SEARCH ' + stateCode + ' BUSINESS REGISTRY \u2192</a>'
            : '') +
            '<div style="font-size:12px;color:#888;margin-top:8px;">' +
            '<div style="margin-bottom:6px;">\u2022 Search the property address or landlord name</div>' +
            '<div style="margin-bottom:6px;">\u2022 Look for the Registered Agent \u2014 this is often the real owner</div>' +
            '<div style="margin-bottom:6px;">\u2022 Check if the LLC was recently formed (less than 6 months before your lease = red flag)</div>' +
            '<div>\u2022 Search the agent\u2019s name for other LLCs \u2014 serial landlords often have dozens</div></div></div>';

        // Initialize map
        setTimeout(function() {
            var mapEl = document.getElementById('lh-map');
            if (mapEl && window.L) {
                var map = L.map(mapEl, { scrollWheelZoom: false }).setView([lat, lon], 16);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '\u00A9 OSM', maxZoom: 19
                }).addTo(map);
                L.marker([lat, lon]).addTo(map).bindPopup('<b>INVESTIGATED ADDRESS</b>').openPopup();
            }
        }, 200);

        // Fetch city-specific violations
        self.fetchViolations(city, parsed, lat, lon);
    },

    fetchViolations: function(city, parsed, lat, lon) {
        var violEl = document.getElementById('lh-violations');
        if (!violEl) return;
        var self = this;

        var apiUrl = null;
        var cityKey = '';

        if (city.indexOf('chicago') !== -1) {
            cityKey = 'chicago';
            apiUrl = 'https://data.cityofchicago.org/resource/22u3-xenr.json?$limit=30&$order=violation_date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.toUpperCase().split(' ').slice(0,2).join(' ')) + '%25%27';
        } else if (city.indexOf('new york') !== -1 || city.indexOf('manhattan') !== -1 || city.indexOf('brooklyn') !== -1 || city.indexOf('queens') !== -1 || city.indexOf('bronx') !== -1) {
            cityKey = 'nyc';
            apiUrl = 'https://data.cityofnewyork.us/resource/wvxf-dwi5.json?$limit=30&$order=issue_date%20DESC&housenumber=' +
                encodeURIComponent(parsed.houseNumber);
        } else if (city.indexOf('los angeles') !== -1) {
            cityKey = 'la';
            apiUrl = 'https://data.lacity.org/resource/nbyu-2ha9.json?$limit=30&$order=issue_date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.split(' ').slice(0,2).join(' ').toUpperCase()) + '%25%27';
        } else if (city.indexOf('san francisco') !== -1) {
            cityKey = 'sf';
            apiUrl = 'https://data.sfgov.org/resource/gxx4-xn7q.json?$limit=30&$order=date%20DESC&$where=address%20like%20%27%25' +
                encodeURIComponent(parsed.streetName.split(' ').slice(0,2).join(' ').toUpperCase()) + '%25%27';
        }

        if (!apiUrl) {
            violEl.innerHTML =
                '<div style="color:#FF8800;margin-bottom:12px;">No violations API available for ' + city + '.</div>' +
                '<div style="font-size:13px;color:#AAA;">For this city, manually check:</div>' +
                '<div style="font-size:13px;color:#CCC;margin-top:8px;">' +
                '\u2022 City building department website<br>' +
                '\u2022 County code enforcement records<br>' +
                '\u2022 Local housing authority complaint database</div>';
            return;
        }

        fetch(apiUrl).then(function(r) { return r.json(); }).then(function(data) {
            if (!data || data.length === 0) {
                violEl.innerHTML = '<div style="color:#00CC44;">NO VIOLATIONS FOUND in ' + city.toUpperCase() + ' city database for this address.</div>' +
                    '<div style="font-size:11px;color:#666;margin-top:4px;">This does not guarantee no violations exist \u2014 only that the city\u2019s open data portal has no matching records.</div>';
                return;
            }

            var html = '<div style="color:#FF4444;font-weight:700;margin-bottom:12px;">' + data.length + ' RECORDS FOUND — ' + city.toUpperCase() + ' CITY DATABASE</div>';
            html += '<div style="max-height:400px;overflow-y:auto;">';

            data.forEach(function(v) {
                var date = v.violation_date || v.issue_date || v.date || 'Unknown';
                if (date.indexOf('T') !== -1) date = date.split('T')[0];
                var desc = v.violation_description || v.description || v.violation_type || v.complaint_type || 'No description';
                var status = v.violation_status || v.status || v.disposition || 'Unknown';

                html += '<div style="padding:8px 0;border-bottom:1px solid #1A1A1A;">' +
                    '<div style="display:flex;justify-content:space-between;">' +
                    '<span style="font-family:var(--font-mono);font-size:11px;color:#CC0000;">' + date + '</span>' +
                    '<span style="font-family:var(--font-label);font-size:9px;color:' + (status.toLowerCase().indexOf('open') !== -1 ? '#FF4444' : '#666') + ';">' + status + '</span></div>' +
                    '<div style="font-size:12px;color:#CCC;margin-top:2px;">' + desc.substring(0, 200) + '</div></div>';
            });
            html += '</div>';
            violEl.innerHTML = html;
            AppState.updateStat('surfaced', data.length);
        }).catch(function() {
            violEl.innerHTML = '<div style="color:#FF8800;">Failed to query ' + city + ' violations database. Network error or API unavailable.</div>';
        });
    },

    cleanup: function() {}
});
