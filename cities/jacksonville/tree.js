// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Jacksonville","slug":"jacksonville","pop":1017689,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Jacksonville’s spending for fiscal year 2024.","v":5802284,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":1431500,"c":[["run",0,1131676],["cap",0,235504],["int",0,64320]],"o":"Electricity"},
{"i":"f91","n":"Water","v":581126,"c":[["cap",0,456057],["run",0,80114],["int",0,44955]],"o":"Water"},
{"i":"f80","n":"Sewers","v":174633,"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":133745,"o":"Trash and recycling"}],"n":"Water, power and trash","v":2321004},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":929660,"c":[["run",0,929286],["cap",0,374]],"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":27631,"c":[["run",0,27179],["cap",0,452]],"o":"Mayor, council and central staff"}],"n":"Running the government","v":957291},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":571816,"c":[["run",0,567757],["cap",0,4059]],"o":"Police"},
{"i":"f24","n":"Fire","v":272968,"c":[["run",0,244925],["cap",0,28043]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":52345,"c":[["run",0,51576],["cap",0,769]],"o":"Courts and legal"},
{"i":"f66","n":"Inspections and permits","v":16898,"c":[["run",0,16886],["cap",0,12]],"o":"Inspections and permits"},
{"i":"f04","n":"Jails","v":1132,"o":"Jails"}],"n":"Public safety","v":915159},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":569384,"c":[["cap",0,286607],["run",0,282777]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":569384},
{"i":"ops","k":[
{"i":"f94","n":"Public transit","v":206475,"o":"Public transit"},
{"i":"f01","n":"Airports","v":199156,"c":[["cap",0,125378],["run",0,73778]],"o":"Airports"},
{"i":"f44","n":"Streets","v":74259,"c":[["run",0,59658],["cap",0,14601]],"o":"Streets"},
{"i":"f87","n":"Port","v":28588,"c":[["run",0,28036],["cap",0,552]],"o":"Port"},
{"i":"f60","n":"Parking","v":4123,"o":"Parking"}],"n":"Streets, transit and airports","v":512601},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":167378,"c":[["run",0,140929],["cap",0,26449]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":75335,"c":[["run",0,67634],["cap",0,7701]],"o":"Natural resources"}],"n":"Parks and culture","v":242713},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":137050,"c":[["run",0,136911],["cap",0,139]],"o":"Public health"},
{"i":"f79","n":"Social services","v":4455,"o":"Social services"}],"n":"Health and human services","v":141505},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":67890,"o":"Interest on city debt"}],"n":"Debt payments","v":67890},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":40464,"c":[["run",0,34372],["cap",0,6092]],"o":"Libraries"}],"n":"Schools and libraries","v":40464},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":34273,"c":[["run",0,34264],["cap",0,9]],"o":"Housing and community development"}],"n":"Housing and development","v":34273}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
