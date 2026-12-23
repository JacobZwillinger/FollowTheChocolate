// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Seattle","slug":"seattle","pop":784777,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Seattle’s spending for fiscal year 2024.","v":5702260,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":1357800,"c":[["run",0,893800],["cap",0,344900],["int",0,119100]],"o":"Electricity"},
{"i":"f80","n":"Sewers","v":326593,"c":[["cap",0,170837],["run",0,155756]],"o":"Sewers"},
{"i":"f91","n":"Water","v":257572,"c":[["run",0,148572],["cap",0,78178],["int",0,30822]],"o":"Water"},
{"i":"f81","n":"Trash and recycling","v":182289,"c":[["run",0,176670],["cap",0,5619]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":2124254},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":366586,"c":[["run",0,365566],["cap",0,1020]],"o":"Police"},
{"i":"f24","n":"Fire","v":306166,"c":[["run",0,306083],["cap",0,83]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":111457,"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":102407,"c":[["run",0,102261],["cap",0,146]],"o":"Courts and legal"}],"n":"Public safety","v":886616},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":687443,"c":[["run",0,423298],["trn",0,219826],["cap",0,44319]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":687443},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":540446,"c":[["run",0,294494],["cap",0,245952]],"o":"Streets"},
{"i":"f60","n":"Parking","v":15958,"o":"Parking"}],"n":"Streets, transit and airports","v":556404},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":480160,"c":[["run",0,346200],["cap",0,133960]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":17289,"o":"Natural resources"}],"n":"Parks and culture","v":497449},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":263883,"c":[["run",0,261944],["cap",0,1939]],"o":"Housing and community development"}],"n":"Housing and development","v":263883},
{"i":"edu","k":[
{"i":"f12","n":"Public schools","v":127664,"c":[["run",0,127535],["cap",0,129]],"o":"Public schools"},
{"i":"f52","n":"Libraries","v":103212,"c":[["run",0,98158],["cap",0,5054]],"o":"Libraries"}],"n":"Schools and libraries","v":230876},
{"i":"human","k":[
{"i":"f79","n":"Social services","v":204951,"o":"Social services"},
{"i":"f32","n":"Public health","v":22866,"c":[["run",0,22114],["cap",0,752]],"o":"Public health"}],"n":"Health and human services","v":227817},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":122461,"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":17399,"o":"Finance and taxes"}],"n":"Running the government","v":139860},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":87658,"o":"Interest on city debt"}],"n":"Debt payments","v":87658}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
