# Industry project menu

Each code selects a Kaggle project. Roles, decisions and measures are proposals. Consult the source catalogue before using the data.

## 1. Sports

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 1A | Team performance | Which clubs had the largest gap between home and away points per match in each Premier League season? | Home points per match minus away points per match | Completed league fixture |
| 1B | Player recruitment | How do median fees for incoming Premier League players under 23 vary by position and transfer window? | Median fee for incoming players under 23 (EUR millions) | Player movement recorded by a club |
| 1C | Injuries and availability | For recorded hamstring injuries, how many games did players typically miss in each league and season? | Median games missed per hamstring injury | Reported spell of player unavailability |
| 1D | Ticket sales | What share of tickets in each seat category sold in the seven days before the match? | Share of tickets sold one to seven days before kick-off (%) | Ticket sales transaction |
| 1E | Fan engagement | On the latest snapshot of Cristiano Ronaldo’s channel, how many likes per 1,000 views did short and long videos receive? | Likes per 1,000 views by video format | YouTube video on a snapshot date |

## 2. Retail and e-commerce

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 2A | Sales | How did mean basket value excluding freight vary by purchase month for delivered orders? | Mean merchandise value per delivered order, excluding freight (BRL) | Order item |
| 2B | Pricing and promotions | How do weekly department sales vary across recorded markdown bands within the same store? | Mean weekly department sales by markdown band (currency units) | Department in a store week |
| 2C | Inventory | How often did items close with zero stock under each inventory policy on promotion and regular days? | Share of product days ending with zero stock (%) | Product under one inventory policy on one day |
| 2D | Customer retention | Which first-purchase month cohorts had the highest share of customers ordering again within 90 days? | Customers placing a second order within 90 days of first observed purchase (%) | Invoice line |
| 2E | Returns | Which categories had the highest share of delivered items with a return request within seven days? | Delivered items with a return request within seven days (%) | Order item |

## 3. Banking and finance

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 3A | Lending | How did mortgage denial rates differ by loan purpose and loan type in New York in 2015? | Denials as a share of decided mortgage applications (%) | Mortgage disclosure record |
| 3B | Credit risk | How did next-month default rates differ for cardholders at least two months behind in both August and September? | Next-month default rate by repayment history (%) | Credit card client with six months of history |
| 3C | Fraud detection | Which transaction amount bands had the most labelled fraud cases per 10,000 transactions on each day? | Labelled fraud cases per 10,000 transactions by amount band and day | Card transaction |
| 3D | Savings and deposits | How did term-deposit subscription rates vary by contact channel and previous campaign outcome? | Term-deposit subscriptions as a share of client campaign records (%) | Client campaign record |
| 3E | Branch performance | Which Chase branches recorded the largest percentage growth in deposits from 2010 to 2016 within each state? | Branch deposit growth from 2010 to 2016 (%) | Bank office with annual deposit figures |

## 4. Healthcare

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 4A | Patient flow | With a four-hour peak, how does median time from arrival to pharmacy exit vary with the number of doctors? | Median minutes from arrival to pharmacy exit per simulation run | Patient visit in a simulation run |
| 4B | Waiting times | Within each triage level, how does median wait time in minutes vary by arrival hour? | Median wait in minutes by arrival hour and triage level | Sampled emergency department visit |
| 4C | Bed occupancy | How did inpatient bed occupancy vary by state and week from July to November 2020? | Weekly inpatient beds used as a percentage of available inpatient beds | Hospital reporting week |
| 4D | Staffing | How do registered nurse hours per resident-day compare on weekends and weekdays across states? | Registered nurse hours per resident-day by state and day type | Nursing home on a workday |
| 4E | Readmissions | Among patients discharged home, how does the share readmitted in under 30 days vary by length of stay and prior inpatient use? | Home discharges followed by readmission in under 30 days (%) | Hospital encounter involving diabetes |

## 5. Manufacturing

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 5A | Production output | For each machine, how many units per run-hour did the morning and afternoon shifts produce? | Units produced per elapsed run-hour by machine and shift | Machine production run |
| 5B | Defects | How does the share of recorded faults classified as scratches vary by steel grade and plate thickness? | Recorded faults classified as scratches by steel grade and plate thickness (%) | Classified steel plate fault |
| 5C | Equipment downtime | Which mills lose the largest share of recorded time to emergency repairs on each shift? | Recorded mill time lost to emergency repairs by shift (%) | Steel mill at a ten-minute interval |
| 5D | Material waste | Which components have the highest scrap quantity as a share of total quantity consumed? | Scrapped pieces as a percentage of total pieces consumed per component | Material line in a production order |
| 5E | Unit costs | For each product, how does actual cost per good unit vary by order size? | Actual cost per good unit in Saudi riyals by product and order size | Production order |

