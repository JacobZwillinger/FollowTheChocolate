// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Columbus","slug":"columbus","pop":938396,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Columbus’s spending for fiscal year 2024.","v":2879690,"k":[
{"i":"safety","k":[
{"i":"f62","n":"Police","v":394461,"c":[["run",0,384492],["cap",0,9969]],"o":"Police"},
{"i":"f24","n":"Fire","v":313117,"c":[["run",0,307344],["cap",0,5773]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":66426,"c":[["run",0,66389],["cap",0,37]],"o":"Courts and legal"}],"n":"Public safety","v":774004},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":324038,"c":[["cap",0,191811],["run",0,132227]],"o":"Sewers"},
{"i":"f91","n":"Water","v":275846,"c":[["cap",0,127791],["run",0,113023],["int",0,35032]],"o":"Water"},
{"i":"f92","n":"Electricity","v":92728,"c":[["run",0,83494],["cap",0,8268],["int",0,966]],"o":"Electricity"},
{"i":"f81","n":"Trash and recycling","v":60445,"c":[["run",0,55643],["cap",0,4802]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":753057},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":296580,"c":[["cap",0,172691],["run",0,123889]],"o":"Streets"},
{"i":"f60","n":"Parking","v":21433,"c":[["run",0,13499],["cap",0,7934]],"o":"Parking"}],"n":"Streets, transit and airports","v":318013},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":280843,"c":[["run",0,216769],["cap",0,64074]],"o":"Parks and recreation"}],"n":"Parks and culture","v":280843},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":208252,"c":[["run",0,163810],["cap",0,44442]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":208252},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":126781,"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":58226,"c":[["run",0,57921],["cap",0,305]],"o":"Mayor, council and central staff"},
{"i":"f31","n":"Public buildings","v":20744,"c":[["run",0,20727],["cap",0,17]],"o":"Public buildings"}],"n":"Running the government","v":205751},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":129253,"o":"Interest on city debt"}],"n":"Debt payments","v":129253},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":118897,"c":[["run",0,108867],["cap",0,10030]],"o":"Housing and community development"}],"n":"Housing and development","v":118897},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":75583,"c":[["run",0,75554],["cap",0,29]],"o":"Public health"},
{"i":"f79","n":"Social services","v":5842,"o":"Social services"}],"n":"Health and human services","v":81425},
{"i":"edu","k":[
{"i":"f19","n":"Scholarships","v":10195,"o":"Scholarships"}],"n":"Schools and libraries","v":10195}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
