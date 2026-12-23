(function(){
const D={"a":{"LED":["Saint Petersburg","RU",59.8,30.262,3],"SVO":["Moscow Sheremetyevo","RU",55.973,37.415,3],"VKO":["Moscow Vnukovo","RU",55.596,37.267,3],"DME":["Moscow Domodedovo","RU",55.409,37.906,3],"AER":["Sochi","RU",43.45,39.957,3],"KGD":["Kaliningrad","RU",54.89,20.593,2],"SVX":["Yekaterinburg","RU",56.743,60.803,5],"KUF":["Samara","RU",53.505,50.164,4],"MRV":["Mineralnye Vody","RU",44.225,43.082,3],"KZN":["Kazan","RU",55.606,49.279,3],"MSQ":["Minsk","BY",53.882,28.031,3],"UFA":["Ufa","RU",54.557,55.874,5],"GOJ":["Nizhny Novgorod","RU",56.23,43.784,3],"CEE":["Cherepovets","RU",59.274,38.016,3],"CEK":["Chelyabinsk","RU",55.306,61.504,5],"VOG":["Volgograd","RU",48.783,44.346,3],"REN":["Orenburg","RU",51.796,55.457,5],"STW":["Stavropol","RU",45.109,42.113,3],"MMK":["Murmansk","RU",68.782,32.751,3],"NBC":["Nizhnekamsk","RU",55.565,52.093,3],"MCX":["Makhachkala","RU",42.817,47.652,3],"PKX":["Beijing Daxing","CN",39.509,116.411,8],"VVO":["Vladivostok","RU",43.399,132.148,10],"AYT":["Antalya","TR",36.899,30.801,3],"NYM":["Nadym","RU",65.481,72.699,5],"TJM":["Tyumen","RU",57.19,65.324,5],"PVG":["Shanghai","CN",31.144,121.808,8],"GSV":["Saratov","RU",51.712,46.171,4],"UKK":["Oskemen","KZ",50.037,82.494,5],"KGF":["Karaganda","KZ",49.671,73.334,5],"SGC":["Surgut","RU",61.344,73.402,5],"URA":["Oral","KZ",51.151,51.543,5],"ALA":["Almaty","KZ",43.352,77.04,5],"IST":["Istanbul","TR",41.262,28.742,3],"NNM":["Naryan-Mar","RU",67.64,53.122,3],"AKX":["Aktobe","KZ",50.246,57.207,5],"ASB":["Ashgabat","TM",37.987,58.361,5],"BQS":["Blagoveshchensk","RU",50.425,127.412,9],"CIT":["Shymkent","KZ",42.364,69.479,5],"DZN":["Zhezkazgan","KZ",47.708,67.733,5],"EVN":["Yerevan","AM",40.147,44.396,4],"GUW":["Atyrau","KZ",47.122,51.821,5],"HTA":["Chita","RU",52.026,113.306,9],"IJK":["Izhevsk","RU",56.828,53.458,4],"KRW":["Turkmenbashi","TM",40.063,53.007,5],"NJC":["Nizhnevartovsk","RU",60.949,76.484,5],"ULV":["Ulyanovsk","RU",54.268,48.227,4],"SCO":["Aktau","KZ",43.86,51.092,5],"UBN":["Ulaanbaatar","MN",47.647,106.82,8],"GYD":["Baku","AZ",40.468,50.047,4],"IKT":["Irkutsk","RU",52.268,104.389,8],"KJA":["Krasnoyarsk","RU",56.173,92.493,7],"OMS":["Omsk","RU",54.967,73.311,6],"SCW":["Syktyvkar","RU",61.647,50.845,3],"SLY":["Salekhard","RU",66.591,66.611,5],"URC":["Urumqi","CN",43.907,87.474,8],"ARH":["Arkhangelsk","RU",64.6,40.717,3],"BAX":["Barnaul","RU",53.364,83.538,7],"DYR":["Anadyr","RU",64.735,177.741,12],"GDZ":["Gelendzhik","RU",44.582,38.013,3],"HMA":["Khanty-Mansiysk","RU",61.028,69.086,5],"HSA":["Turkistan","KZ",43.313,68.549,5],"NCU":["Nukus","UZ",42.488,59.623,5],"PKC":["Petropavlovsk-Kamchatsky","RU",53.168,158.454,12],"RGK":["Gorno-Altaysk","RU",51.967,85.834,7],"TBS":["Tbilisi","GE",41.669,44.955,4],"ABA":["Abakan","RU",53.74,91.385,7],"ASF":["Astrakhan","RU",46.283,48.006,4],"IKA":["Tehran","IR",35.416,51.152,3.5],"NOZ":["Novokuznetsk","RU",53.811,86.877,7],"PEE":["Perm","RU",57.915,56.021,5],"YKS":["Yakutsk","RU",62.093,129.771,9],"UUS":["Yuzhno-Sakhalinsk","RU",46.889,142.718,11],"CSY":["Cheboksary","RU",56.09,47.347,3],"KRR":["Krasnodar","RU",45.035,39.171,3],"TAS":["Tashkent","UZ",41.258,69.281,5],"NQZ":["Astana","KZ",51.022,71.467,5],"NAJ":["Nakhchivan","AZ",39.189,45.459,4],"UGC":["Urgench","UZ",41.584,60.642,5],"UUD":["Ulan-Ude","RU",51.808,107.438,8],"BHK":["Bukhara","UZ",39.775,64.483,5],"DXB":["Dubai","AE",25.253,55.364,4],"FRU":["Bishkek","KG",43.061,74.478,6],"GNJ":["Ganja","AZ",40.738,46.318,4],"KHV":["Khabarovsk","RU",48.528,135.188,10],"OVB":["Novosibirsk","RU",55.013,82.651,7],"NUX":["Novy Urengoy","RU",66.069,76.52,5],"NSK":["Norilsk","RU",69.311,87.332,7],"OGZ":["Vladikavkaz","RU",43.205,44.607,3],"KSN":["Kostanay","KZ",53.207,63.55,5],"SSH":["Sharm el-Sheikh","EG",27.977,34.395,2],"KVX":["Kirov","RU",58.503,49.348,3],"GDX":["Magadan","RU",59.911,150.72,11],"NMA":["Namangan","UZ",40.984,71.557,5],"TOF":["Tomsk","RU",56.38,85.208,7],"BUS":["Batumi","GE",41.61,41.6,4],"DYU":["Dushanbe","TJ",38.543,68.825,5],"HYD":["Hyderabad","IN",17.231,78.43,5.5],"KUT":["Kutaisi","GE",42.177,42.482,4],"DEL":["Delhi","IN",28.567,77.103,5.5],"HAN":["Hanoi","VN",21.221,105.807,7],"NOJ":["Noyabrsk","RU",63.183,75.27,5],"GOI":["Goa","IN",15.381,73.831,5.5],"GRV":["Grozny","RU",43.388,45.699,3],"MJZ":["Mirny","RU",62.535,114.039,9],"CCU":["Kolkata","IN",22.655,88.447,5.5],"DOH":["Doha","QA",25.273,51.608,3],"HAV":["Havana","CU",22.989,-82.409,-5],"HRG":["Hurghada","EG",27.178,33.799,2],"PEK":["Beijing Capital","CN",40.08,116.585,8],"VRA":["Varadero","CU",23.034,-81.435,-5],"HRB":["Harbin","CN",45.623,126.25,8],"DAC":["Dhaka","BD",23.843,90.398,6],"TLV":["Tel Aviv","IL",32.011,34.887,2],"SKD":["Samarkand","UZ",39.7,66.984,5]},"r":[["LED","SVO",176,70,173],["LED","VKO",142,70,178],["AER","SVO",140,125,281],["KGD","SVO",138,95,240],["SVO","SVX",132,120,120],["KGD","LED",120,80,203],["KUF","SVO",104,85,213],["MRV","SVO",100,120,289],["AER","LED",98,155,316],["KZN","SVO",98,75,198],["MSQ","SVO",98,70,179],["SVO","UFA",98,105,254],["LED","SVX",90,145,291],["DME","SVX",84,120,288],["AER","SVX",78,165,330],["GOJ","SVO",78,55,118],["CEE","SVX",76,115,284],["CEK","SVO",74,125,265],["SVO","VOG",74,90,189],["AER","DME",70,120,256],["REN","SVO",70,110,261],["STW","SVO",68,110,274],["MMK","SVO",66,125,258],["NBC","SVO",64,85,220],["DME","LED",60,75,154],["MCX","SVO",60,135,293],["PKX","VVO",58,115,290],["AER","KGD",56,150,240],["AYT","SVO",56,175,395],["LED","MMK",56,95,240],["NYM","VKO",52,170,346],["TJM","VKO",52,140,298],["PKX","SVO",50,395,557],["PVG","SVO",50,460,576],["GSV","SVO",48,75,199],["KZN","MCX",48,125,281],["MMK","VKO",48,130,236],["SVX","UKK",48,130,231],["KGF","SVX",46,105,212],["MCX","VKO",46,135,272],["SGC","VKO",46,165,328],["SVO","URA",46,95,201],["AER","KZN",44,130,304],["AER","VKO",44,120,272],["ALA","SVO",44,225,428],["CEK","LED",44,150,323],["DME","MSQ",44,70,149],["IST","SVO",44,145,257],["NBC","VKO",44,90,205],["NNM","VKO",44,130,267],["REN","VKO",44,110,263],["AER","VOG",42,75,187],["AKX","SVO",42,120,292],["ASB","SVO",42,195,375],["BQS","VVO",42,85,211],["CIT","SVX",42,140,282],["DZN","SVX",42,100,221],["EVN","SVX",42,170,307],["GSV","SVX",42,100,270],["GUW","SVX",42,110,236],["HTA","VVO",42,135,269],["IJK","SVX",42,60,150],["KGD","MRV",42,155,309],["KRW","SVX",42,155,245],["KUF","MCX",42,110,248],["KUF","VKO",42,85,215],["MCX","NJC",42,210,404],["MCX","ULV",42,115,262],["MSQ","VKO",42,70,170],["SCO","SVX",42,135,217],["SVO","UBN",42,320,493],["SVO","UKK",42,220,457],["SVX","VOG",42,120,278],["VKO","VVO",42,435,846],["CEE","LED",40,60,140],["CEE","MSQ",40,85,192],["GOJ","MRV",40,120,269],["GOJ","MSQ",40,95,188],["GOJ","SVX",40,95,190],["GYD","SVO",40,155,335],["IKT","KJA",40,85,186],["IKT","VVO",40,170,325],["KGD","MSQ",40,60,130],["KJA","OMS",40,105,241],["LED","MRV",40,155,306],["LED","NNM",40,120,278],["LED","SCW",40,100,250],["LED","SLY",40,155,298],["MMK","MSQ",40,140,245],["MRV","SVX",40,150,387],["NNM","SVO",40,130,275],["OMS","SVX",40,80,211],["REN","SVX",40,70,168],["SCW","VKO",40,95,238],["SGC","SVX",40,85,217],["SLY","SVX",40,105,250],["STW","SVX",40,145,243],["STW","VKO",40,110,263],["SVX","UFA",40,55,138],["URC","VVO",40,250,451],["VKO","VOG",40,90,217],["AER","MCX",38,70,174],["ALA","CEK",38,140,299],["ARH","LED",38,80,200],["ARH","VKO",38,95,97],["BAX","SVX",38,125,288],["CEE","MRV",38,145,281],["CEK","URC",38,170,390],["DYR","VKO",38,440,569],["GDZ","SVO",38,115,274],["HMA","SVX",38,75,176],["HMA","VKO",38,150,320],["HSA","SVO",38,195,350],["IST","MRV",38,110,219],["KUF","MRV",38,105,224],["KUF","SVX",38,80,201],["MCX","MSQ",38,150,316],["MSQ","ULV",38,110,217],["NCU","SVX",38,135,263],["PKC","SVO",38,465,650],["RGK","SVX",38,135,255],["SVO","TBS",38,140,282],["SVO","ULV",38,75,197],["SVX","URA",38,85,199],["ULV","VKO",38,75,197],["ABA","SVX",36,150,300],["ASF","MRV",36,60,130],["AYT","MCX",36,130,305],["DYR","VVO",36,255,478],["EVN","MRV",36,60,147],["GUW","SVO",36,120,277],["IKA","SVX",36,195,374],["KJA","NOZ",36,60,136],["KZN","SVX",36,75,180],["LED","MSQ",36,75,176],["MCX","MRV",36,55,136],["MCX","PEE",36,145,297],["MCX","SGC",36,200,309],["MCX","SVX",36,145,293],["MSQ","SVX",36,160,332],["NOZ","SVX",36,135,249],["SCW","SVX",36,80,200],["SLY","VKO",36,155,300],["SVO","YKS",36,345,261],["UUS","VVO",36,85,218],["AER","CSY",34,130,255],["AER","MRV",34,45,102],["AER","MSQ",34,125,287],["ALA","SVX",34,150,303],["ARH","SVX",34,120,285],["CEE","VKO",34,55,120],["CSY","VKO",34,70,170],["DZN","SVO",34,170,289],["GDZ","SVX",34,165,343],["GSV","MCX",34,95,235],["IJK","MCX",34,135,285],["IKT","SVO",34,295,456],["KGD","SVX",34,185,307],["KRR","SVO",34,110,261],["MCX","TAS",34,145,320],["MCX","TJM",34,160,310],["MRV","NQZ",34,170,332],["NAJ","SVX",34,175,327],["NQZ","SVO",34,175,386],["PKC","VKO",34,470,609],["RGK","VKO",34,225,420],["SVX","TAS",34,150,294],["SVX","UGC",34,145,294],["SVX","VKO",34,120,237],["UUD","VVO",34,155,318],["AER","CEK",32,160,347],["AER","SCW",32,170,328],["AKX","SVX",32,80,180],["ASF","LED",32,150,302],["ASF","SVX",32,125,275],["BHK","MCX",32,125,277],["CSY","MSQ",32,110,246],["DME","MRV",32,115,276],["DXB","SVO",32,270,520],["FRU","MCX",32,170,337],["GNJ","SVX",32,165,330],["HMA","SVO",32,150,264],["HSA","SVX",32,135,264],["IJK","SVO",32,90,222],["IJK","VKO",32,95,97],["KGD","MCX",32,180,359],["KGD","VKO",32,95,199],["KHV","VVO",32,70,157],["LED","VOG",32,130,276],["MCX","OVB",32,210,421],["MRV","NUX",32,235,415],["NSK","VKO",32,215,406],["OGZ","SVX",32,150,268],["SVX","UBN",32,230,447],["VKO","YKS",32,345,262],["BQS","SVX",30,295,298],["CEK","OVB",30,115,232],["CSY","LED",30,100,101],["FRU","SVO",30,220,456],["GOJ","VKO",30,55,131],["GYD","SVX",30,160,271],["KJA","RGK",30,70,154],["KSN","SVX",30,60,146],["MCX","NBC",30,125,295],["MCX","UFA",30,125,249],["NBC","SVX",30,65,168],["OMS","VKO",30,170,336],["PVG","VVO",30,165,293],["SLY","SVO",30,155,305],["SSH","SVO",30,240,428],["AER","KVX",28,145,250],["AER","NNM",28,215,361],["AYT","MRV",28,115,254],["CEE","SVO",28,55,108],["CEK","NOZ",28,130,288],["CEK","SLY",28,115,240],["CSY","MCX",28,130,277],["CSY","SVO",28,70,176],["CSY","SVX",28,80,174],["DYR","SVO",28,435,742],["EVN","SVO",28,150,335],["GDX","SVO",28,410,569],["GDX","VKO",28,410,664],["GDX","VVO",28,165,348],["GSV","LED",28,115,114],["GSV","VKO",28,75,188],["KGF","SVO",28,185,419],["KHV","SVX",28,330,492],["KJA","VVO",28,225,416],["KVX","SVO",28,80,205],["LED","MCX",28,175,327],["MCX","NMA",28,155,288],["MRV","TAS",28,170,359],["NOZ","VKO",28,225,368],["OVB","SVX",28,115,295],["PEE","VKO",28,105,224],["PKC","VVO",28,160,431],["SCO","SVO",28,135,277],["SVO","TJM",28,135,281],["SVO","UGC",28,180,349],["SVX","TOF",28,125,252],["SVX","VVO",28,345,487],["ABA","CEK",26,150,306],["AER","GOJ",26,125,287],["AER","IJK",26,145,253],["ASF","VKO",26,110,278],["AYT","SVX",26,230,427],["BAX","KJA",26,70,160],["BUS","SVX",26,170,366],["CEK","DYU",26,160,359],["CEK","GOJ",26,100,205],["CEK","MSQ",26,165,337],["CEK","VKO",26,125,276],["DXB","MCX",26,165,344],["DXB","SVX",26,265,507],["DYR","SVX",26,390,513],["FRU","SVX",26,145,290],["GOJ","LED",26,85,197],["GOJ","MCX",26,130,253],["HTA","SVX",26,240,490],["HYD","SVO",26,385,523],["IST","MCX",26,130,288],["KJA","UUD",26,100,226],["KJA","VKO",26,240,457],["KRR","LED",26,145,349],["KUT","SVX",26,165,301],["LED","STW",26,150,304],["MRV","VKO",26,115,273],["SVO","UUS",26,450,549],["SVX","ULV",26,80,213],["SVX","UUS",26,365,488],["ALA","MRV",24,200,413],["BAX","VKO",24,215,412],["BQS","KJA",24,175,340],["CEK","IKT",24,205,354],["DEL","LED",24,345,513],["HAN","SVO",24,465,580],["HTA","KJA",24,120,262],["KJA","OVB",24,70,174],["KVX","SVX",24,75,196],["MCX","STW",24,65,160],["MRV","SSH",24,160,145],["MRV","VOG",24,65,133],["NJC","SVX",24,95,239],["NOJ","VKO",24,175,340],["NQZ","SVX",24,90,218],["NUX","SVX",24,115,236],["SCW","SVO",24,95,227],["SVX","TBS",24,160,355],["SVX","YKS",24,270,461],["UBN","VVO",24,155,324],["CEK","IST",22,210,325],["GOI","SVO",22,385,524],["GRV","MSQ",22,140,286],["GRV","SVO",22,130,290],["IKT","SVX",22,205,417],["KRR","VKO",22,110,257],["MJZ","VKO",22,300,348],["MRV","MSQ",22,125,124],["NSK","SVX",22,155,317],["PKC","SVX",22,390,525],["PVG","SVX",22,370,583],["SVO","URC",22,265,469],["UFA","VKO",22,105,273],["UUS","VKO",22,455,589],["VVO","YKS",22,170,325],["CCU","SVO",20,385,525],["DOH","SVO",20,265,508],["GDX","SVX",20,340,260],["GDZ","VKO",20,110,260],["HAV","MSQ",20,605,700],["HRG","SVO",20,245,452],["KRR","SVX",20,155,328],["PEK","SVX",20,305,528],["SVX","VRA",20,700,700],["AYT","CEK",18,230,462],["CEK","GYD",18,150,333],["CEK","NNM",18,125,292],["CEK","UUD",18,215,343],["HRB","SVO",18,400,571],["LED","OGZ",18,165,335],["MCX","UGC",18,100,236],["BHK","MRV",16,150,327],["BUS","CEK",16,165,363],["CEK","SCW",16,90,225],["DAC","SVO",16,385,527],["GRV","VKO",16,125,249],["HAV","SVO",16,630,672],["KHV","VKO",16,420,793],["MRV","SCO",16,70,179],["SVO","VVO",16,430,411],["ASF","SVO",14,115,279],["CEE","MCX",14,155,290],["CEK","HRG",14,280,484],["CEK","KJA",14,150,256],["DEL","SVO",14,310,516],["IKA","SVO",14,195,425],["KJA","MCX",14,250,404],["KUF","LED",14,120,294],["KVX","VKO",14,80,208],["MMK","SVX",14,155,318],["MRV","OVB",14,220,453],["NJC","VKO",14,175,393],["NUX","VKO",14,180,385],["OVB","VKO",14,205,439],["SVX","UUD",14,220,450],["TOF","VKO",14,215,442],["CEK","NQZ",12,80,200],["GRV","SVX",12,150,139],["KJA","SVX",12,150,256],["MRV","NSK",12,270,486],["MSQ","OGZ",12,140,286],["GYD","MRV",10,75,196],["KZN","MRV",10,120,288],["MRV","TJM",10,165,325],["MRV","UFA",10,125,286],["SVO","TLV",10,210,372],["DXB","MRV",8,185,386],["GRV","LED",8,165,350],["KZN","VKO",8,75,209],["MRV","SGC",8,205,343],["NOJ","SVX",8,100,253],["NYM","SVX",8,105,252],["ABA","KJA",6,50,109],["ASF","MCX",6,55,136],["BUS","MRV",6,50,51],["CEK","MRV",6,145,296],["CEK","SVX",6,40,88],["DME","SVO",6,35,62],["DME","VKO",6,35,61],["DYU","MRV",6,175,315],["MRV","OMS",6,185,404],["MRV","SKD",6,160,350],["MRV","TBS",6,50,134],["OGZ","VKO",6,125,285],["PEE","SVX",6,50,135],["SGC","SVO",6,165,374],["SVO","VKO",6,35,66],["SVX","TJM",6,45,96],["CEK","MJZ",2,220,416],["DME","MCX",2,130,276]]};
const A=D.a, R=D.r;
const SITE='../';
const LINKS={terms:SITE+'information/legal/',rights:SITE+'information/legal/',loyalty:SITE+'information/legal/'};
const HUBS=['SVO','VKO','LED','SVX','AER','MRV','CEK','KJA','MCX','MSQ','VVO'];
const CC={RU:'Russia',BY:'Belarus',KZ:'Kazakhstan',UZ:'Uzbekistan',TM:'Turkmenistan',KG:'Kyrgyzstan',TJ:'Tajikistan',AZ:'Azerbaijan',AM:'Armenia',GE:'Georgia',CN:'China',MN:'Mongolia',TR:'Türkiye',AE:'UAE',QA:'Qatar',IR:'Iran',IL:'Israel',EG:'Egypt',IN:'India',BD:'Bangladesh',VN:'Vietnam',CU:'Cuba'};
// ---------- helpers ----------
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function h32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const rnd=s=>h32(s)/4294967296;
const pad=n=>String(n).padStart(2,'0');
const money=n=>'$'+Math.round(n).toLocaleString('en-GB');
const cityOf=c=>A[c][0].replace(/^(Moscow|Beijing) .*/,'$1');
const label=c=>`${A[c][0]} (${c})`;
const DAYMS=864e5;
function ymd(d){return d.toISOString().slice(0,10)}
function parseYmd(s){const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)}
function fmtDate(ms,opt){return new Date(ms).toLocaleDateString('en-GB',Object.assign({timeZone:'UTC'},opt||{weekday:'short',day:'numeric',month:'short'}))}
function localParts(utc,code){const t=new Date(utc+A[code][4]*36e5);return{hm:pad(t.getUTCHours())+':'+pad(t.getUTCMinutes()),day:Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())}}
const durStr=m=>(m>=60?Math.floor(m/60)+'h ':'')+pad(m%60)+'m';
function km(a,b){const r=x=>x*Math.PI/180,[la1,lo1,la2,lo2]=[A[a][2],A[a][3],A[b][2],A[b][3]].map(r);const h=Math.sin((la2-la1)/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin((lo2-lo1)/2)**2;return Math.round(12742*Math.asin(Math.sqrt(h)))}
const pair={};R.forEach(r=>{pair[r[0]+r[1]]=r;pair[r[1]+r[0]]=r});
const nbrs={};R.forEach(r=>{(nbrs[r[0]]=nbrs[r[0]]||[]).push(r[1]);(nbrs[r[1]]=nbrs[r[1]]||[]).push(r[0])});

// ---------- aircraft & seat maps ----------
// Seat layouts and cabin names follow the Sovietskyie fleet seat-map pages
const AC={
 SSJ:{name:'Sukhoi Superjet 100-95LR',cabins:[{c:'J',from:1,to:3,lay:'AB_CD'},{c:'Y',from:4,to:20,lay:'AB_CDE'}],exits:[10,11]},
 A320:{name:'Airbus A320-200',cabins:[{c:'J',from:1,to:3,lay:'AB_CD'},{c:'Y',from:4,to:29,lay:'ABC_DEF'}],exits:[12,13]},
 A20N:{name:'Airbus A320neo',cabins:[{c:'J',from:1,to:5,lay:'AB_CD'},{c:'Y',from:6,to:26,lay:'ABC_DEF'}],exits:[14,15]},
 A321:{name:'Airbus A321-100',cabins:[{c:'J',from:1,to:7,lay:'AB_CD'},{c:'Y',from:8,to:36,lay:'ABC_DEF'}],exits:[10,26]},
 A21N:{name:'Airbus A321neo',cabins:[{c:'J',from:1,to:9,lay:'A_B'},{c:'W',from:10,to:12,lay:'AB_CD'},{c:'Y',from:13,to:32,lay:'ABC_DEF'}],exits:[15,25]},
 A21L:{name:'Airbus A321LR',cabins:[{c:'J',from:1,to:10,lay:'A_B'},{c:'W',from:11,to:16,lay:'AB_CD'},{c:'Y',from:17,to:32,lay:'ABC_DEF'}],exits:[22,23]},
 B773:{name:'Boeing 777-300',cabins:[{c:'F',from:1,to:2,lay:'A_DG_K'},{c:'J',from:3,to:8,lay:'AC_DEF_HK'},{c:'W',from:9,to:13,lay:'ABC_DEFG_HJK'},{c:'Y',from:14,to:41,lay:'ABC_DEFG_HJK'}],exits:[14,41]},
 A359:{name:'Airbus A350-900',cabins:[{c:'F',from:1,to:2,lay:'A_BC_D'},{c:'J',from:3,to:6,lay:'AB_CDE_FG'},{c:'W',from:7,to:12,lay:'AB_CDEF_GH'},{c:'Y',from:13,to:38,lay:'ABC_DEFG_HIJ'}],exits:[14,15,27,28]},
 A35K:{name:'Airbus A350-1000',cabins:[{c:'F',from:1,to:1,lay:'A_DG_K'},{c:'J',from:2,to:9,lay:'AC_DEF_HK'},{c:'W',from:10,to:13,lay:'AB_CDEF_GH'},{c:'Y',from:14,to:45,lay:'ABC_DEFG_HJK'}],exits:[15,16,30,31]}
};
const CAB={F:{n:'First Soviet',s:'First Soviet'},J:{n:'Comfort',s:'Comfort'},W:{n:'Soviet',s:'Soviet'},Y:{n:"People's Cabin",s:"People's"}};
// cabin price multipliers by flight length (short <3h, medium 3-6h, long 6h+)
const MULT={short:{Y:1,W:1.45,J:2.3,F:3.8},medium:{Y:1,W:1.6,J:2.8,F:4.6},long:{Y:1,W:1.75,J:3.3,F:5.6}};
const FAM={
 Y:[{k:'std',n:"People's Cabin",m:1.1,bags:1,feat:['1 × 23 kg checked bag','Free standard seat','Changes for $50','Refund less a $90 fee'],miles:1}],
W:[{k:'sov',n:'Soviet',m:1,bags:2,feat:['2 × 23 kg checked bags','Extra-legroom seat','Priority boarding','Free changes'],miles:1.5}],
 J:[{k:'comf',n:'Comfort',m:1,bags:2,feat:['2 × 32 kg checked bags','Lounge access','Lie-flat seat on long haul','Fully flexible'],miles:2}],
 F:[{k:'first',n:'First Soviet',m:1,bags:3,feat:['3 × 32 kg checked bags','Private suite','Chauffeur transfer','Fully flexible'],miles:3}]
};
function aircraftFor(block,w,seed){
 if(block>=330){return ['B773','A35K','A359','B773'][seed%4]}
 if(block<=110&&w<90&&seed%3!==0)return 'SSJ';
 return ['A320','A320','A321','A20N','A21N','A320','A321','A21L'][seed%8];
}
// ---------- schedule ----------
function synthFlights(o,d,dayMs){
 const r=pair[o+d];if(!r)return[];
 const w=r[2],block=r[3],base=r[4];
 const perDir=w/2,daily=perDir/7,key=[o,d].join('');
 const dow=new Date(dayMs).getUTCDay();
 let n;
 if(daily>=1)n=Math.round(daily);
 else{const k=Math.max(1,Math.round(perDir));const start=h32(key)%7;n=((dow-start+7)%7)<k?1:0}
 const out=[];const span=1080;const start=330;
 const numBase=1000+(h32(key)%4000)*2;
 for(let i=0;i<n;i++){
  const jit=(h32(key+i)%40)-20;
  let m=Math.round((start+(i+.5)*span/n+jit)/5)*5;m=Math.max(5,Math.min(1435,m));
  const depUTC=dayMs+m*6e4-A[o][4]*36e5;
  const seed=h32(key+i+'ac');
  const ac=aircraftFor(block,w,seed);
  const day=rnd(key+i+dayMs);
  out.push({o,d,dep:depUTC,arr:depUTC+block*6e4,block,ac,no:'SU '+(numBase+i*2),base:base*(0.88+day*0.42),km:km(o,d)});
 }
 return out.sort((a,b)=>a.dep-b.dep);
}
function journeys(o,d,dayMs){
 const res=[];
 legFlights(o,d,dayMs).filter(bookable).forEach(f=>res.push({legs:[f]}));
 if(res.length<4){
  const vias=(nbrs[o]||[]).filter(x=>x!==d&&pair[x+d]);
  vias.sort((a,b)=>(HUBS.includes(b)-HUBS.includes(a)));
  for(const v of vias.slice(0,8)){
   for(const f1 of legFlights(o,v,dayMs).filter(bookable)){
    const cand=[...legFlights(v,d,dayMs),...legFlights(v,d,dayMs+DAYMS)].filter(bookable).filter(f2=>f2.dep>=f1.arr+55*6e4&&f2.dep<=f1.arr+8*36e5);
    if(cand.length)res.push({legs:[f1,cand[0]]});
   }
  }
 }
 res.forEach(j=>{j.dep=j.legs[0].dep;j.arr=j.legs[j.legs.length-1].arr;j.mins=Math.round((j.arr-j.dep)/6e4);j.base=j.legs.reduce((s,l)=>s+l.base,0)*(j.legs.length>1?.85:1);
  j.cabins=['Y','W','J','F'].filter(c=>j.legs.every(l=>AC[l.ac].cabins.some(x=>x.c===c)))});
 const direct=res.filter(j=>j.legs.length===1),con=res.filter(j=>j.legs.length>1).sort((a,b)=>a.mins-b.mins).slice(0,6);
 return [...direct,...con].sort((a,b)=>a.dep-b.dep);
}

let SCHED=null,CLOSURES=[],LIMITS=[];const WX={};
function legFlights(o,d,dayMs){if(!SCHED)return synthFlights(o,d,dayMs);
 const bit=1<<((new Date(dayMs).getUTCDay()+6)%7);
 return (SCHED[o+d]||[]).filter(r=>r.days&bit).map(r=>{const dep=dayMs+r.dep*6e4-A[o][4]*36e5;return{o,d,dep,arr:dep+r.blk*6e4,block:r.blk,ac:r.ac,no:r.no,base:r.fare*(0.88+rnd(r.no+dayMs)*0.42),km:km(o,d)}}).sort((a,b)=>a.dep-b.dep)}
async function loadData(){const get=async p=>{try{const r=await fetch('/'+p,{cache:'no-cache'});return r.ok?await r.json():null}catch(e){return null}};
 const [s,x,y]=await Promise.all([get('data/schedule.json'),get('data/disruptions.json'),get('data/auto-closures.json')]);
 CLOSURES=[x,y].flatMap(f=>f&&Array.isArray(f.closures)?f.closures:[]);
 LIMITS=y&&Array.isArray(y.restrictions)?y.restrictions:[];
 try{const r=await fetch('https://hwfyvogqlvdmortlvfas.supabase.co/rest/v1/closures?select=airport,from_at,to_at,reason&to_at=gt.'+new Date().toISOString(),{headers:{apikey:'sb_publishable_obDDmHoeywMkwR-VHK-TqA_leTI-_jg'}});if(r.ok)CLOSURES=CLOSURES.concat((await r.json()).map(c=>({airport:c.airport,from:c.from_at,to:c.to_at,reason:c.reason||'Airport closed'})))}catch(e){}
 if(!s||!Array.isArray(s.rows)||!s.rows.length)return;
 Object.keys(nbrs).forEach(k=>delete nbrs[k]);
 const codes={};Object.keys(AC).forEach(k=>codes[AC[k].name]=k);SCHED={};
 s.rows.forEach(r=>{const o=r[1],d=r[2],ac=codes[r[7]];if(!A[o]||!A[d]||!ac)return;
  (SCHED[o+d]=SCHED[o+d]||[]).push({no:'SU '+String(r[0]).replace(/^[A-Z0-9]*\s+/,'').replace(/\D/g,''),dep:+r[3],blk:+r[6],ac,days:+r[8],fare:+r[9]});
  if(!pair[o+d])pair[o+d]=[o,d,7,+r[6],+r[9]];
  if(!(nbrs[o]||[]).includes(d))(nbrs[o]=nbrs[o]||[]).push(d)})}
const READY=loadData();
async function loadWeather(list){const need=[...new Set(list)].filter(c=>A[c]&&!(c in WX));if(!need.length)return;need.forEach(c=>WX[c]=null);
 try{const stop=new AbortController();setTimeout(()=>stop.abort(),6000);
  const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+need.map(c=>A[c][2]).join(',')+'&longitude='+need.map(c=>A[c][3]).join(',')+'&hourly=weather_code,visibility,wind_gusts_10m&past_days=1&forecast_days=4&timeformat=unixtime',{signal:stop.signal});
  if(!r.ok)return;const j=await r.json();(Array.isArray(j)?j:[j]).forEach((x,i)=>{WX[need[i]]=x.hourly||null})}catch(e){}}
