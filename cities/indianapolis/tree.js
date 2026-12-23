// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Indianapolis","slug":"indianapolis","pop":901116,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Indianapolis’s spending for fiscal year 2024.","v":5967851,"k":[
{"i":"human","k":[
{"i":"f36","n":"Public hospitals","v":2299650,"c":[["run",0,2233988],["cap",0,65662]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Public hospitals"},
{"i":"f32","n":"Public health","v":313034,"c":[["run",0,233444],["cap",0,79590]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Public health"}],"n":"Health and human services","v":2612684},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":269450,"c":[["run",0,264000],["cap",0,5450]],"o":"Police"},
{"i":"f24","n":"Fire","v":239619,"c":[["run",0,233755],["cap",0,5864]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Fire"},
{"i":"f04","n":"Jails","v":195473,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Jails"},
{"i":"f25","n":"Courts and legal","v":184205,"c":[["run",0,183936],["cap",0,269]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Courts and legal"},
{"i":"f05","n":"Probation and other corrections","v":31306,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Probation and other corrections"},
{"i":"f66","n":"Inspections and permits","v":23835,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Inspections and permits"}],"n":"Public safety","v":943888},
{"i":"util","k":[
{"i":"f80","n":"Sewers","v":402615,"c":[["cap",0,250879],["run",0,151736]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Sewers"},
{"i":"f93","n":"Natural gas","v":301987,"c":[["run",0,292872],["cap",0,9115]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Natural gas"},
{"i":"f91","n":"Water","v":150856,"c":[["run",0,131657],["cap",0,19199]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Water"},
{"i":"f81","n":"Trash and recycling","v":78308,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Trash and recycling"}],"n":"Water, power and trash","v":933766},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":198500,"c":[["run",0,129302],["cap",0,69198]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Streets"},
{"i":"f01","n":"Airports","v":192853,"c":[["run",0,110257],["cap",0,82596]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Airports"},
{"i":"f94","n":"Public transit","v":140259,"c":[["run",0,128654],["cap",0,11605]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Public transit"},
{"i":"f60","n":"Parking","v":4809,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Parking"}],"n":"Streets, transit and airports","v":536421},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":291768,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Interest on city debt"}],"n":"Debt payments","v":291768},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":240548,"c":[["run",0,169282],["cap",0,70671],["trn",0,595]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":240548},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":237635,"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Housing and community development"}],"n":"Housing and development","v":237635},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":107141,"c":[["run",0,81199],["cap",0,25942]],"w":"The Census Bureau estimated this figure because the city’s own wasn’t available.","o":"Parks and recreation"}],"n":"Parks and culture","v":107141},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":39500,"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":24500,"o":"Mayor, council and central staff"}],"n":"Running the government","v":64000}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
