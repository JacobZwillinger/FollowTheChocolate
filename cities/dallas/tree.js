// Made by scripts/build_cities.py. Do not edit. Amounts in thousands of dollars.
const COSTS = {"pay":["Salaries","Regular pay for city employees."],"ot":["Overtime","Extra hours worked beyond a normal schedule."],"ben":["Benefits","Health insurance, retirement, payroll taxes and other benefits."],"add":["Extra pay","Holiday, night, weekend and other added pay."],"con":["Contracts","Work the city hires outside companies and groups to do."],"svc":["Other services and fees","Day-to-day services and charges, such as repairs, software, training and travel."],"gua":["Security guards","Security services for city buildings."],"sub":["Grants and payments","Money paid out to people, health providers, schools, nonprofits and other groups."],"trn":["Transfers","Money moved to another city fund."],"sup":["Supplies","Things that get used up, such as fuel, uniforms, food and medical supplies."],"uti":["Energy, phones and rent","Utility bills, phone service and rented buildings."],"equ":["Buying equipment","Vehicles, computers, furniture and machinery paid for from the yearly budget."],"ren":["Renting equipment","Leased vehicles, copiers and other machinery."],"dbt":["Debt","Payments on borrowed money."],"oth":["Other","Small adjustments and costs that do not fit elsewhere."],"cap":["Building and equipment","Construction, land, vehicles and other long-lasting purchases."],"run":["Running it","Day-to-day costs: staff, supplies, contracts and benefits."],"int":["Interest","Interest on money borrowed for this service."],"pen":["Pensions","Payments into retirement funds for city workers."]};
const CITY = {"name":"Dallas","slug":"dallas","pop":1329491,"revenue":[]};
const TREE = 
{"i":"everything","n":"Everything","d":"Everything in Dallas’s spending for fiscal year 2024.","v":5473466,"k":[
{"i":"ops","k":[
{"i":"f01","n":"Airports","v":1470730,"c":[["run",0,864390],["cap",0,606340]],"o":"Airports"},
{"i":"f44","n":"Streets","v":321486,"c":[["run",0,165972],["cap",0,155514]],"o":"Streets"},
{"i":"f60","n":"Parking","v":564,"o":"Parking"}],"n":"Streets, transit and airports","v":1792780},
{"i":"safety","k":[
{"i":"f62","n":"Police","v":672300,"c":[["run",0,653648],["cap",0,18652]],"o":"Police"},
{"i":"f24","n":"Fire","v":444810,"c":[["run",0,427893],["cap",0,16917]],"o":"Fire"},
{"i":"f66","n":"Inspections and permits","v":78874,"c":[["run",0,72996],["cap",0,5878]],"o":"Inspections and permits"},
{"i":"f25","n":"Courts and legal","v":44346,"c":[["run",0,43760],["cap",0,586]],"o":"Courts and legal"},
{"i":"f04","n":"Jails","v":5472,"c":[["run",0,5463],["cap",0,9]],"o":"Jails"}],"n":"Public safety","v":1245802},
{"i":"util","k":[
{"i":"f91","n":"Water","v":519749,"c":[["run",0,277040],["cap",0,172784],["int",0,69925]],"o":"Water"},
{"i":"f80","n":"Sewers","v":370155,"c":[["run",0,232335],["cap",0,137820]],"o":"Sewers"},
{"i":"f81","n":"Trash and recycling","v":124866,"c":[["run",0,107359],["cap",0,17507]],"o":"Trash and recycling"}],"n":"Water, power and trash","v":1014770},
{"i":"debt","k":[
{"i":"fdebt","n":"Interest on city debt","v":416214,"o":"Interest on city debt"}],"n":"Debt payments","v":416214},
{"i":"transfer","k":[
{"i":"f89","n":"Not sorted by the Census Bureau","v":330148,"c":[["run",0,183719],["cap",0,131526],["trn",0,14903]],"o":"Not sorted by the Census Bureau"}],"n":"Everything else","v":330148},
{"i":"parks","k":[
{"i":"f61","n":"Parks and recreation","v":298522,"c":[["run",0,247139],["cap",0,51383]],"o":"Parks and recreation"},
{"i":"f59","n":"Natural resources","v":29523,"c":[["cap",0,22491],["run",0,7032]],"o":"Natural resources"}],"n":"Parks and culture","v":328045},
{"i":"gov","k":[
{"i":"f31","n":"Public buildings","v":56008,"c":[["run",0,32084],["cap",0,23924]],"o":"Public buildings"},
{"i":"f29","n":"Mayor, council and central staff","v":46550,"c":[["run",0,46422],["cap",0,128]],"o":"Mayor, council and central staff"},
{"i":"f23","n":"Finance and taxes","v":37382,"c":[["run",0,33227],["cap",0,4155]],"o":"Finance and taxes"}],"n":"Running the government","v":139940},
{"i":"econ","k":[
{"i":"f50","n":"Housing and community development","v":74048,"c":[["run",0,55342],["cap",0,18706]],"o":"Housing and community development"},
{"i":"f03","n":"City-run markets and venues","v":2153,"c":[["run",0,1882],["cap",0,271]],"o":"City-run markets and venues"}],"n":"Housing and development","v":76201},
{"i":"human","k":[
{"i":"f32","n":"Public health","v":38477,"c":[["run",0,37944],["cap",0,533]],"o":"Public health"},
{"i":"f79","n":"Social services","v":28813,"c":[["run",0,28219],["cap",0,594]],"o":"Social services"}],"n":"Health and human services","v":67290},
{"i":"edu","k":[
{"i":"f52","n":"Libraries","v":62276,"c":[["run",0,35466],["cap",0,26810]],"o":"Libraries"}],"n":"Schools and libraries","v":62276}],"link":"Where this number comes from","years":[],"plan":[],"yearnote":"Amounts are not adjusted for inflation."};