function weatherAt(c,ms){const w=WX[c];if(!w||ms>Date.now()+72*36e5)return null;const i=Math.floor((ms/1000-w.time[0])/3600);if(i<0||i>=w.time.length)return null;
 const k=w.weather_code[i],v=w.visibility?w.visibility[i]:null,g=w.wind_gusts_10m[i],fog=v!=null;
 if(g>=90)return{cancel:true,why:'Storm-force winds'};if(k===67)return{cancel:true,why:'Freezing rain'};if(k===99)return{cancel:true,why:'Severe thunderstorm'};if(fog&&v<75)return{cancel:true,why:'Dense fog'};
 if(g>=65)return{late:75,why:'Strong winds'};if(k===75||k===86)return{late:90,why:'Heavy snow'};if(k===66||k===65||k===82)return{late:60,why:'Heavy rain or ice'};if(k===95||k===96)return{late:60,why:'Thunderstorm'};if(fog&&v<550)return{late:45,why:'Fog'};return null}
// a closure listed in data/disruptions.json wins over the forecast
function disruption(f){for(const c of CLOSURES){const from=Date.parse(c.from),to=Date.parse(c.to);
  for(const [code,at] of [[f.o,f.dep],[f.d,f.arr]])if(c.airport===code&&at>=from&&at<to)return{cancel:true,why:c.reason||'Airport closed',at:code}}
 for(const c of LIMITS){const from=Date.parse(c.from),to=Date.parse(c.to);for(const [code,at] of [[f.o,f.dep],[f.d,f.arr]])if(c.airport===code&&at>=from&&at<to)return{late:60,why:'Airport restrictions',at:code}}
 const a=weatherAt(f.o,f.dep),b=weatherAt(f.d,f.arr),pick=a&&a.cancel?[a,f.o]:b&&b.cancel?[b,f.d]:a?[a,f.o]:b?[b,f.d]:null;
 return pick?Object.assign({at:pick[1]},pick[0]):null}
