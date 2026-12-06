/* Conținut: Europa politică, România administrativă, ape, curiozități */
const GEO = {};

/* ---------- EUROPA: țări ----------
   id, nume, capitală, regiune, guvernământ (R=republică, M=monarhie), vecini, extra */
GEO.REG_EU = {
  nord:   {n:"Nordică",      c:"#b8c6ea"},
  baltic: {n:"Baltică",      c:"#a9d8cf"},
  vest:   {n:"Vest",         c:"#b9d98f"},
  centru: {n:"Centrală",     c:"#f3c98b"},
  est:    {n:"Est",          c:"#d6bde6"},
  sudest: {n:"Sud-Est (Balcani)", c:"#f0a98f"},
  sud:    {n:"Sud (Mediteraneană)", c:"#efe08a"}
};
GEO.COUNTRIES = [
 {id:"ALB",n:"Albania",cap:"Tirana",reg:"sudest",gov:"R",nb:["MNE","KOS","MKD","GRC"],ex:["Populația urbană sub 50% (caiet)","Pe teritoriul ei: lacurile Ohrid și Prespa (tectonice)","Religie musulmană, în Europa"]},
 {id:"AND",n:"Andorra",cap:"Andorra la Vella",reg:"sud",gov:"M",nb:["FRA","ESP"],ex:["Monarhie (coprinți: episcopul de Urgell și președintele Franței)","Stat foarte mic, în Pirinei"]},
 {id:"AUT",n:"Austria",cap:"Viena",reg:"centru",gov:"R",nb:["DEU","CZE","SVK","HUN","SVN","ITA","CHE","LIE"],ex:["Populație urbană între 50% și 60%","Dunărea trece prin Viena","Electrificarea feroviară ridicată"]},
 {id:"BLR",n:"Belarus",cap:"Minsk",reg:"est",gov:"R",nb:["RUS","UKR","POL","LTU","LVA"],ex:["Apare ca stat independent după dezmembrarea URSS (1991)"]},
 {id:"BEL",n:"Belgia",cap:"Bruxelles",reg:"vest",gov:"M",nb:["FRA","LUX","DEU","NLD"],ex:["Monarhie","Portul Anvers, printre cele mari ale Europei"]},
 {id:"BIH",n:"Bosnia și Herțegovina",cap:"Sarajevo",reg:"sudest",gov:"R",nb:["HRV","SRB","MNE"],ex:["A apărut din dezmembrarea Iugoslaviei (1992)","Populație urbană sub 50%"]},
 {id:"BGR",n:"Bulgaria",cap:"Sofia",reg:"sudest",gov:"R",nb:["ROU","SRB","MKD","GRC"],ex:["Limbă slavă","Se învecinează cu România pe Dunăre"]},
 {id:"HRV",n:"Croația",cap:"Zagreb",reg:"sudest",gov:"R",nb:["SVN","HUN","SRB","BIH","MNE"],ex:["Din dezmembrarea Iugoslaviei (1991–1992)","Lacurile Plitvice (carstice)"]},
 {id:"CYP",n:"Cipru",cap:"Nicosia",reg:"sudest",gov:"R",nb:[],ex:["Pe insulă: bazele britanice Dekelia și Akrotiri","În nord: Republica Autonomă Turcă a Ciprului de Nord"]},
 {id:"CZE",n:"Cehia",cap:"Praga",reg:"centru",gov:"R",nb:["DEU","POL","SVK","AUT"],ex:["Din dezmembrarea Cehoslovaciei (1993)","Munții Beskizi (Cehia / Slovacia / Polonia)"]},
 {id:"DNK",n:"Danemarca",cap:"Copenhaga",reg:"nord",gov:"M",nb:["DEU"],ex:["Monarhie","Deține Groenlanda și Insulele Faroe","Podul Öresund o leagă de Suedia"]},
 {id:"EST",n:"Estonia",cap:"Tallinn",reg:"baltic",gov:"R",nb:["RUS","LVA"],ex:["Stat baltic, ieșit din URSS (1991)"]},
 {id:"FIN",n:"Finlanda",cap:"Helsinki",reg:"nord",gov:"R",nb:["SWE","NOR","RUS"],ex:["„Țara celor 1000 de lacuri” (lacuri glaciare)","Îi aparțin Insulele Åland","Limbă fino-ugrică; religie protestantă"]},
 {id:"FRA",n:"Franța",cap:"Paris",reg:"vest",gov:"R",nb:["BEL","LUX","DEU","CHE","ITA","MCO","ESP","AND"],ex:["TGV Paris–Lyon (1981)","Viaductul Millau: cel mai înalt pod din Europa","Aeroportul Paris–Charles de Gaulle","Marsilia: oraș grecesc străvechi"]},
 {id:"DEU",n:"Germania",cap:"Berlin",reg:"centru",gov:"R",nb:["DNK","POL","CZE","AUT","CHE","FRA","LUX","BEL","NLD"],ex:["Zidul Berlinului 1989, unificarea 1990","Aeroportul Frankfurt pe Main","Duisburg: cel mai mare port interior (pe Rin)","Populație urbană peste 60%"]},
 {id:"GRC",n:"Grecia",cap:"Atena",reg:"sudest",gov:"R",nb:["ALB","MKD","BGR"],ex:["Primul stat ortodox din Uniunea Europeană (a intrat în 1981)","Atena: oraș grecesc antic","Pe teritoriul ei: Muntele Athos (stat teocratic)","Măslini și viță-de-vie"]},
 {id:"HUN",n:"Ungaria",cap:"Budapesta",reg:"centru",gov:"R",nb:["SVK","UKR","ROU","SRB","HRV","SVN","AUT"],ex:["Limbă fino-ugrică","Munții Mátra și Bükk, vf. Kékes (vulcanici)"]},
 {id:"ISL",n:"Islanda",cap:"Reykjavík",reg:"nord",gov:"R",nb:[],ex:["Densitatea minimă din Europa (3,7 loc/km²)","Energie geotermală, vulcani","Independentă din 1944, ruptă de Danemarca"]},
 {id:"IRL",n:"Irlanda",cap:"Dublin",reg:"vest",gov:"R",nb:["GBR"],ex:["Se învecinează cu Irlanda de Nord (Regatul Unit)","Sporul natural pozitiv"]},
 {id:"ITA",n:"Italia",cap:"Roma",reg:"sud",gov:"R",nb:["FRA","CHE","AUT","SVN","SMR","VAT"],ex:["Roma: cel mai mare oraș al antichității","Enclave: Vatican și San Marino","Tunelul Apenini (18,5 km)","Lacuri: Como, Maggiore, Garda; vulcanice: Albano, Bolsena, Nemi"]},
 {id:"KOS",n:"Kosovo",cap:"Priștina",reg:"sudest",gov:"R",nb:["SRB","MNE","ALB","MKD"],ex:["Independent din 2008","Nu este recunoscut de toate statele"]},
 {id:"LVA",n:"Letonia",cap:"Riga",reg:"baltic",gov:"R",nb:["EST","LTU","BLR","RUS"],ex:["Spor natural negativ (−7,1‰)","Stat baltic"]},
 {id:"LIE",n:"Liechtenstein",cap:"Vaduz",reg:"centru",gov:"M",nb:["CHE","AUT"],ex:["Monarhie, între Elveția și Austria"]},
 {id:"LTU",n:"Lituania",cap:"Vilnius",reg:"baltic",gov:"R",nb:["LVA","BLR","POL","RUS"],ex:["Stat baltic","Se învecinează cu exclava rusă Kaliningrad"]},
 {id:"LUX",n:"Luxemburg",cap:"Luxemburg",reg:"vest",gov:"M",nb:["BEL","DEU","FRA"],ex:["Monarhie","Electrificare feroviară 95,2%"]},
 {id:"MKD",n:"Macedonia de Nord",cap:"Skopje",reg:"sudest",gov:"R",nb:["SRB","KOS","ALB","GRC","BGR"],ex:["Din dezmembrarea Iugoslaviei","Lacurile tectonice Ohrid și Prespa"]},
 {id:"MLT",n:"Malta",cap:"Valletta",reg:"sud",gov:"R",nb:[],ex:["Stat insular în Marea Mediterană"]},
 {id:"GBR",n:"Regatul Unit",cap:"Londra",reg:"vest",gov:"M",nb:["IRL"],ex:["Prima cale ferată: Stockton–Darlington (1825)","Liverpool–Manchester (1830)","Aeroportul Londra–Heathrow","Ovine numeroase; populație urbană peste 60%","Deține Insula Man, Insulele Normande, Gibraltar, Dekelia și Akrotiri"]},
 {id:"MDA",n:"Republica Moldova",cap:"Chișinău",reg:"est",gov:"R",nb:["ROU","UKR"],ex:["Populație urbană sub 50%","Se învecinează cu România pe Prut"]},
 {id:"MCO",n:"Monaco",cap:"Monaco",reg:"sud",gov:"M",nb:["FRA"],ex:["Densitatea maximă: 24.475 loc/km²","Monarhie"]},
 {id:"MNE",n:"Muntenegru",cap:"Podgorica",reg:"sudest",gov:"R",nb:["HRV","BIH","SRB","KOS","ALB"],ex:["Se desparte de Serbia în 2006"]},
 {id:"NOR",n:"Norvegia",cap:"Oslo",reg:"nord",gov:"M",nb:["SWE","FIN","RUS"],ex:["Monarhie; deține Svalbard și Jan Mayen","Tunelul Lærdal: 24,5 km, cel mai lung tunel rutier din lume (Oslo–Bergen)","Energie din apele curgătoare"]},
 {id:"NLD",n:"Olanda",cap:"Amsterdam",reg:"vest",gov:"M",nb:["BEL","DEU"],ex:["Portul Rotterdam: cel mai mare din Europa","Aeroportul Amsterdam Schiphol","Populație urbană peste 60%"]},
 {id:"POL",n:"Polonia",cap:"Varșovia",reg:"centru",gov:"R",nb:["DEU","CZE","SVK","UKR","BLR","LTU","RUS"],ex:["Silezia: bazin industrial tradițional","Fluviile Vistula și Odra","Munții Tatra (Tatra Mare) la graniță cu Slovacia"]},
 {id:"PRT",n:"Portugalia",cap:"Lisabona",reg:"sud",gov:"R",nb:["ESP"],ex:["Excepție: populația urbană nu domină","Fluviul Tajo se varsă aici în Atlantic"]},
 {id:"ROU",n:"România",cap:"București",reg:"sudest",gov:"R",nb:["UKR","MDA","BGR","SRB","HUN"],ex:["Dunărea intră la Baziaș și se varsă prin Delta Dunării","~98% din apele curgătoare ajung în Dunăre"]},
 {id:"RUS",n:"Federația Rusă",cap:"Moscova",reg:"est",gov:"R",nb:["NOR","FIN","EST","LVA","LTU","BLR","UKR","POL"],ex:["Cel mai mare stat: 17 mil. km²","Exclava Kaliningrad","Aeroportul Moscova–Șeremetievo"]},
 {id:"SMR",n:"San Marino",cap:"San Marino",reg:"sud",gov:"R",nb:["ITA"],ex:["Enclavă în Italia (stat în stat)","Cea mai veche republică din lume"]},
 {id:"SRB",n:"Serbia",cap:"Belgrad",reg:"sudest",gov:"R",nb:["HUN","ROU","BGR","MKD","KOS","MNE","BIH","HRV"],ex:["Din Serbia și Muntenegru (separate în 2006)","Dunărea trece prin Belgrad"]},
 {id:"SVK",n:"Slovacia",cap:"Bratislava",reg:"centru",gov:"R",nb:["CZE","POL","UKR","HUN","AUT"],ex:["Din dezmembrarea Cehoslovaciei (1993)","Bratislava: capătul sectorului superior al Dunării","Munții Tatra Mare, Tatra Mică, Fatra, Carpații Albi și Mici"]},
 {id:"SVN",n:"Slovenia",cap:"Ljubljana",reg:"sudest",gov:"R",nb:["ITA","AUT","HUN","HRV"],ex:["Din dezmembrarea Iugoslaviei (1991)"]},
 {id:"ESP",n:"Spania",cap:"Madrid",reg:"sud",gov:"M",nb:["PRT","FRA","AND"],ex:["Măsline și viță-de-vie","Gibraltar: cândva spaniol, azi britanic","Fluviile Ebro, Duero, Tajo, Guadalquivir"]},
 {id:"SWE",n:"Suedia",cap:"Stockholm",reg:"nord",gov:"M",nb:["NOR","FIN"],ex:["Monarhie","Lacurile Vänern, Vättern, Mälaren","Podul Öresund","Åland a fost suedez, azi finlandez"]},
 {id:"CHE",n:"Elveția",cap:"Berna",reg:"centru",gov:"R",nb:["DEU","FRA","ITA","AUT","LIE"],ex:["Tunelurile alpine Simplon (20 km) și Saint-Gothard (15 km)","Lacul Geneva (Leman), Boden","Electrificare feroviară 99,7%"]},
 {id:"UKR",n:"Ucraina",cap:"Kiev",reg:"est",gov:"R",nb:["RUS","BLR","POL","SVK","HUN","ROU","MDA"],ex:["Spor natural negativ","Donbass: bazin industrial","Crimeea a fost „dată cadou” Ucrainei în 1954"]},
 {id:"VAT",n:"Vatican (Sfântul Scaun)",cap:"Vatican",reg:"sud",gov:"M",nb:["ITA"],ex:["Cel mai mic stat din lume (0,44 km²)","Singurul stat care nu e în ONU","Enclavă în Italia"]}
];
GEO.COUNTRIES.forEach(c=>{c.nb=c.nb.slice()});
/* simetrizare vecini */
(function(){const m={};GEO.COUNTRIES.forEach(c=>m[c.id]=c);GEO.COUNTRIES.forEach(c=>c.nb.forEach(o=>{if(m[o]&&!m[o].nb.includes(c.id))m[o].nb.push(c.id);}));GEO.CMAP=m;})();

