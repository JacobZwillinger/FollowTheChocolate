// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Nashville","slug":"nashville","pop":721074,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Nashville’s spending for fiscal year 2024.","v":6458837,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":1491071,"c":[["run",0,1236300],["cap",0,212012],["int",0,42759]],"o":"Electricity"},
{"i":"f91","n":"Water","v":286648,"c":[["cap",0,178769],["run",0,107879]],"o":"Water"},
{"i":"f80","n":"Sewers","v":260314,"c":[["cap",0,176520],["run",0,83794]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":49745,"o":"Trash and recycling"}],"n":"Water, power and trash","v":2087778},
{"i":"edu","k":[
{"i":"f12","n":"Public schools","v":1579764,"c":[["run",0,1400097],["cap",0,179667]],"o":"Public schools"},
{"i":"f52","n":"Libraries","v":63059,"c":[["run",0,49081],["cap",0,13978]],"o":"Libraries"}],"n":"Schools and libraries","v":1642823},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":344399,"c":[["run",0,332519],["cap",0,11880]],"o":"Police"},
{"i":"f24","n":"Fire","v":213936,"c":[["run",0,205927],["cap",0,8009]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":116875,"c":[["run",0,109279],["cap",0,7596]],"o":"Courts and legal"},
{"i":"f04","n":"Jails","v":106143,"o":"Jails"},
{"i":"f66","n":"Inspections and permits","v":18059,"o":"Inspections and permits"}],"n":"Public safety","v":799412},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":435120,"c":[["run",0,232514],["cap",0,133624],["trn",0,68982]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":435120},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":165840,"c":[["run",0,165660],["cap",0,180]],"o":"Public health"},
{"i":"f36","n":"Public hospitals","v":157465,"o":"Public hospitals"},
{"i":"f79","n":"Social services","v":84604,"o":"Social services"}],"n":"Health and human services","v":407909},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":262327,"c":[["run",0,183641],["cap",0,78686]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":40513,"c":[["run",0,35325],["cap",0,5188]],"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":9329,"c":[["run",0,9217],["cap",0,112]],"o":"Public buildings"}],"n":"Running the government","v":312169},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":174146,"c":[["cap",0,105363],["run",0,68783]],"o":"Streets"},
{"i":"f94","n":"Public transit","v":126179,"o":"Public transit"},
{"i":"f60","n":"Parking","v":8756,"o":"Parking"}],"n":"Streets, transit and airports","v":309081},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":178777,"o":"Interest on city debt"}],"n":"Debt payments","v":178777},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":170732,"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":3217,"c":[["run",0,3079],["cap",0,138]],"o":"City-run markets and venues"}],"n":"Housing and development","v":173949},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":111492,"c":[["run",0,87776],["cap",0,23716]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":327,"o":"Natural resources"}],"n":"Parks and culture","v":111819}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
