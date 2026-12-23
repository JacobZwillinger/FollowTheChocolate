// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"San Diego","slug":"san-diego","pop":1406106,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in San Diego’s spending for fiscal year 2024.","v":7042352,"k":[
{"i":"util","k":[
{"i":"f91","n":"Water","v":1062415,"c":[["run",0,521463],["cap",0,488097],["int",0,52855]],"o":"Water"},
{"i":"f80","n":"Sewers","v":644916,"c":[["run",0,326015],["cap",0,318901]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":175830,"c":[["run",0,173384],["cap",0,2446]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":1883161},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":677921,"c":[["run",0,631270],["cap",0,46651]],"o":"Police"},
{"i":"f24","n":"Fire","v":372339,"c":[["run",0,359058],["cap",0,13281]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":123317,"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":81781,"o":"Courts and legal"}],"n":"Public safety","v":1255358},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":742935,"c":[["run",0,722231],["cap",0,20704]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":2245,"o":"City-run markets and venues"}],"n":"Housing and development","v":745180},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":730299,"c":[["run",0,505006],["cap",0,225293]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":3472,"o":"Natural resources"}],"n":"Parks and culture","v":733771},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":704427,"c":[["cap",0,358263],["run",0,340735],["trn",0,5429]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":704427},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":640493,"c":[["cap",0,376684],["run",0,263809]],"o":"Streets"},
{"i":"f94","n":"Public transit","v":45132,"o":"Public transit"},
{"i":"f01","n":"Airports","v":8757,"c":[["run",0,7021],["cap",0,1736]],"o":"Airports"},
{"i":"f60","n":"Parking","v":3551,"o":"Parking"}],"n":"Streets, transit and airports","v":697933},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":480524,"c":[["run",0,480005],["cap",0,519]],"o":"Mayor, council and central staff"},
{"i":"f31","n":"Public buildings","v":108747,"o":"Public buildings"},
{"i":"f23","n":"Finance and taxes","v":63327,"c":[["run",0,63290],["cap",0,37]],"o":"Finance and taxes"}],"n":"Running the government","v":652598},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":155099,"o":"Interest on city debt"}],"n":"Debt payments","v":155099},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":129326,"c":[["run",0,129205],["cap",0,121]],"o":"Public health"}],"n":"Health and human services","v":129326},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":85499,"c":[["run",0,70449],["cap",0,15050]],"o":"Libraries"}],"n":"Schools and libraries","v":85499}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