/* ---------- Teritorii speciale ---------- */
GEO.TERRITORIES = [
 {id:"GRL",n:"Groenlanda",of:"Danemarca",cap:"Nuuk",k:"Teritoriu autonom",x:"Cea mai mare insulă din lume, între Atlantic și Oceanul Arctic (geografic ține de America de Nord). Are guvern propriu, dar aparține Danemarcei. A ieșit din Comunitatea Economică Europeană în 1985, prin Tratatul Groenlandei, pentru că nu s-a împăcat cu politica de pescuit."},
 {id:"FRO",n:"Insulele Faroe",of:"Danemarca",cap:"Tórshavn",k:"Teritoriu autonom",x:"Arhipelag în Atlanticul de Nord, între Scoția, Islanda și Norvegia. Are parlament propriu și nu face parte din UE, deși Danemarca face. În caiet: ~90% populație băștinașă."},
 {id:"NJM",n:"Jan Mayen",of:"Norvegia",cap:"—",k:"Insulă a Norvegiei",x:"Insulă vulcanică izolată în Oceanul Arctic, la nord-est de Islanda. Nu are locuitori permanenți, doar personalul unei stații meteo. Face parte direct din Norvegia."},
 {id:"NSV",n:"Svalbard",of:"Norvegia",cap:"Longyearbyen",k:"Arhipelag al Norvegiei",x:"Arhipelag în Oceanul Arctic, la jumătatea drumului dintre Norvegia și Polul Nord. Are stații științifice și mine de cărbune. În caiet: „baze militare”; de fapt, prin Tratatul Svalbard (1920) arhipelagul e demilitarizat."},
 {id:"IMN",n:"Insula Man",of:"Regatul Unit",cap:"Douglas",k:"Dependență a Coroanei britanice",x:"Insulă în Marea Irlandei, între Marea Britanie și Irlanda. Nu face parte din Regatul Unit: are parlament propriu, dar regele britanic e conducătorul ei, iar Londra se ocupă de apărare. În caiet: „au fost prizonieri de război” (în ambele războaie mondiale au fost lagăre pe insulă)."},
 {id:"JEY",n:"Jersey (Insulele Normande)",of:"Regatul Unit",cap:"Saint Helier",k:"Dependență a Coroanei britanice",x:"Cea mai mare dintre Insulele Normande, în Canalul Mânecii, lângă coasta Franței (Normandia). Ca Insula Man, are guvern propriu și nu face parte din Regatul Unit, dar ține de Coroana britanică. În caiet: „între Regat și Franța”."},
 {id:"GGY",n:"Guernsey (Insulele Normande)",of:"Regatul Unit",cap:"Saint Peter Port",k:"Dependență a Coroanei britanice",x:"A doua mare insulă din Insulele Normande, în Canalul Mânecii, lângă coasta Franței. Are guvern propriu și ține de Coroana britanică, la fel ca Jersey."},
 {id:"GIB",n:"Gibraltar",of:"Regatul Unit",cap:"Gibraltar",k:"Teritoriu britanic de peste mări",x:"Peninsulă mică, cu o stâncă uriașă, în sudul Spaniei, la strâmtoarea Gibraltar. A fost spaniolă și a trecut la britanici prin Tratatul de la Utrecht (1713); Spania o cere înapoi și azi. Dacă s-ar închide strâmtoarea, s-ar bloca navigația între Atlantic și Mediterană."},
 {id:"ALD",n:"Insulele Åland",of:"Finlanda",cap:"Mariehamn",k:"Regiune autonomă a Finlandei",x:"Arhipelag cu peste 6.000 de insule, între Suedia și Finlanda, la intrarea în Golful Botnic. A fost al Suediei, azi e al Finlandei, dar locuitorii vorbesc suedeza. E demilitarizat și are taxe speciale (în caiet: „paradis fiscal”)."},
 {id:"ESB",n:"Dekelia (bază militară britanică)",of:"Regatul Unit (în Cipru)",cap:"—",k:"Bază militară britanică",x:"Zonă din sud-estul Ciprului, lângă Larnaca, rămasă Marii Britanii când Ciprul a devenit independent (1960). E teritoriu britanic, nu cipriot."},
 {id:"WSB",n:"Akrotiri (bază militară britanică)",of:"Regatul Unit (în Cipru)",cap:"—",k:"Bază militară britanică",x:"Zonă din sudul Ciprului, lângă Limassol, cu un aeroport militar britanic. La fel ca Dekelia, a rămas britanică după independența Ciprului (1960)."},
 {id:"CYN",n:"Ciprul de Nord",of:"Republica Turcă a Ciprului de Nord",cap:"Nicosia de Nord",k:"Stat recunoscut doar de Turcia",x:"Partea de nord a insulei Cipru, ocupată de armata Turciei din 1974. S-a declarat stat în 1983, dar doar Turcia îl recunoaște; pentru restul lumii e parte a Ciprului. Capitala Nicosia e împărțită în două. În caiet: „Republica Autonomă Turcă a Ciprului de Nord”."},
 {id:"Crimea",n:"Crimeea",of:"Rusia / Ucraina",cap:"Simferopol",k:"Teritoriu disputat",x:"Peninsulă în nordul Mării Negre. Aparține Ucrainei, dar Rusia a anexat-o în 2014, iar majoritatea statelor nu recunosc anexarea. În 1954, URSS a trecut-o de la Rusia la Ucraina (în caiet: „dată cadou Ucrainei”; „nu a putut fi niciodată independentă”)."},
 {id:"Kaliningrad",n:"Kaliningrad",of:"Federația Rusă (exclavă)",cap:"Kaliningrad",k:"Exclavă a Rusiei",x:"Bucată din Rusia la Marea Baltică, între Polonia și Lituania, fără graniță cu restul Rusiei. Până în 1945 a fost orașul german Königsberg (Prusia Orientală)."},
 {id:"athos",n:"Muntele Athos",of:"Grecia",cap:"Karyes",k:"Republică monahală autonomă",x:"Peninsulă în nordul Greciei, cu 20 de mănăstiri ortodoxe. Se conduce singură, dar ține de Grecia (în caiet: „statul teocrat al Sfântului Munte Athos”). Femeilor nu le este permis accesul."}
];
GEO.TMAP={};GEO.TERRITORIES.forEach(t=>GEO.TMAP[t.id]=t);