const bookable=f=>{const x=disruption(f);return !(x&&x.cancel)};
const anyCancelled=()=>tripKeys().map(k=>{const l=legInfo(k);return [l.o,l.d,l.day]}).some(([o,d,day])=>day&&!legFlights(o,d,parseYmd(day)).every(bookable));

const HR=36e5,q=new URLSearchParams(location.search),R2=Math.PI/180;
const map=L.map('map',{worldCopyJump:true,minZoom:2}).setView([55,50],3);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors',maxZoom:19}).addTo(map);
const ports=L.layerGroup().addTo(map),layer=L.layerGroup().addTo(map),path=L.layerGroup().addTo(map);
let sel=null,now=Date.now(),list=[],marks={};
const vec=c=>{const a=A[c][2]*R2,o=A[c][3]*R2;return[Math.cos(a)*Math.cos(o),Math.cos(a)*Math.sin(o),Math.sin(a)]};
function along(o,d,t){const u=vec(o),v=vec(d),w=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1]+u[2]*v[2]))),s=Math.sin(w)||1,a=Math.sin((1-t)*w)/s,b=Math.sin(t*w)/s,p=u.map((x,i)=>a*x+b*v[i]);return[Math.atan2(p[2],Math.hypot(p[0],p[1]))/R2,Math.atan2(p[1],p[0])/R2]}
function line(o,d,from,to){const pts=[];let last=null;for(let i=0;i<=48;i++){const p=along(o,d,from+(to-from)*i/48);if(last!==null){while(p[1]-last>180)p[1]-=360;while(p[1]-last<-180)p[1]+=360}last=p[1];pts.push(p)}return pts}
function heading(o,d,t){const a=along(o,d,Math.min(t,.99)),b=along(o,d,Math.min(t,.99)+.01),dl=(b[1]-a[1])*R2;return Math.atan2(Math.sin(dl)*Math.cos(b[0]*R2),Math.cos(a[0]*R2)*Math.sin(b[0]*R2)-Math.sin(a[0]*R2)*Math.cos(b[0]*R2)*Math.cos(dl))/R2}
function state(f){const x=disruption(f),late=x&&x.late||0,dep=f.dep+late*6e4,arr=f.arr+late*6e4;
 if(x&&x.cancel)return{k:'cx',t:'Cancelled',dep:f.dep,arr:f.arr,p:0,why:x};
 if(now>=arr)return{k:'done',t:'Landed',dep,arr,p:1};if(now>=dep)return{k:'air',t:'In the air',dep,arr,p:(now-dep)/(arr-dep)};
 return{k:'ground',t:now>=dep-40*6e4?'Boarding':late?'Delayed':'On the ground',dep,arr,p:0}}
