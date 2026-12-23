// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Los Angeles","slug":"los-angeles","pop":3869089,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Los Angeles’s spending for fiscal year 2024.","v":22622596,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":3092190,"c":[["run",0,2683017],["int",0,408392],["cap",0,781]],"o":"Electricity"},
{"i":"f80","n":"Sewers","v":1353287,"c":[["cap",0,781938],["run",0,571349]],"o":"Sewers"},
{"i":"f91","n":"Water","v":1214532,"c":[["run",0,976403],["int",0,236551],["cap",0,1578]],"o":"Water"},
{"i":"f81","n":"Trash and recycling","v":669900,"o":"Trash and recycling"}],"n":"Water, power and trash","v":6329909},
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":2910311,"c":[["cap",0,1903298],["run",0,1007013]],"o":"Airports"},
{"i":"f44","n":"Streets","v":1312017,"c":[["run",0,970852],["cap",0,341165]],"o":"Streets"},
{"i":"f94","n":"Public transit","v":457426,"o":"Public transit"},
{"i":"f87","n":"Port","v":293534,"o":"Port"},
{"i":"f60","n":"Parking","v":41251,"c":[["run",0,36437],["cap",0,4814]],"o":"Parking"}],"n":"Streets, transit and airports","v":5014539},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":3393963,"c":[["run",0,3260624],["cap",0,133339]],"o":"Police"},
{"i":"f24","n":"Fire","v":881347,"c":[["run",0,846784],["cap",0,34563]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":344435,"c":[["run",0,339922],["cap",0,4513]],"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":222578,"c":[["run",0,221837],["cap",0,741]],"o":"Courts and legal"}],"n":"Public safety","v":4842323},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":1833572,"c":[["run",0,1749121],["cap",0,84451]],"o":"Housing and community development"}],"n":"Housing and development","v":1833572},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":852056,"c":[["run",0,851093],["cap",0,963]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":634861,"c":[["run",0,543249],["cap",0,91612]],"o":"Finance and taxes"}],"n":"Running the government","v":1486917},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":899681,"c":[["run",0,652643],["cap",0,247038]],"o":"Parks and recreation"}],"n":"Parks and culture","v":899681},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":761287,"c":[["trn",0,376711],["run",0,202750],["cap",0,181826]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":761287},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":565945,"c":[["run",0,518277],["cap",0,47668]],"o":"Public health"},
{"i":"f79","n":"Social services","v":43566,"o":"Social services"}],"n":"Health and human services","v":609511},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":561018,"o":"Interest on city debt"}],"n":"Debt payments","v":561018},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":283839,"c":[["run",0,261052],["cap",0,22787]],"o":"Libraries"}],"n":"Schools and libraries","v":283839}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