/* ---------- Schimbări la harta politică ---------- */
GEO.TIMELINE = [
 {y:"1989",t:"Căderea Zidului Berlinului"},
 {y:"1990",t:"Unificarea Germaniei"},
 {y:"1991",t:"Căderea comunismului și dezmembrarea URSS: apar țările baltice, Ucraina, Belarus, Moldova"},
 {y:"1992–93",t:"Dezmembrarea Iugoslaviei: Croația, Slovenia, Serbia și Muntenegru, Bosnia-Herțegovina, Macedonia"},
 {y:"1993",t:"Dezmembrarea Cehoslovaciei: Cehia și Slovacia"},
 {y:"2006",t:"Serbia și Muntenegru se despart"},
 {y:"2008",t:"Kosovo își declară independența (nerecunoscută de toate statele)"}
];

/* ---------- ROMÂNIA: județe ---------- */
GEO.HIST = {
  mun:{n:"Muntenia",c:"#f3c98b"}, olt:{n:"Oltenia",c:"#b9d98f"}, dob:{n:"Dobrogea",c:"#f0a98f"},
  mol:{n:"Moldova",c:"#b8c6ea"}, tra:{n:"Transilvania",c:"#d6bde6"}, ban:{n:"Banat",c:"#a9d8cf"},
  cri:{n:"Crișana",c:"#efe08a"}, mar:{n:"Maramureș",c:"#e9b3c8"}
};
GEO.DEV = {
  ne:{n:"Nord-Est",c:"#b8c6ea"}, se:{n:"Sud-Est",c:"#f0a98f"}, sm:{n:"Sud-Muntenia",c:"#f3c98b"},
  so:{n:"Sud-Vest Oltenia",c:"#b9d98f"}, v:{n:"Vest",c:"#a9d8cf"}, nv:{n:"Nord-Vest",c:"#e9b3c8"},
  c:{n:"Centru",c:"#d6bde6"}, bi:{n:"București-Ilfov",c:"#cfc8be"}
};
/* id, nume, reședință, istorică, dezvoltare, extra */
GEO.COUNTIES = [
 ["AB","Alba","Alba Iulia","tra","c","Lacurile carstice Ighiel și Vărășoaia sunt în Carpații Occidentali"],
 ["AR","Arad","Arad","cri","v",""],
 ["AG","Argeș","Pitești","mun","sm","Aici curge râul Argeș"],
 ["BC","Bacău","Bacău","mol","ne",""],
 ["BH","Bihor","Oradea","cri","nv","Pe aici curg Crișurile (Repede, Negru, Alb)"],
 ["BN","Bistrița-Năsăud","Bistrița","tra","nv",""],
 ["BT","Botoșani","Botoșani","mol","ne",""],
 ["BR","Brăila","Brăila","mun","se","Pe Dunăre"],
 ["BV","Brașov","Brașov","tra","c","Cetate medievală"],
 ["BZ","Buzău","Buzău","mun","se","Aici curge râul Buzău"],
 ["CL","Călărași","Călărași","mun","sm","Pe Dunăre"],
 ["CS","Caraș-Severin","Reșița","ban","v","Baziaș: intrarea Dunării în România; prima cale ferată din țară, Baziaș–Oravița (1854); Reșița: oraș din epoca industrială"],
 ["CJ","Cluj","Cluj-Napoca","tra","nv","Napoca și Potaissa: orașe romane"],
 ["CT","Constanța","Constanța","dob","se","Tomis și Callatis: orașe grecești; calea ferată Cernavodă–Constanța (1860)"],
 ["CV","Covasna","Sfântu Gheorghe","tra","c",""],
 ["DB","Dâmbovița","Târgoviște","mun","sm","Aici curge râul Dâmbovița"],
 ["DJ","Dolj","Craiova","olt","so",""],
 ["GL","Galați","Galați","mol","se","Pe Dunăre, la confluența cu Siretul"],
 ["GR","Giurgiu","Giurgiu","mun","sm","Pe Dunăre"],
 ["GJ","Gorj","Târgu Jiu","olt","so","Aici curge râul Jiu"],
 ["HR","Harghita","Miercurea Ciuc","tra","c","Lacul Sfânta Ana (vulcanic, masivul Ciomatu) și Lacul Roșu (baraj natural)"],
 ["HD","Hunedoara","Deva","tra","v","Lacurile glaciare Bucura și Zănoaga sunt în Carpații Meridionali"],
 ["IL","Ialomița","Slobozia","mun","sm","Aici curge râul Ialomița"],
 ["IS","Iași","Iași","mol","ne",""],
 ["IF","Ilfov","—","mun","bi","Nu are reședință proprie (administrat din București)"],
 ["MM","Maramureș","Baia Mare","mar","nv",""],
 ["MH","Mehedinți","Drobeta-Turnu Severin","olt","so","Pe Dunăre, lângă Porțile de Fier"],
 ["B","București","București","mun","bi","Capitala României; România se organizează în jurul a 9 magistrale feroviare principale"],
 ["MS","Mureș","Târgu Mureș","tra","c","Aici curge râul Mureș; Sighișoara e cetate medievală"],
 ["NT","Neamț","Piatra Neamț","mol","ne","Lacul Cuejdel (baraj natural) e în M-ții Stânișoarei"],
 ["OT","Olt","Slatina","olt","so","Aici curge râul Olt"],
 ["PH","Prahova","Ploiești","mun","sm","Aici curge râul Prahova"],
 ["SJ","Sălaj","Zalău","tra","nv",""],
 ["SM","Satu Mare","Satu Mare","cri","nv",""],
 ["SB","Sibiu","Sibiu","tra","c","Cetate medievală; lacul glaciar Bâlea e în Carpați"],
 ["SV","Suceava","Suceava","mol","ne",""],
 ["TR","Teleorman","Alexandria","mun","sm","Pe Dunăre"],
 ["TM","Timiș","Timișoara","ban","v","Aici curg Timișul și Bega"],
 ["TL","Tulcea","Tulcea","dob","se","Delta Dunării; Aegyssus: oraș roman; Casimcea și Telița, râuri dobrogene; complexul lagunar Razim–Sinoe"],
 ["VL","Vâlcea","Râmnicu Vâlcea","olt","so",""],
 ["VS","Vaslui","Vaslui","mol","ne",""],
 ["VN","Vrancea","Focșani","mol","se",""]
].map(a=>({id:a[0],n:a[1],seat:a[2],hist:a[3],dev:a[4],x:a[5]}));
GEO.KMAP={};GEO.COUNTIES.forEach(k=>GEO.KMAP[k.id]=k);
GEO.RO_NB = [
 {n:"Ucraina",w:"N și NE (și pe Dunăre, la Chilia)"},
 {n:"Republica Moldova",w:"E, pe Prut"},
 {n:"Bulgaria",w:"S, pe Dunăre"},
 {n:"Serbia",w:"SV (Banat, Dunăre)"},
 {n:"Ungaria",w:"V"},
 {n:"Marea Neagră",w:"SE, litoral"}
];

/* ---------- Ape: România ---------- */
/* id (din hartă), nume, se varsă în, grupă, notă, core = cerut la test */
GEO.RO_RIVERS = [
 {id:"Someș",n:"Someș",into:"Tisa",grp:"V + NV",core:1},
 {id:"Barcău",n:"Barcău",into:"Crișul Repede",grp:"V + NV",core:1},
 {id:"Crișul Repede",n:"Crișul Repede",into:"Tisa",grp:"V + NV",core:1},
 {id:"Crișul Negru",n:"Crișul Negru",into:"Tisa",grp:"V + NV",core:1},
 {id:"Crișul Alb",n:"Crișul Alb",into:"Tisa",grp:"V + NV",core:1},
 {id:"Mureș",n:"Mureș",into:"Tisa",grp:"V + NV",core:1},
 {id:"Bega",n:"Bega",into:"Timiș",grp:"V + NV",core:1},
 {id:"Timiș",n:"Timiș",into:"Dunăre",grp:"V + NV",core:1},
 {id:"Jiu",n:"Jiu",into:"Dunăre",grp:"Sud",core:1},
 {id:"Olt",n:"Olt",into:"Dunăre",grp:"Sud",core:1},
 {id:"Argeș",n:"Argeș",into:"Dunăre",grp:"Sud",core:1},
 {id:"Dâmbovița",n:"Dâmbovița",into:"Argeș",grp:"Sud",core:1},
 {id:"Ialomița",n:"Ialomița",into:"Dunăre",grp:"Sud",core:1},
 {id:"Prahova",n:"Prahova",into:"Ialomița",grp:"Sud",core:1},
 {id:"Buzău",n:"Buzău",into:"Siret",grp:"Est",core:1},
 {id:"Bârlad",n:"Bârlad",into:"Siret",grp:"Est",core:1},
 {id:"Trotuș",n:"Trotuș",into:"Siret",grp:"Est",core:1},
 {id:"Bistrița",n:"Bistrița",into:"Siret",grp:"Est",core:1},
 {id:"Siret",n:"Siret",into:"Dunăre",grp:"Est",core:1},
 {id:"Prut",n:"Prut",into:"Dunăre",grp:"Est",core:1},
 {id:"Casimcea",n:"Casimcea",into:"Marea Neagră",grp:"Dobrogea (direct în mare)",core:1},
 {id:"Telița",n:"Telița",into:"Marea Neagră",grp:"Dobrogea (direct în mare)",core:1},
 {id:"Dunăre",n:"Dunărea",into:"Marea Neagră",grp:"—",core:0},
 {id:"Tisa",n:"Tisa",into:"Dunăre",grp:"—",core:0},
 {id:"Vedea",n:"Vedea",into:"Dunăre",grp:"Sud",core:0},
 {id:"Moldova",n:"Moldova",into:"Siret",grp:"Est",core:0},
 {id:"Suceava",n:"Suceava",into:"Siret",grp:"Est",core:0},
 {id:"Teleajen",n:"Teleajen",into:"Prahova",grp:"Sud",core:0},
 {id:"Chilia",n:"Brațul Chilia",into:"Marea Neagră",grp:"Delta Dunării",core:0},
 {id:"Sulina",n:"Brațul Sulina",into:"Marea Neagră",grp:"Delta Dunării",core:0},
 {id:"Sfântu Gheorghe",n:"Brațul Sfântu Gheorghe",into:"Marea Neagră",grp:"Delta Dunării",core:0}
];
GEO.RRMAP={};GEO.RO_RIVERS.forEach(r=>GEO.RRMAP[r.id]=r);

