// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"San Jose","slug":"san-jose","pop":989814,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in San Jose’s spending for fiscal year 2024.","v":3189625,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":416119,"c":[["run",0,413394],["int",0,2725]],"o":"Electricity"},
{"i":"f80","n":"Sewers","v":197933,"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":191703,"o":"Trash and recycling"},
{"i":"f91","n":"Water","v":59277,"o":"Water"}],"n":"Water, power and trash","v":865032},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":520660,"c":[["run",0,483651],["cap",0,37009]],"o":"Police"},
{"i":"f24","n":"Fire","v":280371,"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":25564,"o":"Inspections and permits"}],"n":"Public safety","v":826595},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":317908,"c":[["cap",0,218613],["run",0,99295]],"o":"Streets"},
{"i":"f01","n":"Airports","v":128574,"o":"Airports"},
{"i":"f60","n":"Parking","v":15445,"o":"Parking"}],"n":"Streets, transit and airports","v":461927},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":321701,"o":"Mayor, council and central staff"}],"n":"Running the government","v":321701},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":283741,"c":[["run",0,200271],["cap",0,83470]],"o":"Housing and community development"}],"n":"Housing and development","v":283741},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":225600,"c":[["run",0,165360],["cap",0,60240]],"o":"Parks and recreation"}],"n":"Parks and culture","v":225600},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":92266,"o":"Interest on city debt"}],"n":"Debt payments","v":92266},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":61813,"o":"Libraries"}],"n":"Schools and libraries","v":61813},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":50950,"c":[["run",0,34054],["cap",0,16896]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":50950}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
