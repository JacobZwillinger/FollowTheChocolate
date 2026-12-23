// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Houston","slug":"houston","pop":2397315,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Houston’s spending for fiscal year 2024.","v":6830478,"k":[
{"i":"safety","k":[
{"i":"f24","n":"Fire","v":1198044,"c":[["run",0,1189565],["cap",0,8479]],"o":"Fire"},
{"i":"f62","n":"Police","v":1046949,"c":[["run",0,1012596],["cap",0,34353]],"o":"Police"},
{"i":"f66","n":"Inspections and permits","v":93002,"c":[["run",0,91725],["cap",0,1277]],"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":68582,"c":[["run",0,68552],["cap",0,30]],"o":"Courts and legal"}],"n":"Public safety","v":2406577},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":700357,"c":[["cap",0,401670],["run",0,298687]],"o":"Sewers"},
{"i":"f91","n":"Water","v":416752,"c":[["run",0,247699],["cap",0,169053]],"o":"Water"},
{"i":"f81","n":"Trash and recycling","v":143568,"c":[["run",0,113351],["cap",0,30217]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":1260677},
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":790713,"c":[["cap",0,494302],["run",0,296411]],"o":"Airports"},
{"i":"f44","n":"Streets","v":334575,"c":[["cap",0,194314],["run",0,140261]],"o":"Streets"},
{"i":"f60","n":"Parking","v":11387,"c":[["run",0,10979],["cap",0,408]],"o":"Parking"}],"n":"Streets, transit and airports","v":1136675},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":631476,"o":"Interest on city debt"}],"n":"Debt payments","v":631476},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":418877,"c":[["run",0,414120],["cap",0,4757]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":77491,"c":[["run",0,76405],["cap",0,1086]],"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":53072,"c":[["run",0,50959],["cap",0,2113]],"o":"Public buildings"}],"n":"Running the government","v":549440},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":363047,"c":[["run",0,256920],["cap",0,57410],["trn",0,48717]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":363047},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":174384,"c":[["run",0,171553],["cap",0,2831]],"o":"Public health"}],"n":"Health and human services","v":174384},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":136226,"c":[["run",0,135423],["cap",0,803]],"o":"Housing and community development"}],"n":"Housing and development","v":136226},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":109898,"c":[["run",0,94278],["cap",0,15620]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":392,"c":[["cap",0,215],["run",0,177]],"o":"Natural resources"}],"n":"Parks and culture","v":110290},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":61686,"c":[["run",0,47179],["cap",0,14507]],"o":"Libraries"}],"n":"Schools and libraries","v":61686}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