GEO.DANUBE = [
 {id:"sup",n:"Sectorul superior",f:"Izvoare – Bratislava (Poarta Devín)",km:1021,c:"#4f8fcf",t:"Traversează Pădurea Neagră și Podișul Bavariei. Pantă mare, debit în creștere.",af:"Iller, Lech, Isar, Inn (alpini)"},
 {id:"mij",n:"Sectorul mijlociu",f:"Bratislava – Baziaș",km:764,c:"#2f6fae",t:"Străbate Câmpia Panonică. Curs meandrat, pantă redusă, albie largă și brațe secundare.",af:"Tisa (din Carpați), Drava, Sava (din Alpi), Morava (din Dinaride)"},
 {id:"inf",n:"Sectorul inferior",f:"Baziaș – Marea Neagră",km:1075,c:"#174a7c",t:"Cel mai lung sector riveran al României. Debitul crește de la 5300 la 6500 m³/s.",af:"Jiu, Olt, Argeș, Ialomița, Siret, Prut"}
];
/* afluenții din caiet care se văd pe harta Europei (s = sectorul: 0 superior, 1 mijlociu); cei din sectorul inferior sunt râuri ale României */
GEO.DAN_AF = [
 {id:"Iller",n:"Iller",s:0,from:"Alpi (Germania)",x:"Coboară din Alpii Allgäu, trece prin Kempten și se varsă în Dunăre la Ulm."},
 {id:"Lech",n:"Lech",s:0,from:"Alpi (Austria)",x:"Izvorăște în Alpii austrieci, trece prin Augsburg și se varsă în Dunăre lângă Donauwörth."},
 {id:"Isar",n:"Isar",s:0,from:"Alpi (Austria)",x:"Izvorăște în Alpii Tirolului, trece prin München și se varsă în Dunăre lângă Deggendorf."},
 {id:"Inn",n:"Inn",s:0,from:"Alpi (Elveția)",x:"Izvorăște în Elveția, trece prin Innsbruck (Austria) și se varsă în Dunăre la Passau, la granița Germaniei cu Austria. E cel mai mare dintre afluenții alpini."},
 {id:"Tisa",n:"Tisa",s:1,from:"Carpați",x:"Izvorăște din Carpații Ucrainei, curge pe granița cu România (la Sighetu Marmației), apoi prin Ungaria (Szeged) și Serbia; se varsă în Dunăre între Novi Sad și Belgrad. În ea se varsă Someșul, Crișurile și Mureșul."},
 {id:"Drava",n:"Drava",s:1,from:"Alpi",x:"Izvorăște în Alpii italieni, trece prin Austria și Slovenia, apoi pe granița Croației cu Ungaria; se varsă în Dunăre lângă Osijek."},
 {id:"Sava",n:"Sava",s:1,from:"Alpi",x:"Izvorăște în Alpii Iulieni (Slovenia), trece prin Zagreb, apoi pe granița Croației cu Bosnia; se varsă în Dunăre la Belgrad."},
 {id:"Morava",n:"Morava",s:1,from:"Dinarici",x:"Râu din Serbia, format din Morava de Vest și Morava de Sud, care vin din munți; se varsă în Dunăre la est de Belgrad."}
];
GEO.DAFMAP={};GEO.DAN_AF.forEach(r=>GEO.DAFMAP[r.id]=r);
/* toți afluenții din caiet, pe sectoare (pentru „Potrivește” și teste) */
GEO.DAN_AF_ALL = [["Iller",0],["Lech",0],["Isar",0],["Inn",0],["Tisa",1],["Drava",1],["Sava",1],["Morava",1],["Jiu",2],["Olt",2],["Argeș",2],["Ialomița",2],["Siret",2],["Prut",2]];

/* ---------- Ape: Europa ---------- */
GEO.EU_RIVERS = [
 {id:"Volga",n:"Volga",sea:"Marea Caspică",len:3692,note:"Cel mai lung fluviu european; și cel cu cel mai mare debit (8060 m³/s)."},
 {id:"Dunăre",n:"Dunărea",sea:"Marea Neagră",len:2857,note:"Al doilea ca lungime pe continent și primul din Uniunea Europeană."},
 {id:"Ural",n:"Ural",sea:"Marea Caspică",len:2428,note:"Vărsare în Marea Caspică."},
 {id:"Pechora",n:"Pechora",sea:"Marea Barents",len:1809,note:"Se varsă în Marea Barents."},
 {id:"Nistru",n:"Nistru",sea:"Marea Neagră",len:1362,note:"Se varsă în Marea Neagră."},
 {id:"Rin",n:"Rin",sea:"Marea Nordului",len:1320,note:"Duisburg, pe Rin, e cel mai mare port interior din Europa."},
 {id:"Elba",n:"Elba",sea:"Marea Nordului",len:1091,note:"Se varsă în Marea Nordului."},
 {id:"Vistula",n:"Vistula",sea:"Marea Baltică",len:1047,note:"Se varsă în Marea Baltică."},
 {id:"Loara",n:"Loara",sea:"Oceanul Atlantic",len:1020,note:"Se varsă în Atlantic (Golful Biscaya)."},
 {id:"Nipru",n:"Nipru",sea:"Marea Neagră",len:0,note:"Se varsă în Marea Neagră."},
 {id:"Don",n:"Don",sea:"Marea Azov",len:0,note:"În caiet apare între fluviile care se varsă în Caspica; geografic, Donul se varsă în Marea Azov."},
 {id:"Dvina de Nord",n:"Dvina de Nord",sea:"Marea Albă",len:0,note:"Se varsă în Marea Albă."},
 {id:"Mezen",n:"Mezen",sea:"Marea Albă",len:0,note:"Se varsă în Marea Albă."},
 {id:"Odra",n:"Odra",sea:"Marea Baltică",len:0,note:"Se varsă în Marea Baltică."},
 {id:"Neman",n:"Neman",sea:"Marea Baltică",len:0,note:"Se varsă în Marea Baltică, prin Lituania. În caiet: lângă Vistula și Odra, la bazinul Mării Baltice."},
 {id:"Tamisa",n:"Tamisa",sea:"Marea Nordului",len:0,note:"Se varsă în Marea Nordului."},
 {id:"Sena",n:"Sena",sea:"Marea Mânecii",len:0,note:"Se varsă în Marea Mânecii."},
 {id:"Garonne",n:"Garonne",sea:"Oceanul Atlantic",len:0,note:"Se varsă în Golful Biscaya (Atlantic)."},
 {id:"Duero",n:"Duero",sea:"Oceanul Atlantic",len:0,note:"Se varsă în Atlantic (în Portugalia: Douro)."},
 {id:"Tajo",n:"Tajo",sea:"Oceanul Atlantic",len:0,note:"Se varsă în Atlantic, la Lisabona."},
 {id:"Guadalquivir",n:"Guadalquivir",sea:"Oceanul Atlantic",len:0,note:"Se varsă în Atlantic."},
 {id:"Ebro",n:"Ebro",sea:"Marea Mediterană",len:0,note:"Se varsă în Mediterană."},
 {id:"Ron",n:"Ron (Rhône)",sea:"Marea Mediterană",len:0,note:"Se varsă în Mediterană."},
 {id:"Tibru",n:"Tibru",sea:"Marea Mediterană",len:0,note:"Se varsă în Marea Tireniană (Mediterană), la Roma."},
 {id:"Pad",n:"Pad",sea:"Marea Adriatică",len:0,note:"Se varsă în Marea Adriatică (Mediterană)."},
 {id:"Bug",n:"Bug (de Sud)",sea:"Marea Neagră",len:0,note:"Se varsă în Marea Neagră."}
];
GEO.ERMAP={};GEO.EU_RIVERS.forEach(r=>GEO.ERMAP[r.id]=r);
/* fluviile pe bazine (unde se varsă), în ordinea unui tur al Europei: din Spania pe Atlantic spre nord, apoi est și înapoi pe la Mediterana */
GEO.FL_BAZ = [
 {n:"Oceanul Atlantic", w:"Peninsula Iberică (Guadalquivir, Tajo, Duero) și vestul Franței (Garonne, Loara)", ids:["Guadalquivir","Tajo","Duero","Garonne","Loara"]},
 {n:"Marea Mânecii și Marea Nordului", w:"Franța (Sena), Marea Britanie (Tamisa), Germania (Rin, Elba)", ids:["Sena","Tamisa","Rin","Elba"]},
 {n:"Marea Baltică", w:"Polonia (Odra, Vistula), Lituania (Neman)", ids:["Odra","Vistula","Neman"]},
 {n:"Oceanul Arctic", w:"Nordul Rusiei: Dvina de Nord și Mezen în Marea Albă, Pechora în Marea Barents", ids:["Dvina de Nord","Mezen","Pechora"]},
 {n:"Marea Caspică", w:"Rusia (Volga) și Kazahstan (Ural)", ids:["Volga","Ural"]},
 {n:"Marea Neagră", w:"România (Dunărea), Moldova și Ucraina (Nistru), Ucraina (Bug, Nipru), Rusia (Don, prin Marea Azov)", ids:["Dunăre","Nistru","Bug","Nipru","Don"]},
 {n:"Marea Mediterană", w:"Spania (Ebro), Franța (Ron), Italia (Tibru; Pad, în Marea Adriatică)", ids:["Ebro","Ron","Tibru","Pad"]}
];
GEO.FL_BAZ_OF={};GEO.FL_BAZ.forEach((b,k)=>b.ids.forEach((id,j)=>GEO.FL_BAZ_OF[id]={k,j}));
GEO.EU_SEAS_OF_MOUTH = ["Marea Caspică","Marea Neagră","Marea Barents","Marea Nordului","Marea Baltică","Oceanul Atlantic","Marea Albă","Marea Azov","Marea Mânecii","Marea Mediterană","Marea Adriatică"];