const key=f=>f.no+'|'+f.o+'|'+f.d+'|'+f.dep;
function gather(){now=Date.now();const out=[],today=Math.floor(now/DAYMS)*DAYMS;
 Object.keys(A).forEach(o=>(nbrs[o]||[]).forEach(d=>{for(let k=-2;k<=1;k++)legFlights(o,d,today+k*DAYMS).forEach(f=>{const late=(disruption(f)||{}).late||0;if(now>=f.dep-2*HR&&now<f.arr+late*6e4+2*HR)out.push(f)})}));
 return out.sort((a,b)=>a.dep-b.dep)}
function icon(f,s,x){const air=s.k==='air',turn=air?heading(f.o,f.d,s.p):x?x.h:45,z=!air&&map.getZoom()>=15?34:24;return L.divIcon({className:'pl '+s.k+(sel&&key(sel)===key(f)?' on':''),iconSize:[z,z],html:`<svg viewBox="0 0 24 24" width="${z}" height="${z}" style="transform:rotate(${turn}deg)"><path d="M12 2c.9 0 1.5 1 1.5 2.5V9l8 5v2l-8-2.5V19l2 1.5V22L12 21l-3.500 1v-1.500l2-1.5v-5.500l-8 2.500v-2l8-5V4.500C10.500 3 11.100 2 12 2z"/></svg>`})}
const NEAR=12,STANDS={};
const served=Object.keys(A).filter(c=>(nbrs[c]||[]).length);
const here=(f,s)=>s.k==='done'?f.d:f.o;
function bearing(a,b){return Math.atan2((b[1]-a[1])*Math.cos(a[0]*R2),b[0]-a[0])/R2}
function spare(c){const out=[];for(let i=0;i<60;i++)out.push({p:[A[c][2]+.0012*(Math.floor(i/12)-2),A[c][3]+.0011*(i%12-6)/Math.cos(A[c][2]*R2)],h:0,n:'',kind:'approx'});return out}
function parse(j,c){const all=[];(j.elements||[]).forEach(e=>{const t=e.tags||{},g=e.geometry;let p,h=h32(c+e.id)%360;
  if(g&&g.length>1){const z=g[g.length-1],y=g[g.length-2];if(t.aeroway==='parking_position'){p=[z.lat,z.lon];h=bearing([y.lat,y.lon],p)}else p=[g.reduce((x,q)=>x+q.lat,0)/g.length,g.reduce((x,q)=>x+q.lon,0)/g.length]}
  else if(e.lat!=null)p=[e.lat,e.lon];else return;
  all.push({p,h,n:t.ref||t.name||'',kind:t.aeroway})});
 const rank={parking_position:0,gate:1,hangar:2};all.sort((a,b)=>rank[a.kind]-rank[b.kind]);
 const out=[];all.forEach(x=>{if(!out.some(y=>Math.abs(y.p[0]-x.p[0])<.0004&&Math.abs(y.p[1]-x.p[1])<.0006))out.push(x)});return out}
