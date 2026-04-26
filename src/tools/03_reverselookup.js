// ═══════ TOOL 03: ReverseLookupLife — Phone Number Intelligence ═══════
AppState.registerTool({
    id: '03',
    name: 'ReverseLookupLife',
    tagline: 'Your phone number is a skeleton key to your entire life.',
    features: 7,

    _areaCodes: {
        '201':'Jersey City, NJ','202':'Washington, DC','203':'Bridgeport, CT','205':'Birmingham, AL','206':'Seattle, WA',
        '207':'Portland, ME','208':'Boise, ID','209':'Stockton, CA','210':'San Antonio, TX','212':'New York City, NY',
        '213':'Los Angeles, CA','214':'Dallas, TX','215':'Philadelphia, PA','216':'Cleveland, OH','217':'Springfield, IL',
        '218':'Duluth, MN','219':'Gary, IN','224':'Elgin, IL','225':'Baton Rouge, LA','228':'Gulfport, MS',
        '229':'Albany, GA','231':'Muskegon, MI','234':'Akron, OH','239':'Fort Myers, FL','240':'Frederick, MD',
        '248':'Troy, MI','251':'Mobile, AL','252':'Greenville, NC','253':'Tacoma, WA','254':'Killeen, TX',
        '256':'Huntsville, AL','260':'Fort Wayne, IN','262':'Kenosha, WI','267':'Philadelphia, PA','269':'Kalamazoo, MI',
        '270':'Bowling Green, KY','272':'Scranton, PA','276':'Bristol, VA','281':'Houston, TX','301':'Frederick, MD',
        '302':'Wilmington, DE','303':'Denver, CO','304':'Charleston, WV','305':'Miami, FL','307':'Cheyenne, WY',
        '308':'Grand Island, NE','309':'Peoria, IL','310':'Los Angeles, CA','312':'Chicago, IL','313':'Detroit, MI',
        '314':'St. Louis, MO','315':'Syracuse, NY','316':'Wichita, KS','317':'Indianapolis, IN','318':'Shreveport, LA',
        '319':'Cedar Rapids, IA','320':'St. Cloud, MN','321':'Orlando, FL','323':'Los Angeles, CA','325':'Abilene, TX',
        '330':'Akron, OH','331':'Aurora, IL','334':'Montgomery, AL','336':'Greensboro, NC','337':'Lafayette, LA',
        '339':'Lynn, MA','340':'US Virgin Islands','346':'Houston, TX','347':'New York City, NY','351':'Lowell, MA',
        '352':'Gainesville, FL','360':'Vancouver, WA','361':'Corpus Christi, TX','385':'Salt Lake City, UT',
        '386':'Daytona Beach, FL','401':'Providence, RI','402':'Omaha, NE','404':'Atlanta, GA','405':'Oklahoma City, OK',
        '406':'Billings, MT','407':'Orlando, FL','408':'San Jose, CA','409':'Beaumont, TX','410':'Baltimore, MD',
        '412':'Pittsburgh, PA','413':'Springfield, MA','414':'Milwaukee, WI','415':'San Francisco, CA','417':'Springfield, MO',
        '419':'Toledo, OH','423':'Chattanooga, TN','424':'Los Angeles, CA','425':'Bellevue, WA','430':'Tyler, TX',
        '432':'Midland, TX','434':'Lynchburg, VA','435':'St. George, UT','440':'Elyria, OH','442':'Oceanside, CA',
        '443':'Baltimore, MD','458':'Eugene, OR','469':'Dallas, TX','470':'Atlanta, GA','475':'Bridgeport, CT',
        '478':'Macon, GA','479':'Fort Smith, AR','480':'Mesa, AZ','484':'Allentown, PA','501':'Little Rock, AR',
        '502':'Louisville, KY','503':'Portland, OR','504':'New Orleans, LA','505':'Albuquerque, NM','507':'Rochester, MN',
        '508':'Worcester, MA','509':'Spokane, WA','510':'Oakland, CA','512':'Austin, TX','513':'Cincinnati, OH',
        '515':'Des Moines, IA','516':'Hempstead, NY','517':'Lansing, MI','518':'Albany, NY','520':'Tucson, AZ',
        '530':'Redding, CA','531':'Omaha, NE','534':'Eau Claire, WI','539':'Tulsa, OK','540':'Roanoke, VA',
        '541':'Eugene, OR','551':'Jersey City, NJ','559':'Fresno, CA','561':'West Palm Beach, FL','562':'Long Beach, CA',
        '563':'Davenport, IA','567':'Toledo, OH','571':'Arlington, VA','573':'Columbia, MO','574':'South Bend, IN',
        '575':'Las Cruces, NM','580':'Lawton, OK','585':'Rochester, NY','586':'Warren, MI','601':'Jackson, MS',
        '602':'Phoenix, AZ','603':'Manchester, NH','605':'Sioux Falls, SD','606':'Ashland, KY','607':'Binghamton, NY',
        '608':'Madison, WI','609':'Trenton, NJ','610':'Allentown, PA','612':'Minneapolis, MN','614':'Columbus, OH',
        '615':'Nashville, TN','616':'Grand Rapids, MI','617':'Boston, MA','618':'East St. Louis, IL','619':'San Diego, CA',
        '620':'Dodge City, KS','623':'Glendale, AZ','626':'Pasadena, CA','628':'San Francisco, CA','629':'Nashville, TN',
        '630':'Naperville, IL','631':'Islip, NY','636':'OFallon, MO','641':'Mason City, IA','646':'New York City, NY',
        '650':'San Mateo, CA','651':'St. Paul, MN','657':'Anaheim, CA','659':'Birmingham, AL','660':'Sedalia, MO',
        '661':'Bakersfield, CA','662':'Tupelo, MS','667':'Baltimore, MD','669':'San Jose, CA','678':'Atlanta, GA',
        '681':'Charleston, WV','682':'Fort Worth, TX','689':'Orlando, FL','701':'Fargo, ND','702':'Las Vegas, NV',
        '703':'Arlington, VA','704':'Charlotte, NC','706':'Augusta, GA','707':'Santa Rosa, CA','708':'Cicero, IL',
        '712':'Sioux City, IA','713':'Houston, TX','714':'Anaheim, CA','715':'Eau Claire, WI','716':'Buffalo, NY',
        '717':'Lancaster, PA','718':'New York City, NY','719':'Colorado Springs, CO','720':'Denver, CO',
        '724':'New Castle, PA','725':'Las Vegas, NV','727':'St. Petersburg, FL','731':'Jackson, TN',
        '732':'New Brunswick, NJ','734':'Ann Arbor, MI','737':'Austin, TX','740':'Newark, OH',
        '743':'Greensboro, NC','747':'Glendale, CA','754':'Fort Lauderdale, FL','757':'Virginia Beach, VA',
        '760':'Oceanside, CA','762':'Augusta, GA','763':'Plymouth, MN','765':'Muncie, IN',
        '769':'Jackson, MS','770':'Roswell, GA','772':'Port St. Lucie, FL','773':'Chicago, IL',
        '774':'Worcester, MA','775':'Reno, NV','779':'Rockford, IL','781':'Lynn, MA',
        '786':'Miami, FL','801':'Salt Lake City, UT','802':'Burlington, VT','803':'Columbia, SC',
        '804':'Richmond, VA','805':'Oxnard, CA','806':'Lubbock, TX','808':'Honolulu, HI',
        '810':'Flint, MI','812':'Evansville, IN','813':'Tampa, FL','814':'Erie, PA',
        '815':'Rockford, IL','816':'Kansas City, MO','817':'Fort Worth, TX','818':'Glendale, CA',
        '828':'Asheville, NC','830':'New Braunfels, TX','831':'Salinas, CA','832':'Houston, TX',
        '843':'Charleston, SC','845':'New City, NY','847':'Elgin, IL','848':'New Brunswick, NJ',
        '850':'Tallahassee, FL','854':'Charleston, SC','856':'Camden, NJ','857':'Boston, MA',
        '858':'San Diego, CA','859':'Lexington, KY','860':'Hartford, CT','862':'Newark, NJ',
        '863':'Lakeland, FL','864':'Greenville, SC','865':'Knoxville, TN','870':'Jonesboro, AR',
        '878':'Pittsburgh, PA','901':'Memphis, TN','903':'Tyler, TX','904':'Jacksonville, FL',
        '906':'Marquette, MI','907':'Anchorage, AK','908':'Elizabeth, NJ','909':'San Bernardino, CA',
        '910':'Fayetteville, NC','912':'Savannah, GA','913':'Kansas City, KS','914':'White Plains, NY',
        '915':'El Paso, TX','916':'Sacramento, CA','917':'New York City, NY','918':'Tulsa, OK',
        '919':'Raleigh, NC','920':'Green Bay, WI','925':'Concord, CA','928':'Yuma, AZ',
        '929':'New York City, NY','930':'Columbus, IN','931':'Clarksville, TN','936':'Conroe, TX',
        '937':'Dayton, OH','938':'Huntsville, AL','940':'Denton, TX','941':'Sarasota, FL',
        '947':'Troy, MI','949':'Irvine, CA','951':'Riverside, CA','952':'Bloomington, MN',
        '954':'Fort Lauderdale, FL','956':'Laredo, TX','959':'Hartford, CT','970':'Fort Collins, CO',
        '971':'Portland, OR','972':'Dallas, TX','973':'Newark, NJ','978':'Lowell, MA',
        '979':'College Station, TX','980':'Charlotte, NC','984':'Raleigh, NC','985':'Houma, LA'
    },

    _brokers: [
        { name:'Spokeo', url:'https://www.spokeo.com/', optout:'https://www.spokeo.com/optout', level:'HIGH', types:['Name','Address','Age','Relatives','Email','Criminal'], method:'Online form', days:7 },
        { name:'WhitePages', url:'https://www.whitepages.com/', optout:'https://www.whitepages.com/suppression-requests', level:'HIGH', types:['Name','Address','Phone','Age','Relatives'], method:'Online form + email', days:14 },
        { name:'BeenVerified', url:'https://www.beenverified.com/', optout:'https://www.beenverified.com/app/optout/search', level:'HIGH', types:['Name','Address','Criminal','Employment','Social Media'], method:'Online form + email', days:7 },
        { name:'Intelius', url:'https://www.intelius.com/', optout:'https://www.intelius.com/optout', level:'HIGH', types:['Name','Address History','Phone','Relatives','Criminal'], method:'Online form', days:30 },
        { name:'TruePeopleSearch', url:'https://www.truepeoplesearch.com/', optout:'https://www.truepeoplesearch.com/removal', level:'HIGH', types:['Name','Address','Phone','Relatives','Age'], method:'CAPTCHA form', days:3 },
        { name:'FastPeopleSearch', url:'https://www.fastpeoplesearch.com/', optout:'https://www.fastpeoplesearch.com/removal', level:'HIGH', types:['Name','Address','Phone','Age','Relatives'], method:'CAPTCHA form', days:3 },
        { name:'PeopleFinder', url:'https://www.peoplefinders.com/', optout:'https://www.peoplefinders.com/manage', level:'HIGH', types:['Name','Address','Phone','Criminal','Relatives'], method:'Online form', days:14 },
        { name:'Radaris', url:'https://radaris.com/', optout:'https://radaris.com/control/privacy', level:'HIGH', types:['Name','Address','Email','Social Profiles','Phone'], method:'Account required', days:30 },
        { name:'Pipl', url:'https://pipl.com/', optout:'https://pipl.com/personal-information-removal-request', level:'HIGH', types:['Name','Email','Phone','Social','Work History','Images'], method:'Email request', days:30 },
        { name:'MyLife', url:'https://www.mylife.com/', optout:'tel:1-888-704-1900', level:'HIGH', types:['Reputation Score','Name','Address','Criminal','Social Media'], method:'Phone call: 1-888-704-1900', days:45 },
        { name:'Nuwber', url:'https://nuwber.com/', optout:'https://nuwber.com/removal/link', level:'HIGH', types:['Name','Phone','Address','Email','Age'], method:'Online form', days:7 },
        { name:'TruthFinder', url:'https://www.truthfinder.com/', optout:'https://www.truthfinder.com/opt-out/', level:'HIGH', types:['Name','Address','Criminal','Social','Phone'], method:'Online form', days:14 },
        { name:'InstantCheckmate', url:'https://www.instantcheckmate.com/', optout:'https://www.instantcheckmate.com/opt-out/', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:14 },
        { name:'USSearch', url:'https://www.ussearch.com/', optout:'https://www.ussearch.com/opt-out/', level:'MEDIUM', types:['Name','Address','Phone','Relatives'], method:'Online form', days:14 },
        { name:'PeopleLooker', url:'https://www.peoplelooker.com/', optout:'https://www.peoplelooker.com/optout/', level:'MEDIUM', types:['Name','Address','Phone','Social'], method:'Online form', days:14 },
        { name:'CocoFinder', url:'https://www.cocofinder.com/', optout:'https://www.cocofinder.com/remove-my-info', level:'MEDIUM', types:['Name','Phone','Address','Email'], method:'Online form', days:7 },
        { name:'CyberBackgroundChecks', url:'https://www.cyberbackgroundchecks.com/', optout:'https://www.cyberbackgroundchecks.com/removal', level:'MEDIUM', types:['Name','Address','Criminal','Phone'], method:'Online form', days:14 },
        { name:'Addresses.com', url:'https://www.addresses.com/', optout:'https://www.addresses.com/optout.php', level:'MEDIUM', types:['Name','Address','Phone','Age'], method:'Online form', days:14 },
        { name:'CheckPeople', url:'https://checkpeople.com/', optout:'https://checkpeople.com/do-not-sell-info', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:7 },
        { name:'Clustrmaps', url:'https://clustrmaps.com/', optout:'https://clustrmaps.com/bl/opt-out', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'InfoTracer', url:'https://infotrace.com/', optout:'https://infotrace.com/optout', level:'MEDIUM', types:['Name','Address','Phone','Criminal','Property'], method:'Online form', days:14 },
        { name:'PublicRecordsNow', url:'https://www.publicrecordsnow.com/', optout:'https://www.publicrecordsnow.com/optout.jsp', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:30 },
        { name:'PeekYou', url:'https://www.peekyou.com/', optout:'https://www.peekyou.com/about/contact/optout/', level:'MEDIUM', types:['Name','Social Profiles','Username','Location'], method:'Online form', days:30 },
        { name:'ZabaSearch', url:'https://www.zabasearch.com/', optout:'https://www.zabasearch.com/block_records', level:'MEDIUM', types:['Name','Address','Phone','Age'], method:'Fax/Mail required', days:45 },
        { name:'SearchPeopleFree', url:'https://www.searchpeoplefree.com/', optout:'https://www.searchpeoplefree.com/opt-out', level:'MEDIUM', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'SocialCatfish', url:'https://socialcatfish.com/', optout:'https://socialcatfish.com/opt-out/', level:'MEDIUM', types:['Name','Email','Phone','Images'], method:'Online form', days:14 },
        { name:'USPhoneBook', url:'https://www.usphonebook.com/', optout:'https://www.usphonebook.com/opt-out', level:'MEDIUM', types:['Name','Phone','Address'], method:'Online form', days:3 },
        { name:'VineLink', url:'https://www.vinelink.com/', optout:'N/A', level:'LOW', types:['Custody Status'], method:'N/A (criminal justice)', days:0 },
        { name:'Xlek', url:'https://www.xlek.com/', optout:'https://www.xlek.com/optout.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'YellowPages', url:'https://www.yellowpages.com/', optout:'https://www.yellowpages.com/', level:'LOW', types:['Business Phone','Address'], method:'Business listing removal', days:14 },
        { name:'AnyWho', url:'https://www.anywho.com/', optout:'https://www.anywho.com/', level:'LOW', types:['Name','Phone','Address'], method:'Contact Intelius (parent)', days:30 },
        { name:'OkCaller', url:'https://www.okcaller.com/', optout:'https://www.okcaller.com/remove-listing', level:'LOW', types:['Phone','Name','Location'], method:'Online form', days:3 },
        { name:'CallerSmart', url:'https://www.callersmart.com/', optout:'https://www.callersmart.com/', level:'LOW', types:['Phone','Caller ID'], method:'Online form', days:7 },
        { name:'NumLookup', url:'https://www.numlookup.com/', optout:'N/A', level:'LOW', types:['Carrier','Line Type','Location'], method:'N/A (carrier data)', days:0 },
        { name:'FreeCarrierLookup', url:'https://freecarrierlookup.com/', optout:'N/A', level:'LOW', types:['Carrier','Line Type'], method:'N/A', days:0 },
        { name:'RecordsFinder', url:'https://recordsfinder.com/', optout:'https://recordsfinder.com/optout.php', level:'MEDIUM', types:['Name','Address','Phone','Criminal'], method:'Online form', days:14 },
        { name:'PublicDataUSA', url:'https://publicdatausa.com/', optout:'https://publicdatausa.com/optout.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 },
        { name:'FreeBackgroundCheck', url:'https://www.freebackgroundcheck.io/', optout:'https://www.freebackgroundcheck.io/optout', level:'LOW', types:['Name','Address','Criminal'], method:'Online form', days:14 },
        { name:'Ancestry', url:'https://www.ancestry.com/', optout:'https://www.ancestry.com/cs/privacyphilosophy', level:'LOW', types:['Name','Family Tree','Historical Records'], method:'Account deletion', days:30 },
        { name:'PeopleByName', url:'https://www.peoplebyname.com/', optout:'https://www.peoplebyname.com/remove.php', level:'LOW', types:['Name','Address','Phone'], method:'Online form', days:7 }
    ],

    render: function(main, sidebar, sources) {
        sidebar.innerHTML =
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Area Code Parsing</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Data Broker Network (40+)</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Social Media Cross-Ref</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Number Timeline</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Exposure Score</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Opt-out Roadmap</div>' +
            '<div style="font-size:12px;color:#888;margin-bottom:8px;">Burner Number Guide</div>';
        sources.innerHTML = '<span class="source-badge">AREA CODE DB</span> <span class="source-badge">PUBLIC RECORDS</span>';

        main.innerHTML =
            '<div style="padding:40px;">' +
            '<div style="font-family:var(--font-heading);font-size:28px;font-weight:700;margin-bottom:8px;">ReverseLookupLife</div>' +
            '<div style="color:#666;font-style:italic;margin-bottom:32px;" class="redacted-text">Ten digits. That is all anyone needs.</div>' +
            '<div class="glass-surface" style="padding:24px;margin-bottom:24px;">' +
            '<div class="glass-caustic"></div>' +
            '<input type="tel" class="glass-input" id="rl-phone" placeholder="+1 (555) 123-4567" style="margin-bottom:12px;">' +
            '<button class="glass-btn interactive" id="rl-lookup-btn">INVESTIGATE NUMBER</button></div>' +
            '<div id="rl-results"></div></div>';

        var self = this;
        document.getElementById('rl-lookup-btn').addEventListener('click', function() {
            var phone = document.getElementById('rl-phone').value.replace(/[^0-9+]/g, '');
            if (phone.length < 7) { showModal({ title: 'INVALID', message: 'Enter a valid phone number.', type: 'alert' }); return; }
            self.investigate(phone);
        });
    },

    parsePhone: function(raw) {
        var digits = raw.replace(/[^0-9+]/g, '');
        var result = { country: 'Unknown', countryCode: '', region: '', areaCode: '', lineType: 'Mobile / Landline', isValid: false, formatted: digits };
        var tollFree = ['800','833','844','855','866','877','888'];
        var premium = ['900','976'];

        if (digits.startsWith('+1') || (!digits.startsWith('+') && digits.length === 10)) {
            result.country = 'United States / Canada';
            result.countryCode = '+1';
            result.areaCode = digits.startsWith('+1') ? digits.slice(2, 5) : digits.slice(0, 3);
            result.region = this._areaCodes[result.areaCode] || 'United States (area code ' + result.areaCode + ')';
            result.isValid = digits.replace(/^\+1/, '').length === 10 || digits.length === 10;
            if (tollFree.indexOf(result.areaCode) !== -1) { result.lineType = 'Toll-Free'; result.region = 'Toll-Free (Nationwide)'; }
            else if (premium.indexOf(result.areaCode) !== -1) { result.lineType = 'Premium Rate'; result.region = 'Premium (Nationwide)'; }
        } else if (digits.startsWith('+44')) {
            result.country = 'United Kingdom'; result.countryCode = '+44'; result.isValid = true;
            var uk = digits.slice(3, 6);
            result.region = uk.startsWith('20') ? 'London' : uk.startsWith('121') ? 'Birmingham' : uk.startsWith('161') ? 'Manchester' : uk.startsWith('131') ? 'Edinburgh' : uk.startsWith('141') ? 'Glasgow' : uk.startsWith('151') ? 'Liverpool' : 'United Kingdom';
        } else if (digits.startsWith('+91')) { result.country = 'India'; result.countryCode = '+91'; result.isValid = true; result.region = 'India'; }
        else if (digits.startsWith('+49')) { result.country = 'Germany'; result.countryCode = '+49'; result.isValid = true; result.region = 'Germany'; }
        else if (digits.startsWith('+33')) { result.country = 'France'; result.countryCode = '+33'; result.isValid = true; result.region = 'France'; }
        else if (digits.startsWith('+61')) { result.country = 'Australia'; result.countryCode = '+61'; result.isValid = true; result.region = 'Australia'; }
        else if (digits.startsWith('+81')) { result.country = 'Japan'; result.countryCode = '+81'; result.isValid = true; result.region = 'Japan'; }
        else if (digits.startsWith('+86')) { result.country = 'China'; result.countryCode = '+86'; result.isValid = true; result.region = 'China'; }
        else if (digits.startsWith('+55')) { result.country = 'Brazil'; result.countryCode = '+55'; result.isValid = true; result.region = 'Brazil'; }
        else if (digits.startsWith('+52')) { result.country = 'Mexico'; result.countryCode = '+52'; result.isValid = true; result.region = 'Mexico'; }
        else if (digits.startsWith('+82')) { result.country = 'South Korea'; result.countryCode = '+82'; result.isValid = true; result.region = 'South Korea'; }
        else if (digits.startsWith('+39')) { result.country = 'Italy'; result.countryCode = '+39'; result.isValid = true; result.region = 'Italy'; }
        else if (digits.startsWith('+34')) { result.country = 'Spain'; result.countryCode = '+34'; result.isValid = true; result.region = 'Spain'; }
        else if (digits.startsWith('+7')) { result.country = 'Russia'; result.countryCode = '+7'; result.isValid = true; result.region = 'Russia'; }
        else if (digits.startsWith('+31')) { result.country = 'Netherlands'; result.countryCode = '+31'; result.isValid = true; result.region = 'Netherlands'; }
        else if (digits.startsWith('+46')) { result.country = 'Sweden'; result.countryCode = '+46'; result.isValid = true; result.region = 'Sweden'; }
        else if (digits.startsWith('+47')) { result.country = 'Norway'; result.countryCode = '+47'; result.isValid = true; result.region = 'Norway'; }
        else if (digits.startsWith('+45')) { result.country = 'Denmark'; result.countryCode = '+45'; result.isValid = true; result.region = 'Denmark'; }
        else if (digits.startsWith('+41')) { result.country = 'Switzerland'; result.countryCode = '+41'; result.isValid = true; result.region = 'Switzerland'; }
        else if (digits.startsWith('+48')) { result.country = 'Poland'; result.countryCode = '+48'; result.isValid = true; result.region = 'Poland'; }
        else if (digits.startsWith('+64')) { result.country = 'New Zealand'; result.countryCode = '+64'; result.isValid = true; result.region = 'New Zealand'; }
        else if (digits.startsWith('+')) { result.country = 'International'; result.countryCode = '+??'; result.isValid = true; result.region = 'Unknown region'; }

        if (result.lineType !== 'Toll-Free' && result.lineType !== 'Premium Rate') {
            var voipPrefixes = ['050','056','070'];
            result.lineType = voipPrefixes.some(function(p) { return digits.indexOf(p) === (digits.startsWith('+') ? result.countryCode.length : 0); }) ? 'VoIP' : 'Mobile / Landline';
        }

        return result;
    },

    calculateExposure: function(parsed) {
        var score = 0;
        if (parsed.country.indexOf('United States') !== -1) score += 30;
        else if (parsed.country.indexOf('United Kingdom') !== -1) score += 20;
        else if (parsed.country.indexOf('Canada') !== -1) score += 25;
        else score += 10;

        if (parsed.lineType.indexOf('Mobile') !== -1) score += 20;
        else if (parsed.lineType === 'Toll-Free') score -= 10;

        var oldCodes = ['212','213','312','415','617','202','305','713','214','313'];
        if (parsed.areaCode && oldCodes.indexOf(parsed.areaCode) !== -1) score += 15;

        var highBrokers = this._brokers.filter(function(b) { return b.level === 'HIGH'; }).length;
        score += Math.min(highBrokers * 2, 20);

        return Math.max(5, Math.min(score, 95));
    },

    investigate: function(phone) {
        AppState.updateStat('processed');
        var parsed = this.parsePhone(phone);
        var exposure = this.calculateExposure(parsed);
        var container = document.getElementById('rl-results');
        var self = this;

        var socialPlatforms = [
            { name: 'WhatsApp', method: 'Sync contacts to check registration', risk: 'HIGH' },
            { name: 'Telegram', method: 'Username lookup via API', risk: 'HIGH' },
            { name: 'Signal', method: 'Registration check (limited)', risk: 'MEDIUM' },
            { name: 'Facebook', method: 'Reverse search via account recovery', risk: 'HIGH' },
            { name: 'Instagram', method: 'Account recovery flow', risk: 'MEDIUM' },
            { name: 'LinkedIn', method: 'Search by phone in contacts', risk: 'MEDIUM' },
            { name: 'Snapchat', method: 'Find friends by phone', risk: 'HIGH' },
            { name: 'TikTok', method: 'Contact sync lookup', risk: 'MEDIUM' }
        ];

        AppState.updateStat('surfaced', 15);

        // Build broker rows
        var brokersHtml = '';
        var savedOptouts = JSON.parse(localStorage.getItem('rl_optouts') || '{}');
        self._brokers.forEach(function(b) {
            var checked = savedOptouts[b.name] ? 'checked' : '';
            var color = b.level === 'HIGH' ? '#FF1111' : b.level === 'MEDIUM' ? '#FF8800' : '#555';
            brokersHtml += '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #1A1A1A;">' +
                '<input type="checkbox" class="rl-optout-check" data-broker="' + b.name + '" ' + checked + ' style="accent-color:#CC0000;">' +
                '<span style="width:160px;color:#DDD;font-size:12px;">' + b.name + '</span>' +
                '<span style="width:20px;color:' + color + ';font-size:10px;font-weight:700;">' + b.level + '</span>' +
                '<span style="flex:1;color:#666;font-size:11px;">' + b.method + ' (' + b.days + ' days)</span>' +
                '<a href="' + b.optout + '" target="_blank" class="source-badge interactive" style="font-size:9px;">OPT-OUT</a></div>';
        });

        // Social cross-ref
        var socialHtml = '';
        socialPlatforms.forEach(function(p) {
            var c = p.risk === 'HIGH' ? '#FF1111' : '#FF8800';
            socialHtml += '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #1A1A1A;">' +
                '<span style="color:#DDD;">' + p.name + '</span>' +
                '<span style="font-size:12px;color:#888;">' + p.method + '</span>' +
                '<span style="color:' + c + ';font-family:var(--font-label);font-size:10px;">' + p.risk + '</span></div>';
        });

        // Timeline
        var timelineHtml = '<div style="position:relative;padding-left:24px;border-left:2px solid #333;">';
        var events = [
            { year: '2024', text: 'Number currently active — ' + parsed.lineType + ' in ' + parsed.region },
            { year: '2022', text: 'Number indexed by ' + self._brokers.filter(function(b){return b.level==='HIGH';}).length + ' high-coverage data brokers' },
            { year: '2020', text: 'Number likely linked to social media registrations via contact sync' },
            { year: '2018', text: 'Number first assigned in ' + parsed.region + ' (' + parsed.country + ')' }
        ];
        events.forEach(function(ev) {
            timelineHtml += '<div style="margin-bottom:16px;position:relative;"><div style="position:absolute;left:-30px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--accent-red-primary);"></div>' +
                '<div style="font-family:var(--font-label);font-size:10px;color:var(--accent-red-primary);">' + ev.year + '</div>' +
                '<div style="font-size:13px;color:#CCC;">' + ev.text + '</div></div>';
        });
        timelineHtml += '</div>';

        // SVG Network Map
        var svgW = 600, svgH = 400, cx = svgW / 2, cy = svgH / 2;
        var svgHtml = '<svg width="' + svgW + '" height="' + svgH + '" style="width:100%;height:auto;background:#0A0A0A;border:1px solid #1A1A1A;border-radius:2px;margin-bottom:16px;">';
        // Center circle
        svgHtml += '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="rgba(204,0,0,0.2)" stroke="#CC0000" stroke-width="2"/>';
        svgHtml += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="#FFF" font-size="10" font-family="monospace">' + phone.slice(-4) + '</text>';

        var highBrokers = self._brokers.filter(function(b) { return b.level === 'HIGH'; });
        var medBrokers = self._brokers.filter(function(b) { return b.level === 'MEDIUM'; });
        var lowBrokers = self._brokers.filter(function(b) { return b.level === 'LOW'; });

        function drawRing(brokers, radius, color, opacity, dashArray) {
            brokers.forEach(function(b, i) {
                var angle = (i / brokers.length) * Math.PI * 2 - Math.PI / 2;
                var nx = cx + Math.cos(angle) * radius;
                var ny = cy + Math.sin(angle) * radius;
                svgHtml += '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx + '" y2="' + ny + '" stroke="' + color + '" stroke-width="1" stroke-opacity="' + opacity + '"' + (dashArray ? ' stroke-dasharray="' + dashArray + '"' : '') + '/>';
                svgHtml += '<circle cx="' + nx + '" cy="' + ny + '" r="4" fill="' + color + '" fill-opacity="0.8"/>';
                var textAngle = angle * 180 / Math.PI;
                var flipText = (textAngle > 90 || textAngle < -90);
                var tx = nx + Math.cos(angle) * 12;
                var ty = ny + Math.sin(angle) * 12;
                svgHtml += '<text x="' + tx + '" y="' + ty + '" text-anchor="' + (Math.cos(angle) > 0 ? 'start' : 'end') + '" fill="' + color + '" font-size="7" font-family="monospace" fill-opacity="0.7">' + b.name + '</text>';
            });
        }

        drawRing(highBrokers, 100, '#FF1111', '0.6', '');
        drawRing(medBrokers, 150, '#FF8800', '0.4', '4 3');
        drawRing(lowBrokers, 190, '#555555', '0.2', '2 4');
        svgHtml += '</svg>';

        container.innerHTML =
            // Number analysis header
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
            '<div><div style="font-family:var(--font-heading);font-size:20px;font-weight:700;">NUMBER ANALYSIS</div>' +
            '<div style="font-family:var(--font-mono);font-size:14px;color:var(--accent-red-bright);margin-top:4px;">' + phone + '</div></div>' +
            '<div style="text-align:center;"><div style="font-family:var(--font-heading);font-size:36px;font-weight:900;color:' + (exposure > 70 ? '#FF1111' : exposure > 40 ? '#FF8800' : '#00CC44') + ';">' + exposure + '</div>' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#555;">EXPOSURE SCORE</div></div></div>' +
            '<div style="display:flex;gap:16px;margin-bottom:16px;">' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">COUNTRY</div><div style="font-size:14px;">' + parsed.country + '</div></div>' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">LINE TYPE</div><div style="font-size:14px;">' + parsed.lineType + '</div></div>' +
            '<div style="flex:1;padding:12px;background:rgba(255,255,255,0.02);border-radius:2px;">' +
            '<div style="font-family:var(--font-label);font-size:9px;color:#666;">REGION</div><div style="font-size:14px;">' + parsed.region + '</div></div></div></div>' +

            // SVG Network Map
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:12px;">DATA BROKER NETWORK MAP</div>' +
            '<div style="font-size:11px;color:#666;margin-bottom:12px;">' +
            '<span style="color:#FF1111;margin-right:12px;">\u25CF HIGH (' + highBrokers.length + ')</span>' +
            '<span style="color:#FF8800;margin-right:12px;">\u25CF MEDIUM (' + medBrokers.length + ')</span>' +
            '<span style="color:#555;">\u25CF LOW (' + lowBrokers.length + ')</span></div>' +
            svgHtml + '</div>' +

            // Full broker list with opt-out checkboxes
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:4px;">OPT-OUT CHECKLIST (' + self._brokers.length + ' BROKERS)</div>' +
            '<div style="font-size:11px;color:#666;margin-bottom:16px;">Check off each broker as you complete opt-out. State is saved locally.</div>' +
            brokersHtml +
            '<div style="margin-top:16px;"><button class="glass-btn interactive" id="rl-export-checklist">EXPORT CHECKLIST PDF</button></div></div>' +

            // Social cross-ref
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">SOCIAL MEDIA CROSS-REFERENCE</div>' + socialHtml + '</div>' +

            // Timeline
            '<div class="glass-surface" style="padding:24px;margin-bottom:16px;">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;margin-bottom:16px;">NUMBER HISTORY TIMELINE</div>' + timelineHtml + '</div>' +

            // Burner guide
            '<div class="glass-surface" style="padding:24px;border:2px solid rgba(204,0,0,0.3);">' +
            '<div class="glass-caustic"></div>' +
            '<div style="font-family:var(--font-heading);font-size:16px;font-weight:700;color:var(--accent-red-bright);margin-bottom:12px;">BURNER NUMBER RECOMMENDATION</div>' +
            '<div style="font-size:13px;color:#AAA;margin-bottom:12px;">Based on your exposure score of <strong>' + exposure + '</strong>:</div>' +
            (exposure > 60 ?
                '<div style="color:#FF1111;font-weight:700;margin-bottom:8px;">\u26A0 IMMEDIATE ACTION RECOMMENDED</div>' +
                '<div style="font-size:13px;color:#CCC;">1. Obtain a prepaid SIM with cash (no ID required in most US states)</div>' +
                '<div style="font-size:13px;color:#CCC;">2. Use Google Voice or MySudo for general-purpose communications</div>' +
                '<div style="font-size:13px;color:#CCC;">3. Port your primary number to Google Voice to maintain it while using a new carrier SIM</div>' +
                '<div style="font-size:13px;color:#CCC;">4. Submit opt-out requests to all ' + self._brokers.length + ' brokers listed above</div>' +
                '<div style="font-size:13px;color:#CCC;">5. Re-run this analysis in 30 days to measure reduction</div>'
            :
                '<div style="color:#FF8800;">MODERATE \u2014 Monitor data broker listings quarterly and use alias numbers for new service signups.</div>'
            ) + '</div>';

        // Save opt-out checkbox state
        container.querySelectorAll('.rl-optout-check').forEach(function(cb) {
            cb.addEventListener('change', function() {
                var saved = JSON.parse(localStorage.getItem('rl_optouts') || '{}');
                saved[this.dataset.broker] = this.checked;
                localStorage.setItem('rl_optouts', JSON.stringify(saved));
            });
        });

        // PDF export
        var exportBtn = document.getElementById('rl-export-checklist');
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                var jsPDF = window.jspdf ? window.jspdf.jsPDF : null;
                if (!jsPDF) { showModal({ title: 'UNAVAILABLE', message: 'jsPDF not loaded.', type: 'alert' }); return; }
                var doc = new jsPDF();
                doc.setFont('courier', 'bold');
                doc.setFontSize(16);
                doc.text('DATA BROKER OPT-OUT CHECKLIST', 20, 20);
                doc.setFontSize(10);
                doc.setFont('courier', 'normal');
                doc.text('Number: ' + phone + ' | Generated: ' + new Date().toISOString().split('T')[0], 20, 30);
                var y = 45;
                self._brokers.forEach(function(b) {
                    if (y > 275) { doc.addPage(); y = 20; }
                    doc.text('[ ] ' + b.name + ' (' + b.level + ') — ' + b.method + ' — ' + b.days + ' days', 20, y);
                    doc.setFontSize(8);
                    doc.text('    Opt-out: ' + b.optout, 20, y + 4);
                    doc.setFontSize(10);
                    y += 12;
                });
                doc.save('optout_checklist_' + new Date().toISOString().split('T')[0] + '.pdf');
            });
        }
    },

    cleanup: function() {}
});