GEO.LAKES = [
 {id:"Ladoga",n:"Ladoga",type:"glaciar de calotă",x:"Cel mai mare lac din Europa (Rusia)."},
 {id:"Onega",n:"Onega",type:"glaciar de calotă",x:"Lac din nord-vestul Rusiei."},
 {id:"Vänern",n:"Vänern",type:"glaciar de calotă",x:"Cel mai mare lac din Suedia."},
 {id:"Vättern",n:"Vättern",type:"glaciar de calotă",x:"Lac din Suedia."},
 {id:"Mälaren",n:"Mälaren",type:"glaciar de calotă",x:"Lac din Suedia, lângă Stockholm."},
 {id:"Como",n:"Como",type:"glaciar montan",x:"Lac alpin din Italia."},
 {id:"Maggiore",n:"Maggiore",type:"glaciar montan",x:"Lac alpin la granița Italia–Elveția."},
 {id:"Garda",n:"Garda",type:"glaciar montan",x:"Cel mai mare lac din Italia."},
 {id:"Geneva",n:"Geneva (Leman)",type:"glaciar montan",x:"Între Elveția și Franța."},
 {id:"Constanța",n:"Boden (Constanța)",type:"glaciar montan",x:"Între Germania, Elveția și Austria, în Alpi."},
 {id:"Ohrid",n:"Ohrid",type:"tectonic",x:"Pe granița Macedoniei de Nord cu Albania. S-a format într-o depresiune creată de falii."},
 {id:"Prespa",n:"Prespa",type:"tectonic",x:"Chiar lângă Ohrid, la granița dintre Macedonia de Nord, Albania și Grecia."},
 {id:"Bolsena",n:"Bolsena",type:"vulcanic",x:"În Italia, la nord de Roma, într-un crater vulcanic stins. Tot vulcanice, mai mici, lângă Roma: Albano și Nemi."}
];
GEO.LAKE_TYPES = [
 {n:"Glaciare",c:"#8fb9e6",d:"Săpate sau barate de ghețari.",l:["De calotă: Ladoga, Onega, Vänern, Vättern, Mälaren; Finlanda – „Țara celor 1000 de lacuri”","Montane: Como, Maggiore, Garda, Geneva (Leman), Boden (Constanța) în Alpi; Bucura, Zănoaga, Bâlea în Carpați"]},
 {n:"Tectonice",c:"#c4a7dd",d:"În depresiuni create de falii, mișcări orogenetice sau subsidență masivă a scoarței.",l:["Ohrid (Macedonia de Nord / Albania)","Prespa (Macedonia de Nord, Albania, Grecia)","Marea Caspică (cu semn de întrebare în caiet)"]},
 {n:"Vulcanice",c:"#e9937c",d:"Formate în cratere vulcanice stinse.",l:["Sfânta Ana (România, masivul Ciomatu)","Albano, Bolsena, Nemi (Italia)"]},
 {n:"Carstice",c:"#9cc98a",d:"Formate prin dizolvarea calcarelor (doline, polii).",l:["Plitvice (Croația)","Zătonul, Ochiul Beiului, Iezerul Ighiel, Vărășoaia (Carpații Occidentali)"]},
 {n:"De baraj natural",c:"#e6b96b",d:"Surveniți în urma prăbușirii versanților care au blocat văile.",l:["Lacul Roșu (bazinul Bicazului)","Cuejdel (M-ții Stânișoarei)"]},
 {n:"Litorale (lagune, limane)",c:"#7fc8bd",d:"Foste golfuri sau guri de vărsare barate prin cordoane litorale de nisip.",l:["Complexul Razim–Sinoe","Laguna Veneției","Limanele dobrogene"]}
];

/* ---------- Fizică Europa: ce e fiecare ---------- */
GEO.PHYS_DESC = {
 seas:"Mări și golfuri", oceans:"Oceane", straits:"Strâmtori", peninsulas:"Peninsule", islands:"Insule"
};
GEO.PHYS_NOTE = {
 "Marea Britanie":"Cea mai mare insulă din Europa.","Islanda":"Insulă vulcanică, cu energie geotermală.","Peninsula Scandinavică":"Norvegia și Suedia.","Peninsula Iberică":"Spania și Portugalia.","Peninsula Italică":"Mai e numită și Peninsula Apenină.","Peninsula Balcanică":"Din Slovenia până în Grecia și Bulgaria.","Strâmtoarea Gibraltar":"Leagă Atlanticul de Mediterană.","Bosfor":"Leagă Marea Neagră de Marea Marmara.","Dardanele":"Leagă Marea Marmara de Marea Egee.","Marea Neagră":"România are litoral la Marea Neagră.","Marea Caspică":"Între Europa și Asia; în caiet, semn de întrebare la lacurile tectonice.","Cipru":"Insulă, stat în Uniunea Europeană.","Svalbard":"Arhipelag norvegian în Oceanul Arctic (în caseta Arctica).","Novaia Zemlea":"Arhipelag al Rusiei în Oceanul Arctic, între Marea Barents și Marea Kara (în caseta Arctica).","Insulele Britanice":"Marea Britanie, Irlanda și insulele mici din jur. Dacă apeși pe Marea Britanie, Irlanda sau Insula Man, e tot corect.","Insulele Baleare":"Mallorca, Menorca și Ibiza, în Marea Mediterană; aparțin Spaniei. Dacă apeși pe Mallorca, e tot corect.","Insulele Feroe":"Arhipelag al Danemarcei, între Scoția și Islanda.","Insulele Azore":"Arhipelag al Portugaliei, în mijlocul Atlanticului.","Insulele Ciclade":"Arhipelag al Greciei, în Marea Egee.","Insula Man":"În Marea Irlandei, între Marea Britanie și Irlanda; dependență a Coroanei britanice. Face parte din Insulele Britanice.","Insulele Normande":"În Canalul Mânecii, lângă coasta Franței (Jersey, Guernsey); dependențe ale Coroanei britanice.","Insulele Åland":"Arhipelag la intrarea în Golful Botnic, între Suedia și Finlanda. Aparține Finlandei, dar locuitorii vorbesc suedeză.","Zealand (Sjælland)":"Cea mai mare insulă a Danemarcei; pe ea e Copenhaga."
};

/* ---------- Superlative și curiozități din caiet ---------- */
GEO.SUPER = [
 {k:"Cel mai lung fluviu european",v:"Volga (Dunărea e a doua și prima din UE)",i:"🌊"},
 {k:"Cel mai mic stat",v:"Vatican (0,44 km²) – singurul stat care nu e în ONU",i:"⛪"},
 {k:"Cea mai veche republică",v:"San Marino",i:"🏛️"},
 {k:"Cel mai mare stat",v:"Federația Rusă (17 mil. km²)",i:"🗺️"},
 {k:"Densitate minimă / maximă",v:"Islanda / Monaco",i:"👥"},
 {k:"Cel mai lung tunel rutier din lume",v:"Lærdal, Norvegia (24,5 km), între Oslo și Bergen",i:"🚗"},
 {k:"Cel mai înalt pod din Europa",v:"Viaductul Millau, Franța (343 m înălțime)",i:"🌉"},
 {k:"Cel mai lung tunel submarin",v:"Eurotunelul, sub Canalul Mânecii",i:"🚄"},
 {k:"Cel mai mare nod portuar",v:"Rotterdam (Olanda); cel mai mare port interior: Duisburg (Rin)",i:"🚢"},
 {k:"Cel mai lung lanț vulcanic",v:"În România: Vihorlat → Ciomatu; lacul Sf. Ana e special",i:"🌋"},
 {k:"Muntele Athos",v:"Stat teocratic, fără femei",i:"🙏"},
 {k:"Grecia",v:"Primul stat ortodox din UE (1981)",i:"🇬🇷"},
 {k:"Dunărea și România",v:"~98% din apele curgătoare ale țării ajung în Dunăre",i:"🇷🇴"},
 {k:"Finlanda",v:"„Țara celor 1000 de lacuri”",i:"🏞️"},
 {k:"Gibraltar",v:"Dacă s-ar închide strâmtoarea, s-ar bloca navigația Atlantic–Mediterană",i:"⚓"},
 {k:"Crimeea",v:"„Dată cadou” Ucrainei în 1954; nu a fost niciodată independentă",i:"🎁"}
];

/* ---------- Greșeli în caiete (note de la mine, nu din caiet) ---------- */
GEO.ERRATA = [
 {w:"Islanda: „1945 – independență”",r:"Islanda a devenit republică independentă la 17 iunie 1944, de la Danemarca (nu de la Marea Britanie).",s:"sigur"},
 {w:"Groenlanda: „1985, tratatul de la Lisabona, Danemarca iese din UE”",r:"Groenlanda (nu Danemarca) a ieșit din Comunitatea Economică Europeană: referendum 1982, Tratatul Groenlandei în vigoare din 1985. Tratatul de la Lisabona e din 2007 și nu are legătură.",s:"sigur"},
 {w:"San Marino: „800 de ani”",r:"Întemeiat oficial în anul 301 d.Hr., deci ~1700 de ani.",s:"sigur"},
 {w:"Eurotunel: 51,5 km",r:"Lungimea oficială: ~50,5 km (37,9 km sub mare).",s:"sigur"},
 {w:"Podul Öresund: 4850 m (la Kalidian)",r:"7845 m (≈7850), rutier și feroviar.",s:"sigur"},
 {w:"Rotterdam: >320 mil t/an, 35 km²",r:"~435–439 mil t/an în 2023–2024; port de ~125 km² după datele oficiale.",s:"mediu"},
 {w:"Vatican: 921 locuitori / 501 locuitori",r:"Sursele oficiale diferă: ~673 cetățeni (site-ul Vaticanului), 501 (ONU, 2025).",s:"mediu"},
 {w:"Åland: „peste 70% suedezi”",r:"Limba maternă suedeză ~86–90%.",s:"mediu"},
 {w:"Spor natural: Islanda 17‰, Irlanda 15‰",r:"Sporul natural (natalitate – mortalitate) e ~6,4‰ și ~5,6‰; 17 și 15 nu sunt valorile sporului.",s:"mediu"},
 {w:"Mortalitate infantilă România: 17,1‰",r:"Valoare veche; în 2023 ~5,6‰.",s:"mediu"},
 {w:"Don în lista de fluvii ale Mării Caspice",r:"Donul se varsă în Marea Azov (nu în Caspica). Caspica primește Volga și Uralul.",s:"sigur"},
 {w:"Vântul → temperat continental (în unele notițe)",r:"Vântul puternic e specific temperat-oceanicului; energia solară e specifică mediteranei.",s:"mediu"}
];