function loadStands(c){if(STANDS[c])return STANDS[c].job;const box=STANDS[c]={list:null,job:null};
 box.job=(async()=>{try{const k='sv_stands_'+c;let list=JSON.parse(sessionStorage.getItem(k)||'null');
   if(!list){const q_=`[out:json][timeout:20];(nwr["aeroway"~"^(parking_position|gate|hangar)$"](around:4500,${A[c][2]},${A[c][3]}););out tags geom;`;
    const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:q_}),signal:AbortSignal.timeout(20000)});if(!r.ok)throw 0;list=parse(await r.json(),c);try{sessionStorage.setItem(k,JSON.stringify(list))}catch(e){}}
   box.list=list.length?list:spare(c)}catch(e){box.list=spare(c);setTimeout(()=>{delete STANDS[c]},60000)}})();return box.job}
function standOf(f,s){const c=here(f,s),box=STANDS[c];if(!box||!box.list)return null;
 const at=list.filter(x=>{const t=state(x);return(t.k==='ground'||t.k==='done')&&here(x,t)===c}).sort((a,b)=>key(a)<key(b)?-1:1),used=new Set();
 const gates=box.list.filter(x=>x.kind!=='hangar'),n=gates.length||box.list.length,from=gates.length?gates:box.list;
 for(const x of at){let i=h32(x.no+c)%n,k=0;while(used.has(i)&&k<n){i=(i+1)%n;k++}used.add(i);if(key(x)===key(f))return from[i]}return null}
