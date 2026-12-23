// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Chicago","slug":"chicago","pop":2731585,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Chicago’s spending for fiscal year 2024.","v":15522760,"k":[
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":4464522,"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":90784,"o":"Public buildings"},
{"i":"f29","n":"Mayor, council and central staff","v":72516,"o":"Mayor, council and central staff"}],"n":"Running the government","v":4627822},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":2238483,"o":"Police"},
{"i":"f24","n":"Fire","v":697062,"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":42901,"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":30694,"o":"Courts and legal"}],"n":"Public safety","v":3009140},
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":1904737,"c":[["run",0,1211614],["cap",0,693123]],"o":"Airports"},
{"i":"f44","n":"Streets","v":420667,"o":"Streets"},
{"i":"f60","n":"Parking","v":6500,"o":"Parking"}],"n":"Streets, transit and airports","v":2331904},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":2080692,"c":[["run",0,1425802],["cap",0,654890]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":2080692},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":1304332,"o":"Interest on city debt"}],"n":"Debt payments","v":1304332},
{"i":"util","k":[
{"i":"f91","n":"Water","v":642643,"c":[["run",0,414208],["cap",0,123539],["int",0,104896]],"o":"Water"},
{"i":"f80","n":"Sewers","v":200381,"c":[["cap",0,102041],["run",0,98340]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":184055,"o":"Trash and recycling"}],"n":"Water, power and trash","v":1027079},
{"i":"human","k":[
{"i":"f79","n":"Social services","v":623796,"o":"Social services"},
{"i":"f32","n":"Public health","v":305157,"o":"Public health"}],"n":"Health and human services","v":928953},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":120931,"o":"Libraries"}],"n":"Schools and libraries","v":120931},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":58537,"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":22312,"o":"Natural resources"}],"n":"Parks and culture","v":80849},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":11058,"o":"Housing and community development"}],"n":"Housing and development","v":11058}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
