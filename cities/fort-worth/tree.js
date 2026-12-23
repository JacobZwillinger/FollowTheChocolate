// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Fort Worth","slug":"fort-worth","pop":1028117,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Fort Worth’s spending for fiscal year 2024.","v":2489416,"k":[
{"i":"util","k":[
{"i":"f91","n":"Water","v":514360,"c":[["cap",0,302390],["run",0,182067],["int",0,29903]],"o":"Water"},
{"i":"f80","n":"Sewers","v":362691,"c":[["cap",0,190423],["run",0,172268]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":69396,"c":[["run",0,68304],["cap",0,1092]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":946447},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":455203,"c":[["run",0,441422],["cap",0,13781]],"o":"Police"},
{"i":"f24","n":"Fire","v":200663,"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":26987,"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":22112,"o":"Courts and legal"}],"n":"Public safety","v":704965},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":152437,"c":[["run",0,76270],["cap",0,76167]],"o":"Streets"},
{"i":"f01","n":"Airports","v":37430,"c":[["run",0,30126],["cap",0,7304]],"o":"Airports"},
{"i":"f60","n":"Parking","v":4822,"c":[["run",0,4751],["cap",0,71]],"o":"Parking"}],"n":"Streets, transit and airports","v":194689},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":154572,"c":[["run",0,154446],["cap",0,126]],"o":"Housing and community development"}],"n":"Housing and development","v":154572},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":138822,"c":[["run",0,116015],["cap",0,22807]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":138822},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":94559,"c":[["run",0,85838],["cap",0,8721]],"o":"Parks and recreation"}],"n":"Parks and culture","v":94559},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":53435,"o":"Mayor, council and central staff"},
{"i":"f31","n":"Public buildings","v":19396,"o":"Public buildings"},
{"i":"f23","n":"Finance and taxes","v":15565,"o":"Finance and taxes"}],"n":"Running the government","v":88396},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":80025,"c":[["run",0,78110],["cap",0,1915]],"o":"Public health"}],"n":"Health and human services","v":80025},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":61067,"o":"Interest on city debt"}],"n":"Debt payments","v":61067},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":25874,"o":"Libraries"}],"n":"Schools and libraries","v":25874}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