function place(f,s){if(s.k==='air')return along(f.o,f.d,s.p);const x=standOf(f,s),c=here(f,s);return x?x.p:[A[c][2],A[c][3]]}
function airports(){ports.clearLayers();const near=map.getZoom()>=NEAR;served.forEach(c=>{if(near)return;
 L.circleMarker([A[c][2],A[c][3]],{radius:4,color:'#fff',weight:1.5,fillColor:'#5B0E16',fillOpacity:1}).bindTooltip(label(c)).on('click',()=>map.setView([A[c][2],A[c][3]],15)).addTo(ports)})}
function moved(){airports();if(map.getZoom()>=NEAR){const b=map.getBounds().pad(.5);served.filter(c=>b.contains([A[c][2],A[c][3]])&&!(STANDS[c]&&STANDS[c].list)).slice(0,3).forEach(c=>loadStands(c).then(draw))}draw()}
function draw(){layer.clearLayers();const term=$('#tfind').value.replace(/\s+/g,'').toUpperCase(),want=$('#tshow').value;
 const shown=list.map(f=>({f,s:state(f)})).filter(({f,s})=>{if(term&&!(f.no.replace(' ','').includes(term)||f.o===term||f.d===term||cityOf(f.o).toUpperCase().includes(term)||cityOf(f.d).toUpperCase().includes(term)))return false;return want==='all'||s.k===want});
 const near=map.getZoom()>=NEAR;shown.forEach(({f,s})=>{if(s.k==='cx')return;const x=s.k==='air'?null:standOf(f,s);if(s.k!=='air'&&(!near||!x))return;const m=L.marker(place(f,s),{icon:icon(f,s,x),title:f.no+' '+f.o+' '+f.d,zIndexOffset:s.k==='air'?500:0}).on('click',()=>pick(f)).addTo(layer);if(x&&map.getZoom()>=15)m.bindTooltip(f.no+(x.n?' · '+x.n:''),{permanent:true,direction:'bottom',className:'stand',offset:[0,10]})});
 const rank={air:0,ground:1,done:2,cx:3};
 $('#tcount').textContent=shown.filter(x=>x.s.k==='air').length;
 $('#tlist').innerHTML=shown.sort((a,b)=>rank[a.s.k]-rank[b.s.k]||a.s.dep-b.s.dep).slice(0,150).map(({f,s})=>`<li><button type="button" data-k="${key(f)}" class="${sel&&key(sel)===key(f)?'on':''}"><b>${f.no}</b> <span>${esc(cityOf(f.o))}</span> – <span>${esc(cityOf(f.d))}</span> <small class="s-${s.k}">${s.t}</small></button></li>`).join('')||'<li class="fine">No flights match.</li>';
 $('#tlist').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pick(list.find(f=>key(f)===b.dataset.k)));
 detail()}