/* ---------- Test: întrebări scrise de mână ---------- */
/* c = categorie, q = întrebare, a = [corect, greșit, greșit, greșit], e = explicație */
GEO.HAND = [
 /* Europa politică */
 {c:"eu",q:"Care este singurul stat din Europa care nu este membru ONU?",a:["Vatican","San Marino","Monaco","Liechtenstein"],e:"Vaticanul (Sfântul Scaun) nu este membru ONU."},
 {c:"eu",q:"Care este cel mai mic stat din Europa ca suprafață?",a:["Vatican (0,44 km²)","Monaco","San Marino","Liechtenstein"],e:"Vaticanul are doar 0,44 km²."},
 {c:"eu",q:"Care este cea mai veche republică din lume?",a:["San Marino","Elveția","Andorra","Malta"],e:"San Marino, întemeiat în anul 301."},
 {c:"eu",q:"Care stat european are densitatea de populație maximă?",a:["Monaco","Malta","Vatican","Olanda"],e:"Monaco: 24.475 loc/km² (valoarea din caiet)."},
 {c:"eu",q:"Care stat european are densitatea de populație minimă?",a:["Islanda","Norvegia","Finlanda","Rusia"],e:"Islanda: 3,7 loc/km²."},
 {c:"eu",q:"Care este cel mai mare stat european ca suprafață?",a:["Federația Rusă","Ucraina","Franța","Spania"],e:"Federația Rusă, 17 mil. km²."},
 {c:"eu",q:"Ce este Kaliningradul pentru Rusia?",a:["O exclavă","O enclavă","O colonie","Un stat vasal"],e:"Exclavă = teritoriu al unui stat, separat de acesta."},
 {c:"eu",q:"Ce sunt Vaticanul și San Marino față de Italia?",a:["Enclave (stat în stat)","Exclave","Colonii","Regiuni autonome"],e:"Sunt înconjurate complet de teritoriul Italiei."},
 {c:"eu",q:"Care dintre aceste state este monarhie?",a:["Belgia","Franța","Elveția","Portugalia"],e:"Belgia este monarhie; celelalte sunt republici."},
 {c:"eu",q:"Care dintre aceste state NU este monarhie?",a:["Elveția","Norvegia","Olanda","Luxemburg"],e:"Elveția este republică federală."},
 {c:"eu",q:"Ce stat european este ortodox și a fost primul de acest fel intrat în UE?",a:["Grecia","Cipru","Bulgaria","România"],e:"Grecia a intrat în UE în 1981. Ciprul, trecut în două dintre caiete, a intrat abia în 2004."},
 {c:"eu",q:"Cui aparține Groenlanda?",a:["Danemarcii","Norvegiei","Islandei","Canadei"],e:"Danemarcii (teritoriu dependent)."},
 {c:"eu",q:"Cui aparțin Insulele Svalbard și Jan Mayen?",a:["Norvegiei","Islandei","Suediei","Rusiei"],e:"Norvegiei."},
 {c:"eu",q:"Cui aparțin Insulele Åland?",a:["Finlandei","Suediei","Estoniei","Danemarcii"],e:"Finlandei; au fost ale Suediei."},
 {c:"eu",q:"Insulele Faroe aparțin de…",a:["Danemarca","Norvegia","Islanda","Marea Britanie"],e:"Danemarca (autonomie, ~90% băștinași)."},
 {c:"eu",q:"Ce statut au Dekelia și Akrotiri?",a:["Baze militare suverane britanice în Cipru","Colonii grecești","State independente","Regiuni turcești"],e:"Baze militare britanice, în Cipru."},
 {c:"eu",q:"Ce este special la Muntele Athos?",a:["Stat teocratic monahal, fără femei","Colonie italiană","Bază NATO","Stat independent în Bulgaria"],e:"Stat teocratic al Sfântului Munte; femeilor nu le este permis accesul."},
 {c:"eu",q:"În ce an a căzut Zidul Berlinului?",a:["1989","1990","1991","1985"],e:"1989; unificarea Germaniei a fost în 1990."},
 {c:"eu",q:"Când au fost dezmembrate Cehoslovacia și Iugoslavia?",a:["Iugoslavia 1992–93, Cehoslovacia 1993","Ambele în 1989","Iugoslavia 2006, Cehoslovacia 2008","Cehoslovacia 1990, Iugoslavia 1991"],e:"Iugoslavia – 1992–1993; Cehoslovacia – 1993."},
 {c:"eu",q:"În ce an Serbia și Muntenegru s-au despărțit?",a:["2006","2008","1993","1999"],e:"2006; Kosovo – 2008."},
 {c:"eu",q:"Care teritoriu a devenit independent în 2008 (nerecunoscut de toate statele)?",a:["Kosovo","Crimeea","Transnistria","Muntenegru"],e:"Kosovo."},
 {c:"eu",q:"În ce țări a fost dezmembrată Iugoslavia (lista din caiet)?",a:["Croația, Slovenia, Serbia și Muntenegru, Bosnia-Herțegovina, Macedonia","Bulgaria, România, Ungaria","Slovacia, Cehia","Albania, Grecia"],e:"Croația, Slovenia, Serbia și Muntenegru, Bosnia-Herțegovina, Macedonia."},
 {c:"eu",q:"Când a fost transferată Crimeea Ucrainei?",a:["În 1954","În 1991","În 1945","În 2014"],e:"19 februarie 1954."},
 {c:"eu",q:"Care teritoriu britanic a fost cândva spaniol?",a:["Gibraltar","Insula Man","Jersey","Malta"],e:"Gibraltar (Tratatul de la Utrecht, 1713)."},
 {c:"eu",q:"Ce țară a ieșit din CEE în 1985?",a:["Groenlanda","Danemarca","Islanda","Norvegia"],e:"Groenlanda, prin Tratatul Groenlandei (în vigoare 1985)."},
 {c:"eu",q:"Despre ce stat se spune „țara celor 1000 de lacuri”?",a:["Finlanda","Suedia","Estonia","Norvegia"],e:"Finlanda – lacuri glaciare."},
 {c:"eu",q:"Care este capitala Kosovo?",a:["Priștina","Podgorica","Skopje","Tirana"],e:"Priștina."},
 {c:"eu",q:"Care stat european are cea mai mare pondere a populației urbane (peste 60%) conform caietului?",a:["Olanda","Albania","Republica Moldova","Bosnia-Herțegovina"],e:"Olanda, Germania, Regatul Unit au peste 60%."},
 {c:"eu",q:"Care stat NU are populație urbană sub 50% în lista din caiet?",a:["Olanda","Albania","Bosnia-Herțegovina","Republica Moldova"],e:"Albania, Bosnia-Herțegovina și Moldova au sub 50%."},
 /* România */
 {c:"ro",q:"Câte județe are România (fără municipiul București)?",a:["41","40","42","39"],e:"41 de județe + municipiul București."},
 {c:"ro",q:"Pe ce râu se învecinează România cu Republica Moldova?",a:["Prut","Siret","Nistru","Dunăre"],e:"Prutul."},
 {c:"ro",q:"Cu ce țară se învecinează România la sud, pe Dunăre?",a:["Bulgaria","Serbia","Ungaria","Ucraina"],e:"Bulgaria."},
 {c:"ro",q:"Cu ce țări se învecinează România?",a:["Ucraina, Moldova, Bulgaria, Serbia, Ungaria","Ucraina, Polonia, Bulgaria, Serbia, Ungaria","Ucraina, Moldova, Grecia, Serbia, Austria","Slovacia, Moldova, Bulgaria, Serbia, Ungaria"],e:"Cinci vecini pe uscat: Ucraina, Moldova, Bulgaria, Serbia, Ungaria."},
 {c:"ro",q:"Care sunt cele 8 regiuni de dezvoltare ale României?",a:["Nord-Est, Sud-Est, Sud-Muntenia, Sud-Vest Oltenia, Vest, Nord-Vest, Centru, București-Ilfov","Moldova, Muntenia, Oltenia, Transilvania, Banat, Crișana, Maramureș, Dobrogea","Nord, Sud, Est, Vest, Centru, Nord-Est, Sud-Vest, Sud-Est","Nord-Est, Sud-Est, Sud, Vest, Nord-Vest, Centru, Capitala, Dobrogea"],e:"Cele 8 regiuni de dezvoltare, din 1998."},
 {c:"ro",q:"Ce județ nu are reședință proprie?",a:["Ilfov","Giurgiu","Călărași","Ialomița"],e:"Ilfov este administrat din București."},
 {c:"ro",q:"În ce județ se află Baziaș, unde intră Dunărea în România?",a:["Caraș-Severin","Timiș","Mehedinți","Arad"],e:"Caraș-Severin; Baziaș–Oravița e prima cale ferată din țară (1854)."},
 {c:"ro",q:"În ce județ se află Delta Dunării?",a:["Tulcea","Constanța","Galați","Brăila"],e:"Tulcea."},
 {c:"ro",q:"Ce județe sunt în Regiunea de dezvoltare Centru?",a:["Alba, Brașov, Covasna, Harghita, Mureș, Sibiu","Cluj, Bihor, Maramureș, Satu Mare, Sălaj, Bistrița-Năsăud","Arad, Timiș, Hunedoara, Caraș-Severin","Argeș, Prahova, Dâmbovița, Teleorman"],e:"Cele șase județe din centrul țării."},
 {c:"ro",q:"Din ce regiune istorică face parte județul Constanța?",a:["Dobrogea","Muntenia","Moldova","Oltenia"],e:"Dobrogea."},
 {c:"ro",q:"Care sunt județele din Dobrogea?",a:["Constanța și Tulcea","Constanța și Galați","Tulcea și Brăila","Constanța și Călărași"],e:"Constanța și Tulcea."},
 {c:"ro",q:"Care este reședința județului Harghita?",a:["Miercurea Ciuc","Sfântu Gheorghe","Târgu Mureș","Piatra Neamț"],e:"Miercurea Ciuc."},
 /* Ape */
 {c:"ape",q:"Care este cel mai lung fluviu european?",a:["Volga","Dunărea","Rinul","Nipru"],e:"Volga; Dunărea e a doua."},
 {c:"ape",q:"Ce loc ocupă Dunărea în Europa ca lungime?",a:["Al doilea (primul din UE)","Primul","Al treilea","Al patrulea"],e:"Al doilea pe continent, primul în Uniunea Europeană."},
 {c:"ape",q:"Ce procent din rețeaua hidrografică a României este colectat de Dunăre?",a:["~98%","~50%","~75%","~100%"],e:"Aproape toată: circa 98%."},
 {c:"ape",q:"Ce configurație are rețeaua hidrografică a României?",a:["Radiar-divergentă","Dendritică paralelă","Convergentă","Rectangulară"],e:"Majoritatea râurilor izvorăsc din Carpați și se îndreaptă divergent."},
 {c:"ape",q:"Ce râuri mici se varsă direct în Marea Neagră (Dobrogea)?",a:["Casimcea și Telița","Dâmbovița și Ialomița","Argeș și Olt","Bega și Timiș"],e:"Râurile dobrogene Casimcea și Telița."},
 {c:"ape",q:"Cum se numesc cele trei sectoare ale Dunării?",a:["Superior, mijlociu, inferior","Alpin, panonic, pontic","Nordic, central, sudic","Izvor, curs, deltă"],e:"Sectoare geografice: superior, mijlociu, inferior."},
 {c:"ape",q:"Unde se termină sectorul superior al Dunării?",a:["La Bratislava (Poarta Devín)","La Viena","La Budapesta","La Baziaș"],e:"La Bratislava, Poarta Devín."},
 {c:"ape",q:"Unde se termină sectorul mijlociu al Dunării?",a:["La Baziaș","La Bratislava","La Porțile de Fier","La Galați"],e:"La Baziaș, unde intră în România."},
 {c:"ape",q:"Care este cel mai lung sector al Dunării?",a:["Inferior (1075 km)","Superior (1021 km)","Mijlociu (764 km)","Delta"],e:"Sectorul inferior are 1075 km."},
 {c:"ape",q:"Care sunt afluenții alpini ai Dunării superioare?",a:["Iller, Lech, Isar, Inn","Tisa, Drava, Sava","Jiu, Olt, Argeș","Prut, Siret"],e:"Iller, Lech, Isar, Inn."},
 {c:"ape",q:"Care sunt afluenții Dunării mijlocii?",a:["Tisa, Drava, Sava, Morava","Iller, Lech, Isar, Inn","Jiu, Olt, Argeș, Ialomița","Rin, Elba, Oder"],e:"Tisa, Drava, Sava, Morava."},
 {c:"ape",q:"În ce mare se varsă Volga?",a:["Marea Caspică","Marea Neagră","Marea Baltică","Marea Albă"],e:"Marea Caspică."},
 {c:"ape",q:"În ce mare se varsă Vistula?",a:["Marea Baltică","Marea Nordului","Marea Neagră","Marea Adriatică"],e:"Marea Baltică."},
 {c:"ape",q:"În ce mare se varsă Rinul?",a:["Marea Nordului","Marea Baltică","Marea Mediterană","Marea Mânecii"],e:"Marea Nordului."},
 {c:"ape",q:"Unde se varsă Sena?",a:["Marea Mânecii","Marea Nordului","Oceanul Atlantic","Marea Mediterană"],e:"Marea Mânecii."},
 {c:"ape",q:"Pe ce fluviu e situat portul Duisburg, cel mai mare port interior al Europei?",a:["Rin","Dunăre","Elba","Sena"],e:"Rinul."},
 {c:"ape",q:"Ce tip de lac este Sfânta Ana?",a:["Vulcanic","Glaciar","Carstic","Tectonic"],e:"Lac vulcanic, în craterul din masivul Ciomatu."},
 {c:"ape",q:"Ce tip de lac este Lacul Roșu?",a:["De baraj natural","Vulcanic","Glaciar","Tectonic"],e:"Baraj natural, prin prăbușire de versant, în bazinul Bicazului."},
 {c:"ape",q:"Ce tip de lac sunt Bucura, Zănoaga și Bâlea?",a:["Glaciare montane","Vulcanice","Carstice","Litorale"],e:"Lacuri glaciare în Carpați."},
 {c:"ape",q:"Ce tip de lac sunt Ladoga, Onega, Vänern?",a:["Glaciare de calotă","Tectonice","Vulcanice","Carstice"],e:"Lacuri glaciare de calotă."},
 {c:"ape",q:"Ce tip de lacuri sunt Ohrid și Prespa?",a:["Tectonice","Glaciare","Vulcanice","Litorale"],e:"Tectonice, în depresiuni create de falii."},
 {c:"ape",q:"Ce tip de lac este Plitvice (Croația)?",a:["Carstic","Glaciar","Tectonic","Vulcanic"],e:"Carstic, prin dizolvarea calcarelor."},
 {c:"ape",q:"Ce sunt Razim–Sinoe?",a:["Complex lagunar litoral","Lacuri glaciare","Lacuri carstice","Lacuri tectonice"],e:"Complex lagunar în Dobrogea, închis de cordoane litorale."},
 {c:"ape",q:"Ce lacuri sunt Albano, Bolsena, Nemi?",a:["Vulcanice (Italia)","Glaciare","Tectonice","De baraj natural"],e:"În cratere vulcanice stinse."},
 {c:"ape",q:"Cine este afluentul Argeșului?",a:["Dâmbovița","Olt","Ialomița","Siret"],e:"Dâmbovița se varsă în Argeș."},
 {c:"ape",q:"Unde se varsă Prahova?",a:["În Ialomița","În Siret","În Argeș","Direct în Dunăre"],e:"Prahova se varsă în Ialomița."},
 {c:"ape",q:"Râul Barcău este afluent al…",a:["Crișului Repede","Mureșului","Someșului","Tisei"],e:"Barcăul se varsă în Crișul Repede."},
 {c:"ape",q:"Râul Bega se varsă în…",a:["Timiș","Mureș","Dunăre","Tisa"],e:"În Timiș (pe teritoriul Serbiei)."},
 /* insule / peninsule */
 {c:"ins",q:"Ce mare se află între Marea Britanie și Peninsula Scandinavică?",a:["Marea Nordului","Marea Baltică","Marea Irlandei","Marea Norvegiei"],e:"Marea Nordului."},
 {c:"ins",q:"Ce două state împart insula Irlanda?",a:["Irlanda și Regatul Unit","Irlanda și Franța","Regatul Unit și Islanda","Irlanda și Scoția"],e:"Statul Irlanda și Irlanda de Nord (Regatul Unit)."},
 {c:"ins",q:"Cui aparțin Sicilia și Sardinia?",a:["Italiei","Franței","Spaniei","Greciei"],e:"Italiei; Corsica aparține Franței."},
 {c:"ins",q:"Cui aparține insula Corsica?",a:["Franței","Italiei","Spaniei","Greciei"],e:"Franței (Sardinia, la sud, e a Italiei)."},
 {c:"ins",q:"Cui aparține insula Creta?",a:["Greciei","Ciprului","Italiei","Turciei"],e:"Greciei."},
 {c:"ins",q:"Cui aparțin Insulele Baleare (Mallorca, Menorca, Ibiza)?",a:["Spaniei","Italiei","Franței","Portugaliei"],e:"Spaniei."},
 {c:"ins",q:"Cui aparțin Madeira și Insulele Azore?",a:["Portugaliei","Spaniei","Marii Britanii","Franței"],e:"Portugaliei, în Oceanul Atlantic."},
 {c:"ins",q:"Cui aparține insula Gotland?",a:["Suediei","Danemarcei","Finlandei","Estoniei"],e:"Suediei, în Marea Baltică."},
 {c:"ins",q:"Pe ce insulă se află Copenhaga?",a:["Zealand (Sjælland)","Gotland","Corsica","Malta"],e:"Copenhaga e pe insula Zealand (Sjælland)."},
 {c:"ins",q:"Ce strâmtoare desparte Sicilia de Peninsula Italică?",a:["Messina","Bonifacio","Otranto","Gibraltar"],e:"Strâmtoarea Messina."},
 {c:"ins",q:"Ce strâmtoare desparte Corsica de Sardinia?",a:["Bonifacio","Messina","Otranto","Bosfor"],e:"Strâmtoarea Bonifacio."},
 {c:"ins",q:"Prin ce strâmtoare comunică Marea Azov cu Marea Neagră?",a:["Kerci","Bosfor","Dardanele","Otranto"],e:"Strâmtoarea Kerci."},
 {c:"ins",q:"Între ce mări se află Marea Marmara?",a:["Marea Neagră și Marea Egee","Marea Adriatică și Marea Ionică","Marea Azov și Marea Neagră","Marea Egee și Marea Mediterană"],e:"Se leagă de Marea Neagră prin Bosfor și de Egee prin Dardanele."},
 {c:"ins",q:"Ce mări scaldă Peninsula Italică?",a:["Adriatică, Ionică, Tireniană, Ligurică","Egee, Neagră, Marmara","Baltică, Nordului","Alboran, Balearică"],e:"Adriatică (est), Ionică (sud-est), Tireniană (vest), Ligurică (nord-vest)."},
 {c:"ins",q:"Ce mări scaldă Peninsula Crimeea?",a:["Marea Neagră și Marea Azov","Marea Neagră și Marea Caspică","Marea Azov și Marea Caspică","Marea Albă și Marea Neagră"],e:"Marea Neagră și Marea Azov."},
 {c:"ins",q:"Ce țară se află pe Peninsula Iutlanda?",a:["Danemarca (și nordul Germaniei)","Norvegia","Suedia","Finlanda"],e:"Danemarca continentală e Iutlanda, plus nordul Germaniei."},
 {c:"ins",q:"În ce țară se află Peninsula Kola?",a:["Rusia","Finlanda","Norvegia","Suedia"],e:"Rusia, între Marea Barents și Marea Albă."},
 {c:"ins",q:"În ce țară se află Peninsula Bretania?",a:["Franța","Spania","Regatul Unit","Irlanda"],e:"Franța, între Canalul Mânecii și Golful Biscaya."},
 {c:"ins",q:"Care peninsulă este în sudul Greciei?",a:["Peloponez","Istria","Chalkidiki","Crimeea"],e:"Peloponezul."},
 {c:"ins",q:"Ce mare leagă Marea Mediterană de Marea Neagră prin Dardanele și Bosfor?",a:["Marea Marmara","Marea Egee","Marea Azov","Marea Ionică"],e:"Marea Marmara, între Dardanele și Bosfor."},
 {c:"ins",q:"Ce oceane scaldă Europa?",a:["Atlantic (V) și Arctic (N)","Pacific și Atlantic","Indian și Atlantic","Arctic și Pacific"],e:"Atlanticul la vest, Oceanul Arctic la nord."},
 {c:"ins",q:"Care mare scaldă România?",a:["Marea Neagră","Marea Egee","Marea Adriatică","Marea Baltică"],e:"Marea Neagră."},
 {c:"ins",q:"Ce legătură maritimă leagă Marea Baltică de Marea Nordului?",a:["Strâmtorile daneze (Skagerrak, Kattegat, Öresund)","Canalul Mânecii","Strâmtoarea Gibraltar","Bosforul"],e:"Prin strâmtorile dintre Danemarca și Suedia."},
 {c:"ins",q:"Care insulă europeană aparține Italiei și are vulcanul Etna?",a:["Sicilia","Sardinia","Corsica","Malta"],e:"Sicilia, cu vulcanul Etna."},
 {c:"ins",q:"Care este cea mai mare insulă din Europa?",a:["Marea Britanie","Islanda","Irlanda","Sicilia"],e:"Marea Britanie."},
 {c:"ins",q:"Care insulă mediteraneană aparține Italiei și este cea mai mare din Mediterană?",a:["Sicilia","Sardinia","Corsica","Creta"],e:"Sicilia."},
 {c:"ins",q:"Ce peninsulă formează Norvegia și Suedia?",a:["Scandinavică","Iutlanda","Kola","Iberică"],e:"Peninsula Scandinavică."},
 {c:"ins",q:"Ce țări sunt pe Peninsula Iberică?",a:["Spania și Portugalia","Italia și Franța","Grecia și Bulgaria","Danemarca și Germania"],e:"Spania și Portugalia (plus Andorra și Gibraltar)."},
 {c:"ins",q:"Ce strâmtoare leagă Atlanticul de Mediterană?",a:["Gibraltar","Bosfor","Dardanele","Messina"],e:"Gibraltar."},
 {c:"ins",q:"Ce strâmtoare leagă Marea Neagră de Marea Marmara?",a:["Bosfor","Dardanele","Gibraltar","Otranto"],e:"Bosfor; Dardanelele leagă Marmara de Egee."},
 {c:"ins",q:"Ce mare se află între Peninsula Balcanică și Peninsula Italică?",a:["Marea Adriatică","Marea Egee","Marea Tireniană","Marea Ligurică"],e:"Marea Adriatică."},
 {c:"ins",q:"Ce mare se află între Grecia și Turcia?",a:["Marea Egee","Marea Ionică","Marea Neagră","Marea Adriatică"],e:"Marea Egee."},
 {c:"ins",q:"Ce mare scaldă România?",a:["Marea Neagră","Marea Adriatică","Marea Baltică","Marea Mediterană"],e:"Marea Neagră."},
 {c:"ins",q:"Ce canal desparte Marea Britanie de Franța?",a:["Canalul Mânecii","Marea Irlandei","Skagerrak","Öresund"],e:"Canalul Mânecii; Eurotunelul trece pe dedesubt."},
 {c:"ins",q:"Ce strâmtoare desparte Danemarca de Suedia?",a:["Öresund","Gibraltar","Messina","Bonifacio"],e:"Öresund, peste care trece podul rutier-feroviar."},
 {c:"ins",q:"Ce peninsulă se află în Marea Neagră, la nord?",a:["Crimeea","Kola","Chalkidiki","Istria"],e:"Peninsula Crimeea."}
];