## 6. Transport and logistics

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 6A | Delivery times | For each service level, what share of each carrier’s delivery attempts were marked as delayed? | Delivery attempts marked as delayed by carrier and service level (%) | Delivery attempt |
| 6B | Fleet utilisation | How do completed trips per truck-month vary with hours of maintenance downtime? | Completed trips per truck-month by maintenance downtime band | Truck in a calendar month |
| 6C | Route efficiency | Which national airspaces have the largest percentage gap between actual and direct flight distances? | Excess flight distance as a percentage of direct distance by national airspace | Airspace entity, day and trajectory model |
| 6D | Warehouse operations | How does median preparation time in minutes vary by product count and route start hour? | Median picking time in minutes by product count and route start hour | Warehouse picking route |
| 6E | Freight costs | Which origin and destination pairs have the highest median freight rate in roubles per tonne-kilometre? | Median freight rate in roubles per tonne-kilometre by origin and destination | Published agricultural truck freight rate |

## 7. Energy and utilities

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 7A | Electricity demand | At which local hours does Spanish electricity demand most often exceed its forecast, by season? | Hours with actual demand above forecast (%) | Hour of electricity demand in Spain |
| 7B | Renewable generation | How did the share of renewable generation supplied by wind and solar change by country from 2015 to 2024? | Wind and solar share of renewable electricity generation (%) | Country, year and electricity source |
| 7C | Outages | Which outage categories had the longest median restoration times? | Median restoration time by outage category (hours) | Reported US grid disruption |
| 7D | Meter consumption | How does the average daily electricity use of each submeter differ between weekdays and weekends? | Mean daily electricity use per submeter (Wh/day) | Minute of readings in one household |
| 7E | Network losses | How does the share of electricity lost on grid 1 vary by load and forecast temperature? | Grid 1 electricity losses as a share of load (%) | Hour across three Norwegian grids |

## 8. Agriculture

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 8A | Crop yields | How did maize yields change across districts within each state over time? | Annual district maize yield (kg/ha) | Indian district and year |
| 8B | Irrigation | Where has the area irrigated by tube wells overtaken the area irrigated by canals? | First year tube well area overtook canal area (calendar year) | Indian district and year |
| 8C | Fertiliser use | How did nitrogen fertiliser use per hectare and estimated nitrogen surplus change together in each district? | Annual nitrogen fertiliser use and estimated surplus (kg N/ha) | Historical Karnataka district and year |
| 8D | Post-harvest losses | For the same country and crop, how do median post-harvest losses compare during storage and transport? | Median crop loss by supply stage (%) | Food loss estimate for a commodity, location, year and supply stage |
| 8E | Market prices | How do weekly median prices for the same tomato variety compare across wholesale markets? | Weekly median of daily modal tomato prices (INR/quintal) | Market price quote for a commodity, variety and grade on a date |

## 9. Education

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 9A | Enrolment | How did the share of Grade 1 pupils in public schools change across regions over time? | Public school share of Grade 1 enrolment (%) | Philippine region, school sector and academic year |
| 9B | Attendance | How does the share of students present vary by weekday within each school? | Students present as a share of enrolled students by weekday (%) | School reporting day |
| 9C | Academic performance | Within similar attendance and previous GPA bands, how do final exam scores vary with daily study hours? | Mean final exam score by daily study duration (points) | Simulated student |
| 9D | Student retention | How do dropout rates vary by course and the share of first-semester units passed? | Dropout rate by course and first-semester pass rate band (%) | Undergraduate at one Portuguese institution |
| 9E | Graduate employment | What share of graduates reported paid full-time work, by graduation year and highest qualification? | Respondents reporting paid full-time employment by cohort and qualification (%) | Respondent to the 2018 Nigerian graduate survey |

## 10. Hospitality and tourism

| Code | Subcategory | Stakeholder question | Example metric | One row per |
|---|---|---|---|---|
| 10A | Hotel occupancy | Which countries have the widest gap between summer and winter bedroom occupancy? | Summer minus winter bedroom occupancy (percentage points) | Country or country group, month and accommodation unit |
| 10B | Room rates | How does revenue per available room vary when rates sit above competitors, by hotel segment and event period? | Median revenue per available room by rate position (dataset currency) | Simulated hotel pricing observation within a quarter |
| 10C | Booking cancellations | Which booking channels have the highest cancellation rates at comparable lead times and deposit terms? | Cancelled bookings as a share of bookings (%) | Booking at a city or resort hotel |
| 10D | Guest satisfaction | Which hotels show a sustained drop in guest scores, and which complaints recur in those months? | Monthly average guest score out of 10 | Guest review of a European hotel |
| 10E | Seasonal demand | Which Thai provinces have different peak months for domestic and international visitors? | Peak month by mean visitors per calendar month and origin | Thai province, month and tourism measure |