function history(f){const today=localParts(now,f.o).day,rows=[];
 for(let k=0;k>=-14&&rows.length<10;k--){legFlights(f.o,f.d,today+k*DAYMS).filter(x=>x.no===f.no).forEach(x=>{const s=state(x);if(s.k!=='done'&&s.k!=='cx')return;
   const day=new Date(today+k*DAYMS).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
   rows.push(`<tr><td>${day}</td><td>${localParts(s.dep,x.o).hm}</td><td>${localParts(s.arr,x.d).hm}</td><td class="s-${s.k}">${s.t}</td></tr>`)})}
 return rows.length?`<div class="scroll"><table class="board"><thead><tr><th>Date</th><th>Departed</th><th>Arrived</th><th>Status</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`:'<p class="fine">No earlier flights in the last two weeks.</p>'}
function detail(){const box=$('#tinfo');path.clearLayers();if(!sel){box.hidden=true;return}const f=sel,s=state(f),p=s.p,km_=km(f.o,f.d);
 if(s.k!=='cx'){if(p>0)L.polyline(line(f.o,f.d,0,p),{color:'#5B0E16',weight:3}).addTo(path);if(p<1)L.polyline(line(f.o,f.d,p,1),{color:'#5B0E16',weight:2,dashArray:'6 8'}).addTo(path);
   [f.o,f.d].forEach(c=>L.circleMarker([A[c][2],A[c][3]],{radius:5,color:'#5B0E16',fillOpacity:1}).bindTooltip(cityOf(c)).addTo(path))}
 const air=s.k==='air',alt=air?Math.round(Math.min(1,p*7,(1-p)*7)*11000/100)*100:0,spd=air?Math.round(km_/((s.arr-s.dep)/HR)*(.55+.45*Math.min(1,p*7,(1-p)*7))):0;
 box.hidden=false;box.innerHTML=`<button type="button" class="x" id="tclose" aria-label="Close">×</button><h2>${f.no}</h2><p><span>${esc(label(f.o))}</span> – <span>${esc(label(f.d))}</span></p><p><b class="s-${s.k}">${s.t}</b> <span class="fine">${esc(AC[f.ac].name)}</span></p>
 <div class="prog"><i style="width:${Math.round(p*100)}%"></i></div>
 <dl><div><dt>Departure</dt><dd>${localParts(s.dep,f.o).hm}</dd></div><div><dt>Arrival</dt><dd>${localParts(s.arr,f.d).hm}</dd></div><div><dt>Altitude</dt><dd>${alt.toLocaleString('en-GB')} m</dd></div><div><dt>Speed</dt><dd>${spd} km/h</dd></div>${!air&&s.k!=='cx'&&standOf(f,s)&&standOf(f,s).n?`<div><dt>Stand</dt><dd>${esc(standOf(f,s).n)}</dd></div>`:''}</dl>
 <h3>Past flights</h3>${history(f)}`;
 $('#tclose').onclick=()=>{sel=null;draw()}}
