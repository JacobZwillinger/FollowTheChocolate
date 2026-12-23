// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"San Francisco","slug":"san-francisco","pop":826079,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in San Francisco’s spending for fiscal year 2024.","v":22060432,"k":[
{"i":"human","k":[
{"i":"f32","n":"Public health","v":3503383,"c":[["run",0,3499821],["cap",0,3562]],"o":"Public health"},
{"i":"f79","n":"Social services","v":1670220,"c":[["run",0,1527973],["cap",0,142247]],"o":"Social services"},
{"i":"f36","n":"Public hospitals","v":1475361,"c":[["run",0,1466783],["cap",0,8578]],"o":"Public hospitals"}],"n":"Health and human services","v":6648964},
{"i":"ops","k":[
{"i":"f94","n":"Public transit","v":2486465,"c":[["run",0,2263857],["cap",0,198464],["int",0,24144]],"o":"Public transit"},
{"i":"f01","n":"Airports","v":1215880,"c":[["run",0,677449],["cap",0,538431]],"o":"Airports"},
{"i":"f44","n":"Streets","v":452974,"c":[["run",0,240396],["cap",0,212578]],"o":"Streets"},
{"i":"f60","n":"Parking","v":217592,"o":"Parking"},
{"i":"f87","n":"Port","v":119351,"o":"Port"}],"n":"Streets, transit and airports","v":4492262},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":3495184,"c":[["run",0,3194925],["cap",0,299727],["trn",0,532]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":3495184},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":1251530,"c":[["cap",0,871699],["run",0,379831]],"o":"Sewers"},
{"i":"f91","n":"Water","v":812289,"c":[["run",0,376028],["cap",0,228113],["int",0,208148]],"o":"Water"},
{"i":"f92","n":"Electricity","v":482902,"c":[["run",0,469441],["int",0,13461]],"o":"Electricity"}],"n":"Water, power and trash","v":2546721},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":866381,"c":[["run",0,859330],["cap",0,7051]],"o":"Police"},
{"i":"f24","n":"Fire","v":479333,"c":[["run",0,478340],["cap",0,993]],"o":"Fire"},
{"i":"f04","n":"Jails","v":299286,"o":"Jails"},
{"i":"f25","n":"Courts and legal","v":212203,"c":[["run",0,210421],["cap",0,1782]],"o":"Courts and legal"},
{"i":"f66","n":"Inspections and permits","v":122115,"o":"Inspections and permits"},
{"i":"f05","n":"Probation and other corrections","v":47057,"o":"Probation and other corrections"}],"n":"Public safety","v":2026375},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":848900,"c":[["run",0,842623],["cap",0,6277]],"o":"Housing and community development"}],"n":"Housing and development","v":848900},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":639841,"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":194124,"o":"Finance and taxes"},
{"i":"f31","n":"Public buildings","v":9253,"o":"Public buildings"}],"n":"Running the government","v":843218},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":549620,"o":"Interest on city debt"}],"n":"Debt payments","v":549620},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":440406,"c":[["run",0,384946],["cap",0,55460]],"o":"Parks and recreation"}],"n":"Parks and culture","v":440406},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":168782,"o":"Libraries"}],"n":"Schools and libraries","v":168782}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
