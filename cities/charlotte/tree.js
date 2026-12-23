// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Charlotte","slug":"charlotte","pop":964784,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Charlotte’s spending for fiscal year 2024.","v":3483052,"k":[
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":772789,"c":[["cap",0,481825],["run",0,290964]],"o":"Airports"},
{"i":"f94","n":"Public transit","v":268088,"c":[["run",0,211889],["cap",0,56199]],"o":"Public transit"},
{"i":"f44","n":"Streets","v":136386,"c":[["cap",0,71503],["run",0,64883]],"o":"Streets"},
{"i":"f60","n":"Parking","v":556,"o":"Parking"}],"n":"Streets, transit and airports","v":1177819},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":446378,"c":[["cap",0,321442],["run",0,124936]],"o":"Sewers"},
{"i":"f91","n":"Water","v":404822,"c":[["cap",0,267888],["run",0,115195],["int",0,21739]],"o":"Water"},
{"i":"f81","n":"Trash and recycling","v":87894,"c":[["run",0,79586],["cap",0,8308]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":939094},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":388589,"c":[["run",0,357279],["cap",0,31310]],"o":"Police"},
{"i":"f24","n":"Fire","v":195184,"c":[["run",0,177735],["cap",0,17449]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":5106,"o":"Courts and legal"}],"n":"Public safety","v":588879},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":214750,"o":"Interest on city debt"}],"n":"Debt payments","v":214750},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":169134,"c":[["run",0,138115],["cap",0,31019]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":10663,"c":[["run",0,7683],["cap",0,2980]],"o":"Natural resources"}],"n":"Parks and culture","v":179797},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":152583,"c":[["run",0,109865],["cap",0,42718]],"o":"Housing and community development"}],"n":"Housing and development","v":152583},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":88134,"c":[["run",0,49410],["cap",0,38724]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":32463,"c":[["run",0,31744],["cap",0,719]],"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":26544,"c":[["cap",0,21811],["run",0,4733]],"o":"Public buildings"}],"n":"Running the government","v":147141},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":82592,"c":[["run",0,69940],["trn",0,11384],["cap",0,1268]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":82592},
{"i":"human","k":[
{"i":"f79","n":"Social services","v":397,"o":"Social services"}],"n":"Health and human services","v":397}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