async function pick(f){if(!f)return;sel=f;const s=state(f);if(s.k==='air')map.panTo(place(f,s));else if(s.k!=='cx'){await loadStands(here(f,s));if(sel!==f)return;map.setView(place(f,s),16)}draw()}
async function refresh(){await READY;list=gather();await loadWeather([...new Set(list.flatMap(f=>[f.o,f.d]))]).catch(()=>{});list=gather();if(sel)sel=list.find(f=>key(f)===key(sel))||sel;draw()}
$('#tfind').oninput=draw;$('#tshow').onchange=draw;map.on('moveend',moved);airports();
(async()=>{await refresh();const w=(q.get('flight')||'').replace(/\s+/g,'').toUpperCase();if(w){let m=list.filter(f=>f.no.replace(' ','')===w);if(!m.length){const today=Math.floor(Date.now()/DAYMS)*DAYMS;Object.keys(A).forEach(o=>(nbrs[o]||[]).forEach(d=>{for(let k=-1;k<8;k++)legFlights(o,d,today+k*DAYMS).forEach(f=>{if(f.no.replace(' ','')===w)m.push(f)})}));m.sort((a,b)=>(a.arr<Date.now())-(b.arr<Date.now())||a.dep-b.dep);if(m.length){list.push(m[0]);m=[m[0]]}}pick(m.find(f=>state(f).k==='air')||m[0])}setInterval(refresh,15000)})();
})();