// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Denver","slug":"denver","pop":740613,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Denver’s spending for fiscal year 2024.","v":5592514,"k":[
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":1431195,"c":[["cap",0,850373],["run",0,580822]],"o":"Airports"},
{"i":"f44","n":"Streets","v":267332,"c":[["run",0,163439],["cap",0,103893]],"o":"Streets"}],"n":"Streets, transit and airports","v":1698527},
{"i":"util","k":[
{"i":"f91","n":"Water","v":669439,"c":[["cap",0,361547],["run",0,270792],["int",0,37100]],"o":"Water"},
{"i":"f80","n":"Sewers","v":177407,"c":[["run",0,119301],["cap",0,58106]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":16033,"c":[["run",0,15871],["cap",0,162]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":862879},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":324638,"o":"Police"},
{"i":"f04","n":"Jails","v":170738,"o":"Jails"},
{"i":"f24","n":"Fire","v":163602,"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":138218,"o":"Courts and legal"},
{"i":"f66","n":"Inspections and permits","v":8836,"o":"Inspections and permits"}],"n":"Public safety","v":806032},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":520945,"o":"Interest on city debt"}],"n":"Debt payments","v":520945},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":406396,"c":[["run",0,249834],["cap",0,144060],["trn",0,12502]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":406396},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":296487,"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":64195,"c":[["run",0,38030],["cap",0,26165]],"o":"Mayor, council and central staff"}],"n":"Running the government","v":360682},
{"i":"human","k":[
{"i":"f79","n":"Social services","v":212318,"c":[["run",0,211505],["cap",0,813]],"o":"Social services"},
{"i":"f32","n":"Public health","v":123440,"c":[["run",0,120237],["cap",0,3203]],"o":"Public health"}],"n":"Health and human services","v":335758},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":215048,"c":[["run",0,146167],["cap",0,68881]],"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":69159,"o":"City-run markets and venues"}],"n":"Housing and development","v":284207},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":242062,"c":[["run",0,208238],["cap",0,33824]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":18097,"c":[["cap",0,11978],["run",0,6119]],"o":"Natural resources"}],"n":"Parks and culture","v":260159},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":56929,"o":"Libraries"}],"n":"Schools and libraries","v":56929}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
