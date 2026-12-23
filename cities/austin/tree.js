// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Austin","slug":"austin","pop":1002632,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Austin’s spending for fiscal year 2023.","v":5111094,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":1726064,"c":[["run",0,1404269],["cap",0,253355],["int",0,68440]],"o":"Electricity"},
{"i":"f91","n":"Water","v":373996,"c":[["run",0,178668],["cap",0,117778],["int",0,77550]],"o":"Water"},
{"i":"f80","n":"Sewers","v":250913,"c":[["run",0,150659],["cap",0,100254]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":142517,"c":[["run",0,133868],["cap",0,8649]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":2493490},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":364642,"c":[["run",0,358511],["cap",0,6131]],"o":"Police"},
{"i":"f24","n":"Fire","v":229627,"c":[["run",0,208462],["cap",0,21165]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":83214,"c":[["run",0,82858],["cap",0,356]],"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":54990,"c":[["run",0,54377],["cap",0,613]],"o":"Courts and legal"}],"n":"Public safety","v":732473},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":494518,"c":[["cap",0,318518],["run",0,176000]],"o":"Streets"},
{"i":"f01","n":"Airports","v":194235,"c":[["run",0,146760],["cap",0,47475]],"o":"Airports"},
{"i":"f60","n":"Parking","v":4,"o":"Parking"}],"n":"Streets, transit and airports","v":688757},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":221441,"c":[["run",0,172540],["cap",0,48901]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":127020,"c":[["run",0,90743],["cap",0,36277]],"o":"Natural resources"}],"n":"Parks and culture","v":348461},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":235433,"c":[["run",0,226609],["cap",0,8824]],"o":"Public health"},
{"i":"f79","n":"Social services","v":179,"o":"Social services"}],"n":"Health and human services","v":235612},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":207092,"c":[["run",0,152535],["cap",0,54557]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":207092},
{"i":"gov","k":[
{"i":"f29","n":"Mayor, council and central staff","v":72044,"c":[["run",0,72037],["cap",0,7]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":60751,"o":"Finance and taxes"}],"n":"Running the government","v":132795},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":115770,"o":"Interest on city debt"}],"n":"Debt payments","v":115770},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":93794,"c":[["run",0,63649],["cap",0,30145]],"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":4866,"o":"City-run markets and venues"}],"n":"Housing and development","v":98660},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":57984,"c":[["run",0,49537],["cap",0,8447]],"o":"Libraries"}],"n":"Schools and libraries","v":57984}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
