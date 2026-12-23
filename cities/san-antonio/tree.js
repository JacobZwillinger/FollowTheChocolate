// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"San Antonio","slug":"san-antonio","pop":1548422,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in San Antonio’s spending for fiscal year 2024.","v":7354047,"k":[
{"i":"util","k":[
{"i":"f92","n":"Electricity","v":2677229,"c":[["run",0,1496683],["cap",0,892718],["int",0,287828]],"o":"Electricity"},
{"i":"f91","n":"Water","v":708351,"c":[["cap",0,356749],["run",0,274856],["int",0,76746]],"o":"Water"},
{"i":"f93","n":"Natural gas","v":656432,"c":[["run",0,498894],["cap",0,157538]],"o":"Natural gas"},
{"i":"f80","n":"Sewers","v":374715,"c":[["cap",0,214954],["run",0,159761]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":160784,"c":[["run",0,156323],["cap",0,4461]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":4577511},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":535536,"c":[["run",0,530069],["cap",0,5467]],"o":"Police"},
{"i":"f24","n":"Fire","v":359045,"c":[["run",0,356813],["cap",0,2232]],"o":"Fire"},
{"i":"f25","n":"Courts and legal","v":30400,"c":[["run",0,29931],["cap",0,469]],"o":"Courts and legal"},
{"i":"f66","n":"Inspections and permits","v":15010,"c":[["run",0,14860],["cap",0,150]],"o":"Inspections and permits"}],"n":"Public safety","v":939991},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":363154,"c":[["run",0,231645],["cap",0,130340],["trn",0,1169]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":363154},
{"i":"ops","k":[
{"i":"f44","n":"Streets","v":208950,"c":[["run",0,183504],["cap",0,25446]],"o":"Streets"},
{"i":"f01","n":"Airports","v":140407,"c":[["run",0,86161],["cap",0,54246]],"o":"Airports"},
{"i":"f60","n":"Parking","v":7626,"c":[["run",0,7607],["cap",0,19]],"o":"Parking"}],"n":"Streets, transit and airports","v":356983},
{"i":"human","k":[
{"i":"f79","n":"Social services","v":198580,"c":[["run",0,197745],["cap",0,835]],"o":"Social services"},
{"i":"f32","n":"Public health","v":96126,"c":[["run",0,94785],["cap",0,1341]],"o":"Public health"}],"n":"Health and human services","v":294706},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":229267,"c":[["run",0,174620],["cap",0,54647]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":2383,"c":[["run",0,2213],["cap",0,170]],"o":"Natural resources"}],"n":"Parks and culture","v":231650},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":205140,"o":"Interest on city debt"}],"n":"Debt payments","v":205140},
{"i":"gov","k":[
{"i":"f23","n":"Finance and taxes","v":75862,"c":[["run",0,58002],["cap",0,17860]],"o":"Finance and taxes"},
{"i":"f29","n":"Mayor, council and central staff","v":51025,"c":[["run",0,50579],["cap",0,446]],"o":"Mayor, council and central staff"},
{"i":"f31","n":"Public buildings","v":32298,"c":[["run",0,25607],["cap",0,6691]],"o":"Public buildings"}],"n":"Running the government","v":159185},
{"i":"edu","k":[
{"i":"f12","n":"Public schools","v":82427,"c":[["run",0,82034],["cap",0,393]],"o":"Public schools"},
{"i":"f52","n":"Libraries","v":47300,"c":[["run",0,45500],["cap",0,1800]],"o":"Libraries"}],"n":"Schools and libraries","v":129727},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":95539,"c":[["run",0,94257],["cap",0,1282]],"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":461,"c":[["run",0,450],["cap",0,11]],"o":"City-run markets and venues"}],"n":"Housing and development","v":96000}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