/* ---------- steaguri (emoji) și nume scurte ---------- */
GEO.ISO2={ALB:"AL",AND:"AD",AUT:"AT",BLR:"BY",BEL:"BE",BIH:"BA",BGR:"BG",HRV:"HR",CYP:"CY",CZE:"CZ",DNK:"DK",EST:"EE",FIN:"FI",FRA:"FR",DEU:"DE",GRC:"GR",HUN:"HU",ISL:"IS",IRL:"IE",ITA:"IT",KOS:"XK",LVA:"LV",LIE:"LI",LTU:"LT",LUX:"LU",MKD:"MK",MLT:"MT",GBR:"GB",MDA:"MD",MCO:"MC",MNE:"ME",NOR:"NO",NLD:"NL",POL:"PL",PRT:"PT",ROU:"RO",RUS:"RU",SMR:"SM",SRB:"RS",SVK:"SK",SVN:"SI",ESP:"ES",SWE:"SE",CHE:"CH",UKR:"UA",VAT:"VA"};
GEO.flag=id=>{const c=GEO.ISO2[id];return c?String.fromCodePoint(...[...c].map(ch=>127397+ch.charCodeAt(0))):"";};
GEO.COUNTRIES.forEach(c=>{c.short={"Federația Rusă":"Rusia","Republica Moldova":"Moldova","Bosnia și Herțegovina":"Bosnia-Herț.","Macedonia de Nord":"Mac. de Nord","Vatican (Sfântul Scaun)":"Vatican","Regatul Unit":"Regatul Unit"}[c.n]||c.n;});

