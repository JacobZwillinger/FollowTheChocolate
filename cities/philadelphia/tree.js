// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Philadelphia","slug":"philadelphia","pop":1574281,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Philadelphia’s spending for fiscal year 2024.","v":13239316,"k":[
{"i":"human","k":[
{"i":"f32","n":"Public health","v":3076584,"c":[["run",0,3070281],["cap",0,6303]],"o":"Public health"},
{"i":"f79","n":"Social services","v":357615,"o":"Social services"}],"n":"Health and human services","v":3434199},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":836415,"c":[["run",0,834838],["cap",0,1577]],"o":"Police"},
{"i":"f25","n":"Courts and legal","v":446804,"o":"Courts and legal"},
{"i":"f24","n":"Fire","v":406047,"c":[["run",0,400740],["cap",0,5307]],"o":"Fire"},
{"i":"f04","n":"Jails","v":252909,"o":"Jails"},
{"i":"f05","n":"Probation and other corrections","v":117542,"o":"Probation and other corrections"},
{"i":"f66","n":"Inspections and permits","v":73940,"o":"Inspections and permits"}],"n":"Public safety","v":2133657},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":1302460,"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":412218,"o":"Mayor, council and central staff"},
{"i":"f31","n":"Public buildings","v":284573,"c":[["run",0,259727],["cap",0,24846]],"o":"Public buildings"}],"n":"Running the government","v":1999251},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":1987757,"c":[["run",0,1269716],["trn",0,674884],["cap",0,43157]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":1987757},
{"i":"util","k":[
{"i":"f93","n":"Natural gas","v":671357,"c":[["run",0,482241],["cap",0,150225],["int",0,38891]],"o":"Natural gas"},
{"i":"f91","n":"Water","v":563550,"c":[["cap",0,289112],["run",0,167634],["int",0,106804]],"o":"Water"},
{"i":"f80","n":"Sewers","v":405236,"c":[["run",0,358286],["cap",0,46950]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":233602,"o":"Trash and recycling"}],"n":"Water, power and trash","v":1873745},
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":458216,"c":[["run",0,282194],["cap",0,176022]],"o":"Airports"},
{"i":"f44","n":"Streets","v":291945,"c":[["run",0,275118],["cap",0,16827]],"o":"Streets"},
{"i":"f94","n":"Public transit","v":501,"o":"Public transit"}],"n":"Streets, transit and airports","v":750662},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":628342,"o":"Housing and community development"}],"n":"Housing and development","v":628342},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":244657,"o":"Interest on city debt"}],"n":"Debt payments","v":244657},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":127475,"c":[["run",0,99973],["cap",0,27502]],"o":"Parks and recreation"}],"n":"Parks and culture","v":127475},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":59571,"o":"Libraries"}],"n":"Schools and libraries","v":59571}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
