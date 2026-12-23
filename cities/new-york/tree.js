// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"New York","slug":"new-york","pop":8584629,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in New York’s spending for fiscal year 2024.","v":154091871,"k":[
{"i":"edu","k":[
{"i":"f12","n":"Public schools","v":39191183,"c":[["run",0,34969732],["cap",0,4221451]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Public schools"},
{"i":"f18","n":"City college","v":1445147,"c":[["run",0,1392648],["cap",0,52499]],"o":"City college"},
{"i":"f52","n":"Libraries","v":630558,"c":[["run",0,356361],["cap",0,274197]],"o":"Libraries"},
{"i":"f19","n":"Scholarships","v":142159,"o":"Scholarships"},
{"i":"f16","n":"College dorms, dining and stores","v":14042,"o":"College dorms, dining and stores"}],"n":"Schools and libraries","v":41423089},
{"i":"human","k":[
{"i":"f36","n":"Public hospitals","v":10801476,"c":[["run",0,10297619],["cap",0,503857]],"o":"Public hospitals"},
{"i":"f79","n":"Social services","v":10682840,"c":[["run",0,10549866],["cap",0,132974]],"o":"Social services"},
{"i":"f32","n":"Public health","v":2415885,"c":[["run",0,2344290],["cap",0,71595]],"o":"Public health"}],"n":"Health and human services","v":23900201},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":22089510,"c":[["run",0,14158702],["trn",0,7930808]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":22089510},
{"i":"ops","k":[
{"i":"f94","n":"Public transit","v":15632699,"c":[["run",0,10911657],["cap",0,4694103],["int",0,26939]],"o":"Public transit"},
{"i":"f44","n":"Streets","v":608596,"c":[["run",0,459036],["cap",0,149560]],"o":"Streets"},
{"i":"f45","n":"Toll roads and bridges","v":548648,"o":"Toll roads and bridges"},
{"i":"f60","n":"Parking","v":77231,"o":"Parking"}],"n":"Streets, transit and airports","v":16867174},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":6596351,"c":[["run",0,6425147],["cap",0,171204]],"o":"Police"},
{"i":"f24","n":"Fire","v":2828492,"c":[["run",0,2711353],["cap",0,117139]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":1552534,"o":"Courts and legal"},
{"i":"f04","n":"Jails","v":1381326,"c":[["run",0,1277574],["cap",0,103752]],"o":"Jails"},
{"i":"f66","n":"Inspections and permits","v":282326,"o":"Inspections and permits"},
{"i":"f05","n":"Probation and other corrections","v":94553,"o":"Probation and other corrections"}],"n":"Public safety","v":12735582},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":9807267,"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":775712,"c":[["cap",0,587679],["run",0,188033]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Public buildings"},
{"i":"f29","n":"Mayor, council and central staff","v":418197,"o":"Mayor, council and central staff"}],"n":"Running the government","v":11001176},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":9145444,"c":[["run",0,6645944],["cap",0,2499500]],"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":47688,"c":[["run",0,37014],["cap",0,10674]],"o":"City-run markets and venues"}],"n":"Housing and development","v":9193132},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":7705462,"o":"Interest on city debt"}],"n":"Debt payments","v":7705462},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":3220058,"c":[["cap",0,2603774],["run",0,616284]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":2190767,"c":[["run",0,1961032],["cap",0,229735]],"o":"Trash and recycling"},
{"i":"f91","n":"Water","v":2166613,"c":[["int",0,1176562],["run",0,592593],["cap",0,397458]],"o":"Water"}],"n":"Water, power and trash","v":7577438},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":1599107,"c":[["run",0,805028],["cap",0,794079]],"o":"Parks and recreation"}],"n":"Parks and culture","v":1599107}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