/* ---------- trucuri de memorare și explicații ---------- */
GEO.TIPS={
 eu:[
  {t:"Țările baltice, de sus în jos",d:"<b>E</b>stonia – <b>L</b>etonia – <b>L</b>ituania (ordine alfabetică!). Capitalele, tot de sus în jos: <b>T</b>allinn – <b>R</b>iga – <b>V</b>ilnius."},
  {t:"Benelux",d:"<b>Be</b>lgia + <b>Ne</b>derland (Olanda) + <b>Lux</b>emburg. Toate trei sunt monarhii."},
  {t:"Cele 12 monarhii",d:"3 scandinave (Norvegia, Suedia, Danemarca) + 3 Benelux (Belgia, Olanda, Luxemburg) + Spania + Regatul Unit + 4 state mici (Andorra, Liechtenstein, Monaco, Vatican). Restul sunt republici."},
  {t:"Iugoslavia s-a rupt în 7 state",d:"Slovenia, Croația, Bosnia-Herțegovina, Serbia, Muntenegru, Macedonia de Nord și Kosovo. (Cehoslovacia: doar 2 – Cehia și Slovacia, 1993.)"},
  {t:"Capitale care se încurcă",d:"<b>Bratislava</b> = Slovacia, <b>Ljubljana</b> = Slovenia. <b>Berna</b> (nu Zürich, nu Geneva) = Elveția. <b>Valletta</b> = Malta, <b>Vaduz</b> = Liechtenstein, <b>Podgorica</b> = Muntenegru, <b>Skopje</b> = Macedonia de Nord, <b>Priștina</b> = Kosovo."},
  {t:"Enclavă vs. exclavă",d:"<b>Enclavă</b> = un stat întreg înconjurat de alt stat (Vatican, San Marino în Italia). <b>Exclavă</b> = o bucată dintr-un stat, ruptă de el (Kaliningrad, al Rusiei)."}
 ],
 ro:[
  {t:"Reședințele care au același nume cu județul",d:"Pe acestea le știi deja; învață-le doar pe celelalte (vezi graficul de mai jos)."},
  {t:"Cele 8 regiuni de dezvoltare",d:"6 după punctele cardinale (Nord-Est, Sud-Est, Sud-Muntenia, Sud-Vest Oltenia, Vest, Nord-Vest) + <b>Centru</b> + <b>București-Ilfov</b>."},
  {t:"Județele de pe Dunăre (de la vest la est)",d:"Caraș-Severin, Mehedinți, Dolj, Olt, Teleorman, Giurgiu, Călărași, Ialomița, Constanța, Brăila, Galați, Tulcea."},
  {t:"Vecinii României",d:"5 state: Ucraina (de două ori: în nord și la Delta Dunării), Republica Moldova (pe Prut), Bulgaria (pe Dunăre), Serbia, Ungaria. Plus Marea Neagră."}
 ],
 ape:[
  {t:"Unde se varsă râurile României",d:"<b>Vest</b> → spre Tisa (Someș, Crișuri, Mureș). <b>Sud</b> → direct în Dunăre (Jiu, Olt, Argeș, Ialomița). <b>Est</b> → în Siret (Bistrița, Trotuș, Buzău, Bârlad), iar Siretul și Prutul în Dunăre."},
  {t:"Perechi râu → râu",d:"Dâmbovița → Argeș · Prahova → Ialomița · Barcău → Crișul Repede · Bega → Timiș."},
  {t:"Dunărea în 3 numere",d:"<b>1021</b> km (superior, până la Bratislava) · <b>764</b> km (mijlociu, până la Baziaș) · <b>1075</b> km (inferior, până la mare)."},
  {t:"Cele 6 tipuri de lacuri",d:"Glaciare · Tectonice · Vulcanice · Carstice · De baraj natural · Litorale. Exemple: Bâlea (glaciar), Ohrid (tectonic, nu e în România), Sfânta Ana (vulcanic), Ighiel (carstic), Lacul Roșu (baraj natural), Razim–Sinoe (litoral)."}
 ],
 fizic:[
  {t:"Mediterana, de la vest la est",d:"Alboran → Balearică → Ligurică → Tireniană → Ionică → Adriatică → Egee (cu Marea Cretei la sud)."},
  {t:"Drumul de la Marea Neagră la Mediterană",d:"Marea Neagră → <b>Bosfor</b> → Marea Marmara → <b>Dardanele</b> → Marea Egee."},
  {t:"Peninsulele mari, din nord spre sud",d:"Kola, Scandinavică, Iutlanda (nord) · Bretania (vest) · Iberică, Italică, Balcanică (sud) · Crimeea (Marea Neagră)."},
  {t:"Insulele mediteraneene și stăpânii lor",d:"Sicilia, Sardinia → Italia · Corsica → Franța · Creta, Rodos, Corfu → Grecia · Mallorca, Menorca, Ibiza → Spania · Malta și Cipru → state."}
 ]
};
/* ---------- Teorie scurtă: lecții ---------- */
GEO.LESSONS = {};
