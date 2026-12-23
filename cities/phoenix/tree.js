// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Phoenix","slug":"phoenix","pop":1665481,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Phoenix’s spending for fiscal year 2024.","v":4391552,"k":[
{"i":"safety","k":[
{"i":"f62","n":"Police","v":709524,"c":[["run",0,652031],["cap",0,57493]],"o":"Police"},
{"i":"f24","n":"Fire","v":442999,"c":[["run",0,396649],["cap",0,46350]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":66028,"c":[["run",0,65800],["cap",0,228]],"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":59914,"c":[["run",0,59008],["cap",0,906]],"o":"Courts and legal"}],"n":"Public safety","v":1278465},
{"i":"ops","k":[
{"i":"f94","n":"Public transit","v":561621,"c":[["run",0,308125],["cap",0,253496]],"o":"Public transit"},
{"i":"f01","n":"Airports","v":371755,"c":[["run",0,304395],["cap",0,67360]],"o":"Airports"},
{"i":"f44","n":"Streets","v":263626,"c":[["run",0,157933],["cap",0,105693]],"o":"Streets"},
{"i":"f60","n":"Parking","v":2432,"c":[["run",0,2422],["cap",0,10]],"o":"Parking"}],"n":"Streets, transit and airports","v":1199434},
{"i":"util","k":[
{"i":"f91","n":"Water","v":342218,"c":[["run",0,284877],["int",0,57242],["cap",0,99]],"o":"Water"},
{"i":"f81","n":"Trash and recycling","v":163814,"c":[["run",0,154663],["cap",0,9151]],"o":"Trash and recycling"},
{"i":"f80","n":"Sewers","v":128125,"c":[["run",0,102270],["cap",0,25855]],"o":"Sewers"}],"n":"Water, power and trash","v":634157},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":369534,"c":[["run",0,343227],["cap",0,26307]],"o":"Housing and community development"}],"n":"Housing and development","v":369534},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":305050,"c":[["run",0,218248],["cap",0,86802]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":3365,"c":[["run",0,3000],["cap",0,365]],"o":"Natural resources"}],"n":"Parks and culture","v":308415},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":277793,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Interest on city debt"}],"n":"Debt payments","v":277793},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":181505,"c":[["run",0,152071],["cap",0,19005],["trn",0,10429]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":181505},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":41693,"c":[["run",0,36585],["cap",0,5108]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":30869,"c":[["run",0,30927],["cap",0,-58]],"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":16674,"c":[["cap",0,9261],["run",0,7413]],"o":"Public buildings"}],"n":"Running the government","v":89236},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":47895,"c":[["run",0,46563],["cap",0,1332]],"o":"Libraries"},
{"i":"f12","n":"Public schools","v":2954,"c":[["run",0,2759],["cap",0,195]],"o":"Public schools"}],"n":"Schools and libraries","v":50849},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":1777,"c":[["run",0,1623],["cap",0,154]],"o":"Public health"},
{"i":"f79","n":"Social services","v":387,"o":"Social services"}],"n":"Health and human services","v":2164}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
