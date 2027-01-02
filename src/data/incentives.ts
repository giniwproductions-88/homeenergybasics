export type StateCode = "AK" | "AL" | "AR" | "CA" | "MN" | "ME" | "MA" | "MD" | "MI" | "MS" | "OR" | "WA" | "NY" | "CT" | "CO" | "IL" | "TX" | "NJ" | "PA" | "VA" | "RI" | "VT" | "NH" | "WI" | "GA" | "HI" | "IA" | "ID" | "AZ" | "NV" | "NM" | "NC" | "ND" | "FL" | "OH" | "IN" | "TN" | "SC" | "MO" | "DC" | "DE" | "KY" | "LA" | "UT" | "SD" | "WY" | "MT" | "NE" | "OK" | "KS" | "WV";

export type IncentiveStatus = "open" | "limited" | "paused";

/**
 * ISO calendar date, YYYY-MM-DD, zero-padded month and day.
 * Compile-time rejects: "7/17/26", "17-07-2026", "2026-7-17".
 */
type DateDigit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type ISODate =
  `${number}-${DateDigit}${DateDigit}-${DateDigit}${DateDigit}`;

export interface IncentiveSource {
  label: string;
  url: string;
}

export interface StateIncentive {
  stateCode: StateCode;
  stateName: string;
  status: IncentiveStatus;
  /** Last checked against primary sources. Bump only after quoted-source verification (playbook rule 1). */
  lastVerified: ISODate;
  /**
   * Last date the entry/page content actually changed. Records the edit,
   * not a verification: it moves whenever rendered content changes and
   * needs no source. Independent of lastVerified — it may be later.
   * Initialized 2026-07-17 from lastVerified (best available history);
   * exact for all touches after that date.
   */
  lastUpdated: ISODate;
  summary: string;
  sources: IncentiveSource[];
}

export const incentives: Record<StateCode, StateIncentive> = {
  AL: {
    stateCode: "AL",
    stateName: "Alabama",
    status: "limited",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-25",
    summary:
      "TVA EnergyRight pays $500\u2013$800 for a heat pump ($1,500 for geothermal) in north Alabama homes that already heat with electricity. Some electric co-ops pay $300\u2013$400 a ton for certain systems. Alabama Power\u2019s $1,000 rebate ended December 1, 2026. Federal tax credits expired, and HEAR and HOMES haven\u2019t opened.",
    sources: [
      {
        label: "Alabama Power \u2014 Rebates & Incentives",
        url: "https://www.alabamapower.com/residential/save-money-and-energy/rebates-and-incentives.html",
      },
      {
        label: "Alabama Power \u2014 Current Program List",
        url: "https://www.alabamapower.com/residential/save-money-and-energy/demand-side-management-programs.html",
      },
      {
        label: "Alabama Power \u2014 Smart Financing for HVAC",
        url: "https://getsmartfinancing.rhif.regions.com/get-financing/hvac/",
      },
      {
        label: "Alabama Power \u2014 Old heat pump rebate page (offer ended, now goes to its program list)",
        url: "https://alabamapowermail.com/highefficiencyheatpumprebate",
      },
      {
        label: "TVA EnergyRight \u2014 Residential Rebates",
        url: "https://energyright.com/residential/rebates/",
      },
      {
        label: "TVA EnergyRight \u2014 Air Sealing & Insulation Rebates",
        url: "https://energyright.com/residential/rebates/home-insulation-air-sealing/",
      },
      {
        label: "TVA EnergyRight \u2014 Mini Split Rebate",
        url: "https://energyright.com/residential/rebates/mini-split/",
      },
      {
        label: "TVA EnergyRight \u2014 Smart Thermostat Rewards",
        url: "https://energyright.com/residential/rebates/smartthermostat/",
      },
      {
        label: "TVA EnergyRight \u2014 Financing",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/financing/",
      },
      {
        label: "TVA EnergyRight \u2014 Home Uplift",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/",
      },
      {
        label: "Decatur Utilities \u2014 TVA Existing Homes Rebates",
        url: "https://www.decaturutilities.com/du-tva-existing-homes-rebates",
      },
      {
        label: "TVA EnergyRight \u2014 Program Guidelines (posted by Decatur Utilities)",
        url: "https://www.decaturutilities.com/_files/ugd/92d8d1_acffbc062aba4a1cb581ae6477e0a51c.pdf",
      },
      {
        label: "Huntsville Utilities \u2014 Natural Gas Incentives",
        url: "https://www.hsvutil.org/residential_services/natural_gas_incentives2024.php",
      },
      {
        label: "ADECA \u2014 IRA Home Energy Rebates Program",
        url: "https://adeca.alabama.gov/ira-rebates/",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "U.S. Code \u2014 HEAR rebate law (42 U.S.C. 18795a)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795a",
      },
      {
        label: "DOE \u2014 Home Energy Rebates FAQ, June 2026 (posted by NASEO)",
        url: "https://naseo.org/Data/Sites/1/media/kmnaseo/rebates/home-energy-rebates_faq-june-2026_final_6.29.2026.pdf",
      },
      {
        label: "U.S. Code \u2014 HOMES rebate law (42 U.S.C. 18795)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795",
      },
      {
        label: "ADECA \u2014 Weatherization Assistance Program",
        url: "https://adeca.alabama.gov/weatherization/",
      },
      {
        label: "ADECA \u2014 2026 Weatherization State Plan",
        url: "https://adeca.alabama.gov/wp-content/uploads/2026-WAP-State-Plan.pdf",
      },
      {
        label: "HHS \u2014 2026 Poverty Guidelines",
        url: "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines",
      },
      {
        label: "Alabama Rural Electric Association of Cooperatives",
        url: "https://www.areapower.coop/",
      },
      {
        label: "PowerSouth \u2014 Manufactured Home Heat Pump Rebates",
        url: "https://www.powersouth.com/?p=890",
      },
      {
        label: "Baldwin EMC \u2014 Heat Pump Rebate",
        url: "https://www.baldwinemc.com/member-benefits/member-programs/heat-pump-rebate/",
      },
      {
        label: "Central Alabama EC \u2014 Heat Pump Rebates",
        url: "https://caec.coop/member-benefits-services/heat-pumps/",
      },
      {
        label: "Central Alabama EC \u2014 Efficiency Loan Program",
        url: "https://caec.coop/member-benefits-services/efficiency-loan-program/",
      },
      {
        label: "Covington EC \u2014 Heat Pump Rebates",
        url: "https://covington.coop/member-benefits/heat-pump-rebates/",
      },
      {
        label: "Pioneer EC (Alabama) \u2014 Energy Efficiency Rebates",
        url: "https://www.pioneerelectric.com/energy-efficiency-rebates",
      },
      {
        label: "Wiregrass EC \u2014 Rebate Program",
        url: "https://www.wiregrass.coop/energy-conservation/rebate-program/",
      },
      {
        label: "Coosa Valley EC \u2014 Site-Built Home Rebate",
        url: "https://www.coosavalleyec.com/energy-services/other-services/site-built-home-rebate/",
      },
      {
        label: "Coosa Valley EC \u2014 Manufactured Home Rebates",
        url: "https://www.coosavalleyec.com/energy-services/other-services/manufactured-home-rebates/",
      },
      {
        label: "Dixie EC \u2014 Energy Efficiency Program",
        url: "https://www.dixie.coop/energy-efficiency-program",
      },
      {
        label: "Dixie EC \u2014 Manufactured Home Program",
        url: "https://www.dixie.coop/manufacturedhomeprogram",
      },
      {
        label: "Pea River EC \u2014 Manufactured Home Program",
        url: "https://www.peariver.com/manufactured-home-program",
      },
      {
        label: "South Alabama EC \u2014 Manufactured Home Heat Pump Rebate",
        url: "https://southaec.com/news-releases/upgrade-your-manufactured-home-to-a-heat-pump-with-rebate/",
      },
      {
        label: "TVA EnergyRight Marketplace \u2014 Heat Pump Water Heater Coupon",
        url: "https://energyright.clearesult.com/heat-pump-water-heater",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS \u2014 Section 25C credit",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS \u2014 Section 25D credit",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "Southface \u2014 Alabama Residential Energy Code field guide",
        url: "https://www.southface.org/wp-content/uploads/2020/07/FINAL_Alabama_2020-Residential-Field-Guide.pdf",
      },
    ],
  },

  AK: {
    stateCode: "AK",
    stateName: "Alaska",
    status: "limited",
    lastVerified: "2026-12-29",
    lastUpdated: "2026-12-29",
    summary:
      "In Alaska, rebates depend on where you live. ACES pays $4,000, $6,000 or $8,500, by income, in coastal towns from Metlakatla to Kodiak, if your main heat is oil, propane, gas or wood. In part of the Fairbanks area, the borough pays up to $7,500 to replace a wood, pellet or coal stove with a heat pump, or up to $17,500 to replace a hydronic heater, but nothing for going from oil to a heat pump. Chugach Electric pays up to $900. Homer Electric gives members $500, for 20 systems only. HEAR and HOMES aren\u2019t open; the state projects 2027. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Alaska Heat Smart \u2014 ACES rebates",
        url: "https://akheatsmart.org/aces/",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Change Out Program",
        url: "https://aq.fnsb.gov/changeout/",
      },
      {
        label: "AHFC \u2014 HEAR and HOMES status",
        url: "https://www.ahfc.us/efficiency/programs-for-homeowners/alaska-residential-energy-rebates",
      },
      {
        label: "Chugach Electric \u2014 Heat Pump Pilot Program",
        url: "https://www.chugachelectric.com/energy-solutions/beneficial-electrification/heat-pump-pilot-program",
      },
      {
        label: "Homer Electric \u2014 Heat Pump Rebate Program",
        url: "https://www.homerelectric.com/energy-efficiency/heat-pump-program/",
      },
      {
        label: "Alaska Carbon Reduction Fund",
        url: "https://akheatsmart.org/programs/alaska-carbon-reduction-fund/",
      },
      {
        label: "AHFC \u2014 Weatherization",
        url: "https://www.ahfc.us/efficiency/weatherization",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "Alaska Heat Smart \u2014 ACES income limits by community",
        url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-oFb4w3a0he2FoFsjsIg30SQ8mVarOwATJAMyz3yJxlkm_6yQnjWWNrVVO-VDJF0_IFo47MxZsntN/pubhtml/sheet?headers=false&gid=600915251",
      },
      {
        label: "Southeast Conference \u2014 ACES",
        url: "https://seconference.org/program/accelerating-clean-energy-savings-aces/",
      },
      {
        label: "EPA \u2014 Southeast Conference Alaska (ACES Grant)",
        url: "https://www.epa.gov/inflation-reduction-act/southeast-conference-alaska",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Change Out Program status and forms",
        url: "https://www.fnsb.gov/386/Change-Out-Programs",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Wood, pellet and coal application (PDF)",
        url: "https://www.fnsb.gov/DocumentCenter/View/811/WoodPelletCoal-Appliance-Change-Out-Program-Application-PDF",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Change-out quick guide (PDF)",
        url: "https://www.fnsb.gov/DocumentCenter/View/12121",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Bounty Program application (PDF)",
        url: "https://www.fnsb.gov/DocumentCenter/View/9362",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Common questions",
        url: "https://www.fnsb.gov/FAQ.aspx",
      },
      {
        label: "Fairbanks North Star Borough \u2014 Oil to gas application (PDF)",
        url: "https://www.fnsb.gov/DocumentCenter/View/9311",
      },
      {
        label: "Chugach Electric \u2014 Heat pump rules (PDF)",
        url: "https://www.chugachelectric.com/system/files/Heat%20Pump%20Pilot%20Program_requirements_2.2.pdf",
      },
      {
        label: "Homer Electric \u2014 Heat pump rebate application",
        url: "https://www.homerelectric.com/hea-heat-pump-rebate-application/",
      },
      {
        label: "Alaska Carbon Reduction Fund \u2014 Application",
        url: "https://akcarbonreduction.org/apply/",
      },
      {
        label: "Alaska Heat Smart \u2014 Update on the Carbon Reduction Fund",
        url: "https://akheatsmart.org/news/update-ak-carbon-reduction-fund/",
      },
      {
        label: "Alaska Heat Smart \u2014 Late 2026 newsletter (PDF)",
        url: "https://akheatsmart.org/wp-content/uploads/Q4-newsletter-2026-3.pdf",
      },
      {
        label: "Alaska Heat Smart \u2014 Healthy Homes",
        url: "https://akheatsmart.org/programs/healthy-homes-program/",
      },
      {
        label: "Alaska Heat Smart \u2014 Spruce Root POWER",
        url: "https://akheatsmart.org/programs/spruce-root-power/",
      },
      {
        label: "Spruce Root \u2014 POWER",
        url: "https://www.spruceroot.org/power",
      },
      {
        label: "Alaska Heat Smart \u2014 Heat pump loans",
        url: "https://akheatsmart.org/programs/heat-pump-loan-program/",
      },
      {
        label: "True North Federal Credit Union \u2014 Heat pump loan",
        url: "https://www.truenorthfcu.org/borrow/personal/heat-pump-loan-program.html",
      },
      {
        label: "Petersburg \u2014 Energy Assistance and Rebate Programs",
        url: "https://petersburgak.gov/node/4620",
      },
      {
        label: "GVEA \u2014 REDUCE loan",
        url: "https://www.gvea.com/services/reduce/",
      },
      {
        label: "MEA \u2014 Energy efficiency",
        url: "https://www.mea.coop/innovation/energy-efficiency",
      },
      {
        label: "AEL&P \u2014 Heat pumps",
        url: "https://www.aelp.com/Energy-Conservation/Heat-Pumps",
      },
      {
        label: "AEL&P \u2014 Hot water switch",
        url: "https://www.aelp.com/Energy-Conservation/Hot-Water-Switch",
      },
      {
        label: "ENSTAR \u2014 Energy conservation",
        url: "https://www.enstarnaturalgas.com/energy-conservation/",
      },
      {
        label: "Inflation Reduction Act \u2014 HEAR and HOMES limits",
        url: "https://www.govinfo.gov/content/pkg/PLAW-117publ169/html/PLAW-117publ169.htm",
      },
      {
        label: "NANA \u2014 Northwest Alaska heat pump award, February 2024",
        url: "https://www.nana.com/northwest-alaska-receives-54-8-million-in-clean-energy-funding-from-doe/",
      },
      {
        label: "Alaska Energy Authority \u2014 February 2026 presentation, HEAR and HOMES limits (PDF)",
        url: "https://www.akenergyauthority.org/Portals/0/Who%20We%20Are/News%20Room/Presentations/2026.01.30%20AEA%20Programs,%20Projects%20and%20Priorities%20Presentation%20to%20APA%20(Final).pdf",
      },
      {
        label: "U.S. Department of Energy \u2014 Program Notice 26-2, HEAR rules (PDF)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "U.S. Department of Energy \u2014 HEAR and HOMES amounts by income",
        url: "https://www.energy.gov/articles/biden-harris-administration-announces-state-and-tribe-allocations-home-energy-rebate",
      },
      {
        label: "NASEO \u2014 Tribal home electric rebates",
        url: "https://naseo.org/home-energy-rebates/tribal-high-efficiency-electric-home-rebate-program",
      },
      {
        label: "AHFC \u2014 Weatherization providers",
        url: "https://www.ahfc.us/efficiency/weatherization/weatherization-service-providers",
      },
      {
        label: "AHFC \u2014 Weatherization Operations Manual 2026 (PDF)",
        url: "https://www.ahfc.us/download_file/view/dfa6667b-a545-4301-9c76-f03f66888118/807",
      },
      {
        label: "AHFC \u2014 Weatherization income limits (PDF)",
        url: "https://www.ahfc.us/download_file/view/9361/670",
      },
      {
        label: "AHFC \u2014 New Home Construction Rebate",
        url: "https://www.alaskahousingenergy.us/applicants/new-home-construction-rebate",
      },
      {
        label: "AHFC \u2014 Renovation loans",
        url: "https://www.ahfc.us/buy/renovation-loan-programs",
      },
      {
        label: "AHFC \u2014 Energy efficiency interest rate reduction",
        url: "https://www.ahfc.us/efficiency/programs-for-homeowners/energy-efficiency-rate-reduction",
      },
      {
        label: "University of Alaska \u2014 Heat pumps in Anchorage, June 2025 (PDF)",
        url: "https://npr.brightspotcdn.com/76/a6/c8c349bd40c0b50b5fb58bd79c8d/anchorageheatpumpdeployment.pdf",
      },
      {
        label: "Alaska Heat Smart \u2014 Heat pump guide",
        url: "https://akheatsmart.org/heat-pumps/",
      },
      {
        label: "ENERGY STAR \u2014 Design temperatures by county, 2019 (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "IRS \u2014 Energy Efficient Home Improvement Credit",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS \u2014 Residential Clean Energy Credit",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
    ],
  },

  CA: {
    stateCode: "CA",
    stateName: "California",
    status: "limited",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-25",
    summary:
      "California's state heat pump rebates are closed for single-family homes: TECH Clean California since November 2025, and HEEHRA Phase I in 2026. Local utilities still pay, including up to $3,000 from SMUD, $2,500 per ton from LADWP, and $10,000 in Santa Clara. Low-income homes in selected communities can get a heat pump installed free through the state. HEEHRA Phase II ($152M) hasn't opened. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "TECH Clean California",
        url: "https://techcleancalifornia.com/",
      },
      {
        label: "Switch Is On — California Rebates",
        url: "https://www.switchison.org/",
      },
      {
        label: "SMUD — Heating & Cooling Rebates",
        url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/heating-and-cooling/heat-pump-hvac",
      },
      {
        label: "Roseville Today — SMUD raises heat pump rebates (February 2026)",
        url: "https://rosevilletoday.com/news/sacramento/smud-increases-residential-heat-pump-rebates-federal-credits-expire/",
      },
      {
        label: "LADWP — Consumer Rebate Program",
        url: "https://www.ladwp.com/residential-services/assistance-programs/consumer-rebate-program",
      },
      {
        label: "CA Energy Commission — IRA Rebates",
        url: "https://www.energy.ca.gov/programs-and-topics/programs/inflation-reduction-act-residential-energy-rebate-programs",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "Silicon Valley Power — HVAC rebates",
        url: "https://www.siliconvalleypower.com/residents/rebates/hvac-rebates",
      },
      {
        label: "City of Palo Alto — Rebate Hub",
        url: "https://www.paloalto.gov/Departments/Utilities/Electrification/Electrify-My-Home/Choose-Your-Own-Contractor/Rebate-Hub",
      },
      {
        label: "Silicon Valley Clean Energy — Home rebates",
        url: "https://svcleanenergy.org/home-rebates/",
      },
      {
        label: "San José Clean Energy — EcoHome rebate",
        url: "https://sanjosecleanenergy.org/ecohome-rebate/",
      },
      {
        label: "Alameda Municipal Power — Rebates",
        url: "https://www.alamedamp.com/407/Rebates-and-Incentives",
      },
      {
        label: "MCE — Heat pump rebates",
        url: "https://mcecleanenergy.org/heat-pump-rebates/",
      },
      {
        label: "CleanPowerSF — Electrify your home",
        url: "https://www.cleanpowersf.org/electrify-your-home",
      },
      {
        label: "Sonoma Clean Power — Heating and cooling",
        url: "https://sonomacleanpower.org/heating-cooling",
      },
      {
        label: "Burbank Water and Power — Electrify your home",
        url: "https://www.burbankwaterandpower.com/electrify-your-home",
      },
      {
        label: "Riverside Public Utilities — Heat pump rebates",
        url: "https://www.riversideca.gov/utilities/residents/rebates/energy-rebates/heat-pump-and-air-conditioning-rebates",
      },
      {
        label: "South Coast AQMD — GO ZERO funding, October 2026 (PDF)",
        url: "https://www.aqmd.gov/docs/default-source/news-archive/2026/south-coast-aqmd-expands-popular-go-zero-program-with-new-funding---october-2-2026.pdf",
      },
      {
        label: "SCE Home Performance Plus — Rebates",
        url: "https://homeperformanceplusca.com/sce/rebates",
      },
      {
        label: "EPA — Refrigerant rule fact sheet, May 2026 (PDF)",
        url: "https://www.epa.gov/system/files/documents/2026-05/fact-sheet-san-12166-technology-transitions-frm.pdf",
      },
      {
        label: "CA Energy Commission — Free home upgrades (Equitable Building Decarbonization)",
        url: "https://www.energy.ca.gov/programs-and-topics/programs/equitable-building-decarbonization-program/ebd-statewide-direct",
      },
    ],
  },

  MN: {
    stateCode: "MN",
    stateName: "Minnesota",
    status: "open",
    lastVerified: "2026-12-27",
    lastUpdated: "2027-01-01",
    summary:
      "It depends on your electric company. Xcel pays $1,600 or $2,000 for a ducted heat pump if it supplies your gas too, or $500 or $900 if it only supplies your electricity, for work installed and invoiced by December 31, 2026. Minnesota Power, Otter Tail, Rochester, Austin, Owatonna and many co-ops pay their own rebates, and CenterPoint pays $1,100 if a gas furnace stays. The state expects to open HEAR and its own $4,000 heat pump rebate in early 2027. The federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Minnesota Department of Commerce — Save Energy Minnesota",
        url: "https://mn.gov/commerce/energy/consumer/energy-programs/save-energy-mn.jsp",
      },
      {
        label: "Xcel Energy — Minnesota 2025–2026 rebate summary",
        url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000A6W2f/n3Pt0UyBVKUXs_OoLdTt0myfgOCAQ_NV3f0MMGXy5To",
      },
      {
        label: "CenterPoint Energy — Ducted heat pump rebate",
        url: "https://www.centerpointenergy.com/en-us/savings-solutions/energy-efficiency/ducted-air-source-heat-pump",
      },
      {
        label: "Minnesota Power — Air-source heat pump rebates",
        url: "https://www.mnpower.com/ProgramsRebates/RebatesAndSavings",
      },
      {
        label: "Otter Tail Power — Heat pump rebates (choose your state)",
        url: "https://www.otpco.com/rebates-and-efficiency-programs/programs/heat-pump/",
      },
      {
        label: "Rochester Public Utilities — 2026 heat pump and water heater application (PDF)",
        url: "https://www.rpu.org/media/qr3nsdea/2026-electric-hvac-water-heating-equipment-rebate-application-fillable-form-final-uae.pdf",
      },
      {
        label: "Bright Energy Solutions — Find your city’s page",
        url: "https://www.brightenergysolutions.com/members",
      },
      {
        label: "Connexus Energy — Heating and cooling rebates",
        url: "https://www.connexusenergy.com/residential/save-money-and-energy/rebates-and-programs/heating-and-cooling",
      },
      {
        label: "Dakota Electric — Energy Wise rebates",
        url: "https://www.dakotaelectric.com/member-services/programs-rebates/for-your-home/energy-wise-rebates/",
      },
      {
        label: "Minnesota Department of Commerce — HEEHR (HEAR) amounts and rules",
        url: "https://mn.gov/commerce/energy/consumer/energy-programs/heehr.jsp",
      },
      {
        label: "Minnesota Department of Commerce — Residential heat pump rebate",
        url: "https://mn.gov/commerce/energy/consumer/energy-programs/heat-pump.jsp",
      },
      {
        label: "Minnesota Department of Commerce — Residential electrical panel upgrades",
        url: "https://mn.gov/commerce/energy/consumer/energy-programs/residential-electrical-panel-upgrades.jsp",
      },
      {
        label: "Minnesota Statutes — 216C.46, residential heat pump rebate program",
        url: "https://www.revisor.mn.gov/statutes/cite/216C.46",
      },
      {
        label: "Center for Energy and Environment — Inflation Reduction Act FAQ",
        url: "https://www.mncee.org/inflation-reduction-act-faqs",
      },
      {
        label: "U.S. Department of Energy — Program Notice 26-2 (May 29, 2026)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Xcel Energy — Minnesota heat pumps",
        url: "https://mn.my.xcelenergy.com/s/residential/heating-cooling/heat-pumps",
      },
      {
        label: "Xcel Energy — Rebate applications",
        url: "https://www.xcelenergy.com/digital_application",
      },
      {
        label: "CenterPoint Energy — Ducted heat pump terms and conditions (PDF)",
        url: "https://assets.centerpointenergy.com/api/public/content/mn-ducted-air-source-heat-pump-terms-and-conditions.pdf?v=565b2b8d",
      },
      {
        label: "Minnesota Power — Rebate rules for contractors",
        url: "https://www.mnpower.com/HvacPortal",
      },
      {
        label: "Minnesota Power — Geothermal rebates",
        url: "https://www.mnpower.com/ProgramsRebates/GSHPIncentivePackage",
      },
      {
        label: "Minnesota Power — Air-to-water heat pump rebate",
        url: "https://www.mnpower.com/ProgramsRebates/AirtoWaterHeatPumpRebate",
      },
      {
        label: "Minnesota Power — Water heater rebate",
        url: "https://www.mnpower.com/ProgramsRebates/WaterHeaterRebate",
      },
      {
        label: "Minnesota Power — Heating and cooling rebate form (PDF)",
        url: "https://minnesotapower.blob.core.windows.net/content/Content/Documents/HvacPortal/heating-and-cooling-system-rebate.pdf",
      },
      {
        label: "Minnesota Power — New home rebates",
        url: "https://mnpower.com/rnc",
      },
      {
        label: "Otter Tail Power — 2026 Minnesota application (PDF)",
        url: "https://www.otpco.com/media/otpco-rebates/982ebc9d-a7e1-4b87-b51a-a52936a4a23e/mn-customer-rebate-application-form-3053_2026-fillable-022026-update.pdf",
      },
      {
        label: "Otter Tail Power — Appliance rebates (heat pump water heater)",
        url: "https://www.otpco.com/rebates-and-efficiency-programs/programs/energy-star/",
      },
      {
        label: "Otter Tail Power — Electrical panel rebates",
        url: "https://www.otpco.com/rebates-and-efficiency-programs/programs/electrical-panel-rebates/",
      },
      {
        label: "Rochester Public Utilities — Home rebates",
        url: "https://www.rpu.org/rebates-programs/conserve-save-rebates/residential-rebates/",
      },
      {
        label: "Austin Utilities — 2026 heat pump and water heater application (PDF)",
        url: "https://www.austinutilities.com/assetmanager/downloads/documents/pdf/Rebates/Residential/CS%20Electric%20HVAC%20and%20Water%20Heating%20Equipment%20Rebate%20App%202026_fillable20260717072034.pdf",
      },
      {
        label: "Austin Utilities — 2026 water heater application (PDF)",
        url: "https://www.austinutilities.com/assetmanager/downloads/documents/pdf/Rebates/Residential/CS%20Water%20Heating%20Equipment%20Rebate%20App%202026_fillable.pdf",
      },
      {
        label: "Owatonna Public Utilities — 2026 heat pump and water heater application (PDF)",
        url: "https://www.owatonnautilities.com/?file=CS-Electric-HVAC-and-Water-Heating-Equipment-Rebate-App-2026_fillable.pdf",
      },
      {
        label: "Owatonna Public Utilities — 2026 water heater application (PDF)",
        url: "https://www.owatonnautilities.com/?file=CS-Water-Heating-Equipment-Rebate-App-2026_fillable.pdf",
      },
      {
        label: "Bright Energy Solutions — 2026 heating and cooling application (PDF)",
        url: "https://www.brightenergysolutions.com/general-uploads/rebate-forms/2026_RES_HVAC_V5.0_2026-0101.pdf",
      },
      {
        label: "Bright Energy Solutions — Moorhead home rebates",
        url: "https://www.brightenergysolutions.com/members/moorhead-public-service-2?rebates=residential",
      },
      {
        label: "Connexus Energy — Mini-split rebate",
        url: "https://www.connexusenergy.com/residential/save-money-and-energy/rebates-and-programs/heating-and-cooling/ductless-ashp-rebate",
      },
      {
        label: "Dakota Electric — Air-source heat pump flyer, February 2026 (PDF)",
        url: "https://www.dakotaelectric.com/wp-content/uploads/2023/12/Air-Source-Heat-Pump_0226.pdf",
      },
      {
        label: "Minnesota Valley Electric — Rebates",
        url: "https://www.mvec.net/savings/rebates/",
      },
      {
        label: "Wright-Hennepin Electric — 2026 rebates",
        url: "https://www.whe.org/rebates",
      },
      {
        label: "Stearns Electric — Heating and cooling rebates",
        url: "https://www.stearnselectric.org/save-money-and-energy/energywise-rebates/heating-and-cooling-rebates/",
      },
      {
        label: "East Central Energy — Programs and rebates",
        url: "https://www.eastcentralenergy.com/programs-rebates",
      },
      {
        label: "East Central Energy — 2026 heat pump application (PDF)",
        url: "https://www.eastcentralenergy.com/sites/default/files/documents/Energy%20Services/2026%20programs%20%26%20rebates/Residential%20ASHP%20Rebate%202026.pdf",
      },
      {
        label: "Lake Country Power — Rates and rebates",
        url: "https://lakecountrypower.coop/rates-and-rebates",
      },
      {
        label: "Crow Wing Power — Rebates",
        url: "https://www.cwpower.com/rebates",
      },
      {
        label: "Lake Region Electric — Rebates",
        url: "https://lrec.coop/energy-services/rebates-loans-and-tax-credits/",
      },
      {
        label: "Shakopee Public Utilities — 2026 home rebates",
        url: "https://shakopeeutilities.com/2026-residential-rebates/",
      },
      {
        label: "Beltrami Electric — Rebates",
        url: "https://www.beltramielectric.com/rebates",
      },
      {
        label: "BENCO Electric — Heating and cooling",
        url: "https://www.benco.org/heating-and-cooling",
      },
      {
        label: "Elk River Municipal Utilities — Heat pump rebates",
        url: "https://www.ermumn.com/programs-rebates/residential-rebates/heat-pumps",
      },
      {
        label: "Freeborn-Mower Electric — Heating and cooling rebate",
        url: "https://fmec.coop/heating-and-cooling-rebate",
      },
      {
        label: "Itasca-Mantrap Electric — Rebates",
        url: "https://www.itasca-mantrap.com/rebates",
      },
      {
        label: "MiEnergy Cooperative — 2026 heating and cooling application (PDF)",
        url: "https://www.mienergy.coop/sites/default/files/pdf/Rebates/2026_IncentiveForm-HVAC_V2.pdf",
      },
      {
        label: "MiEnergy Cooperative — 2026 water heater application (PDF)",
        url: "https://www.mienergy.coop/sites/default/files/pdf/Rebates/2026_WaterHeaters.pdf",
      },
      {
        label: "Mille Lacs Energy — Rebates",
        url: "https://www.mlecmn.net/energy-efficiency/rebates-incentives/",
      },
      {
        label: "People’s Energy Cooperative — Rebates",
        url: "https://peoplesenergy.coop/rebates",
      },
      {
        label: "Runestone Electric — Home rebates",
        url: "https://www.runestoneelectric.com/energy-wise-programs/residential-rebates/",
      },
      {
        label: "Steele-Waseca Electric — Rebates",
        url: "https://swce.coop/rebates",
      },
      {
        label: "Wild Rice Electric — Rebates",
        url: "https://www.wildriceelectric.com/money-saving-programs/rebates",
      },
      {
        label: "Minnkota Power — 2026 electric rebate application (PDF)",
        url: "https://cdn.prod.website-files.com/60ca27a96dea7767cea8bba6/6a6a15a797064aa45082ea29_Electric%20Rebates%20Application-2026-Fillable-REV.pdf",
      },
      {
        label: "Chaska — Energy rebates",
        url: "https://www.chaskamn.gov/280/Energy-Rebates",
      },
      {
        label: "Minneapolis — Energy rebates",
        url: "https://www.minneapolismn.gov/government/programs-initiatives/environmental-programs/green-cost-share/energy-efficiency/energy-rebates/",
      },
      {
        label: "Minneapolis — 2026 bonus rebate application (PDF)",
        url: "https://www.mncee.org/sites/default/files/2026-05/City%20of%20Minneapolis%20Supplemental%20Application_2026_Fillable%20Updated%205-7-2026.pdf",
      },
      {
        label: "Coon Rapids — Green Homes Program",
        url: "https://www.coonrapidsmn.gov/1407/Green-Homes-Program",
      },
      {
        label: "Hopkins — Rebate amounts and who qualifies",
        url: "https://www.hopkinsmn.com/1152/HCSF-EligibilityRebate-Amounts",
      },
      {
        label: "Hopkins — Grants and loans",
        url: "https://www.hopkinsmn.com/1181/Grant-and-Loan-Opportunities",
      },
      {
        label: "Northfield — Energy efficiency rebate",
        url: "https://www.northfieldmn.gov/1531/Energy-Efficiency-Rebate",
      },
      {
        label: "St. Louis Park — Climate Champions for homes",
        url: "https://www.stlouisparkmn.gov/government/departments-divisions/sustainability/cost-share-programs/climate-champions/residential-homes",
      },
      {
        label: "Minnesota Air Source Heat Pump Collaborative — City and utility rebates",
        url: "https://www.mnashp.org/incentives-rates-financing",
      },
      {
        label: "U.S. Department of Energy — How to apply for weatherization",
        url: "https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance",
      },
      {
        label: "ENERGY STAR — Design temperatures by county, 2019 edition (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit (ended)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  ME: {
    stateCode: "ME",
    stateName: "Maine",
    status: "open",
    lastVerified: "2026-08-23",
    lastUpdated: "2027-01-01",
    summary:
      "Efficiency Maine heat pump rebates are active through Triennial Plan VI ($529.3M): $1,000–$3,000 per outdoor unit (all-other-whole-home systems) and $3,000–$9,000 lump sum (ducted), by income tier. A $500 whole-home bonus ended December 31, 2026. NEHPA funds in Maine flow through Efficiency Maine’s water heater discounts — no separate per-unit consumer discount. HEAR is limited to mobile homes and affordable multifamily. Federal 25C/25D ended Dec 31, 2025.",
    sources: [
      {
        label: "Efficiency Maine — Whole-Home Heat Pump Rebates",
        url: "https://www.efficiencymaine.com/whole-home-heat-pump-rebates/",
      },
      {
        label: "Efficiency Maine — Ducted Heat Pump Rebates",
        url: "https://www.efficiencymaine.com/residential-ducted-heat-pump-rebates/",
      },
      {
        label: "Efficiency Maine — Heat Pump Water Heaters",
        url: "https://www.efficiencymaine.com/about-heat-pump-water-heaters/",
      },
      {
        label: "Efficiency Maine — Geothermal Rebates",
        url: "https://www.efficiencymaine.com/at-home/geothermal/",
      },
      {
        label: "Efficiency Maine — Home Energy Loans",
        url: "https://www.efficiencymaine.com/home-energy-loans/",
      },
      {
        label: "Maine DOER — Home Energy Rebates (HEAR status)",
        url: "https://www.maine.gov/energy/initiatives/infrastructure/home-energy-rebates",
      },
      {
        label: "Efficiency Maine — Mobile Home Initiative",
        url: "https://www.efficiencymaine.com/at-home/mobile-home-initiative/",
      },
      {
        label: "NEHPA — New England Heat Pump Accelerator",
        url: "https://www.nehpa.org/",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  MA: {
    stateCode: "MA",
    stateName: "Massachusetts",
    status: "open",
    lastVerified: "2026-08-23",
    lastUpdated: "2027-01-01",
    summary:
      "Mass Save heat pump rebates for systems installed in 2027: whole-home $2,350/ton (max $7,500), partial $1,000/ton (max $7,500), whole-home ground-source $12,000. Income-qualified households (family of four up to $137,399, varies by area) could get up to $16,000–$25,000 in 2026, or no-cost turnkey — pre-existing oil, propane, or electric-resistance heat required. NEHPA adds $650/unit at point of sale. R-410A excluded. Federal 25C/25D ended Dec 31, 2025.",
    sources: [
      {
        label: "Mass Save — Air-Source Heat Pump Rebates",
        url: "https://www.masssave.com/residential/rebates-offers-services/heating-and-cooling/heat-pumps/air-source-heat-pumps",
      },
      {
        label: "Mass Save — Ground-Source Heat Pump Rebates",
        url: "https://www.masssave.com/residential/rebates-offers-services/heating-and-cooling/heat-pumps/ground-source-heat-pumps",
      },
      {
        label: "Mass Save — Income-Based Offers (eligibility bands)",
        url: "https://www.masssave.com/residential/rebates-offers-services/income-based-offers",
      },
      {
        label: "Mass Save — Enhanced Heat Pump Rebates",
        url: "https://www.masssave.com/residential/rebates-offers-services/income-based-offers/save-with-enhanced-incentives/enhanced-heating-and-cooling-rebates",
      },
      {
        label: "Mass Save — Heat Pump Qualified Products List",
        url: "https://www.masssave.com/heat-pump-qualified-list",
      },
      {
        label: "Mass Save — Seasonal Heat Pump Rates",
        url: "https://www.masssave.com/residential/rebates-offers-services/heating-and-cooling/heat-pumps/seasonal-heat-pump-rates",
      },
      {
        label: "Mass Save — HEAT Loan (0% Financing)",
        url: "https://www.masssave.com/residential/rebates-offers-services/financing",
      },
      {
        label: "NEHPA — New England Heat Pump Accelerator",
        url: "https://www.nehpa.org/",
      },
      {
        label: "Mass.gov — $146M IRA Home Energy Rebates (HEAR/HOMES)",
        url: "https://www.mass.gov/news/healey-driscoll-administration-submits-applications-for-146-million-ira-home-energy-rebate-programs",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  OR: {
    stateCode: "OR",
    stateName: "Oregon",
    status: "open",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-26",
    summary:
      "Your electric utility decides which Oregon rebate you can get. Energy Trust pays PGE and Pacific Power customers $800–$3,000 for most heat pumps, and up to $4,000 for some manufactured homes through December 31, 2026. Many co-ops, PUDs and city utilities pay their own rebates. The state’s $2,000 HP3 incentive is now mostly for rentals and new homes. HEAR, which will pay up to $8,000 for a heat pump if your income qualifies, and HOMES open for applications in early 2027. Federal rules say HEAR can’t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Oregon Home Energy Rebates — HEAR and HOMES",
        url: "https://www.homeenergyrebates.oregon.gov/",
      },
      {
        label: "Oregon Home Energy Rebates — About and timeline",
        url: "https://www.homeenergyrebates.oregon.gov/about",
      },
      {
        label: "Oregon Home Energy Rebates — HEAR amounts and rules",
        url: "https://www.homeenergyrebates.oregon.gov/hear",
      },
      {
        label: "Oregon Home Energy Rebates — HOMES amounts and rules",
        url: "https://www.homeenergyrebates.oregon.gov/homeprogram",
      },
      {
        label: "Oregon Home Energy Rebates — Combining rebates and contractor rules",
        url: "https://www.homeenergyrebates.oregon.gov/contractor-center",
      },
      {
        label: "Oregon Home Energy Rebates — Renters",
        url: "https://www.homeenergyrebates.oregon.gov/tenant",
      },
      {
        label: "Oregon Home Energy Rebates — Installation manual (PDF)",
        url: "https://www.homeenergyrebates.oregon.gov/s/Installation-manual.pdf",
      },
      {
        label: "Oregon Home Energy Rebates — Contractor presentation, October 2026 (PDF)",
        url: "https://cylinder-bat-dkr3.squarespace.com/s/Contractor-presentation100626.pdf",
      },
      {
        label: "Oregon Dept of Energy — Home Energy Rebate Programs",
        url: "https://www.oregon.gov/energy/incentives/pages/home-energy-rebates.aspx",
      },
      {
        label: "U.S. Department of Energy — Program Notice 26-2 (HEAR rules)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Energy Trust of Oregon — Home rebates",
        url: "https://www.energytrust.org/residential/cash-incentives/",
      },
      {
        label: "Energy Trust of Oregon — 2026 heat pump form PI 320I-HP (PDF)",
        url: "https://www.energytrust.org/wp-content/uploads/2022/09/HES_PI0320I-HP.pdf",
      },
      {
        label: "Energy Trust of Oregon — Heating rebates and 60-day deadline",
        url: "https://energytrust.org/incentives/residential-heating-solutions",
      },
      {
        label: "Energy Trust Insider — Changes for January 1, 2027",
        url: "https://insider.energytrust.org/home-retrofit-and-retail-incentive-changes-coming-january-1-2027/",
      },
      {
        label: "Energy Trust Insider — 2026 extended capacity heat pump rules",
        url: "https://insider.energytrust.org/?p=20133",
      },
      {
        label: "Energy Trust Insider — 2026 amounts for duplexes to fourplexes and townhomes",
        url: "https://insider.energytrust.org/?p=20137",
      },
      {
        label: "Energy Trust Insider — Heat pump water heater discounts",
        url: "https://insider.energytrust.org/?p=21095",
      },
      {
        label: "PGE — High-Efficiency Heat Pumps (average prices)",
        url: "https://portlandgeneral.com/save-money/save-money-home/heating-cooling/high-efficiency-heat-pumps",
      },
      {
        label: "PGE — $200 heat pump offer terms (PDF)",
        url: "https://assets.ctfassets.net/416ywc1laqmd/2jwsorPDBI5PwnM4NROjfw/fbbea549e976cd278c95dc6015573b6b/2026-2027_Heat_Pump_Offer_Terms___Conditions_ENG.pdf",
      },
      {
        label: "Pacific Power — Home energy savings",
        url: "https://www.pacificpower.net/savings-energy-choices/home.html",
      },
      {
        label: "Oregon Dept of Energy — Heat Pump Purchase Program (HP3)",
        url: "https://www.oregon.gov/energy/Incentives/Pages/HP3.aspx",
      },
      {
        label: "Oregon Dept of Energy — HP3 questions and answers (PDF)",
        url: "https://www.oregon.gov/energy/incentives/Documents/HP3-FAQ.pdf",
      },
      {
        label: "Oregon Dept of Energy — Community Heat Pump Deployment Program",
        url: "https://www.oregon.gov/energy/incentives/Pages/chpdp.aspx",
      },
      {
        label: "Oregon Dept of Energy — Community program report, 2026 (PDF)",
        url: "https://www.oregon.gov/energy/data-and-reports/Documents/2026-CHPDP-Legislative-Report.pdf",
      },
      {
        label: "Oregon Dept of Energy — Rental Home Heat Pump Program",
        url: "https://www.oregon.gov/energy/incentives/Pages/orhhpp.aspx",
      },
      {
        label: "Oregon Dept of Energy — Rental program report, 2026 (PDF)",
        url: "https://www.oregon.gov/energy/data-and-reports/Documents/2026-OR-Rental-Heat-Pumps-Legislative-Report.pdf",
      },
      {
        label: "Oregon Dept of Energy — List of Oregon utilities",
        url: "https://www.oregon.gov/energy/energy-oregon/Pages/Oregon-Utilities.aspx",
      },
      {
        label: "Ashland — Residential Incentives",
        url: "https://www.ashlandoregon.gov/584/Residential-Incentives",
      },
      {
        label: "Ashland — Rental Unit Heat Pump Program",
        url: "https://www.ashlandoregon.gov/1121/Rental-Unit-Heat-Pump-Program",
      },
      {
        label: "Bandon — Rebates",
        url: "https://directefficiency.com/bandon-rebates/",
      },
      {
        label: "Blachly-Lane Electric — Residential Rebates",
        url: "https://www.blachlylane.coop/conservation/energy-efficiency-rebates/residential-rebates/",
      },
      {
        label: "Canby Utility — Home Efficiency Incentives",
        url: "https://canbyutilityor.gov/efficiency-rebates/home-efficiency-incentives/",
      },
      {
        label: "Cascade Locks — Rebates",
        url: "https://directefficiency.com/cascade-locks-rebates/",
      },
      {
        label: "Central Electric Co-op — Heat Pumps and Duct Sealing",
        url: "https://www.cec.coop/energy-programs/residential-efficiency/heat-pumps-duct-sealing/",
      },
      {
        label: "Central Electric Co-op — Heat pump rebate rules",
        url: "https://www.cec.coop/energy-programs/residential-efficiency/heat-pumps-duct-sealing/heat-pump-and-duct-sealing-program-description-rebate-flow-chart/",
      },
      {
        label: "Central Electric Co-op — Ductless Heat Pumps",
        url: "https://www.cec.coop/energy-programs/residential-efficiency/ductless-heat-pumps/",
      },
      {
        label: "Central Electric Co-op — Heat Pump Water Heaters",
        url: "https://www.cec.coop/energy-programs/residential-efficiency/heat-pump-water-heaters/",
      },
      {
        label: "Central Electric Co-op — Income-Qualified Programs",
        url: "https://www.cec.coop/energy-programs/residential-efficiency/income-qualified-programs/",
      },
      {
        label: "Central Lincoln PUD — Residential Rebates",
        url: "https://clpud.org/energy-efficiency/residential-rebates/",
      },
      {
        label: "Central Lincoln PUD — Electric furnace conversion form",
        url: "https://directefficiency.com/clpud-air-source-heat-pump-ef-conversion-rebate/",
      },
      {
        label: "Central Lincoln PUD — Heat Pump Water Heaters",
        url: "https://clpud.org/energy-efficiency/residential-rebates/heat-pump-water-heaters/",
      },
      {
        label: "Clatskanie PUD — Residential Incentives",
        url: "https://www.clatskaniepud.com/energy-savings/residential-incentives/",
      },
      {
        label: "Columbia Basin Electric — Efficiency Programs",
        url: "https://cbec.cc/efficiency-programs",
      },
      {
        label: "Columbia River PUD — Residential Rebates",
        url: "https://www.crpud.net/ways-to-save/at-home/residential-rebates/",
      },
      {
        label: "Columbia River PUD — Ductless Heat Pumps",
        url: "https://www.crpud.net/ways-to-save/at-home/residential-rebates/heating-systems/ductless-heat-pumps/",
      },
      {
        label: "Columbia River PUD — Electric furnace conversion form",
        url: "https://directefficiency.com/crpud-air-source-heat-pump-rebate/",
      },
      {
        label: "Consumers Power — Rebates",
        url: "https://directefficiency.com/cpi-rebates/",
      },
      {
        label: "Coos-Curry Electric — Heat pump form, 2026 (PDF)",
        url: "https://ccec.coop/wp-content/uploads/CCEC-HVAC-Rebate-2026.pdf",
      },
      {
        label: "Coos-Curry Electric — Ductless form, 2026 (PDF)",
        url: "https://ccec.coop/wp-content/uploads/CCEC-DHP-Rebate-2026.pdf",
      },
      {
        label: "Coos-Curry Electric — Water heater form, 2026 (PDF)",
        url: "https://ccec.coop/wp-content/uploads/CCEC-HPWH-Rebate-2026.pdf",
      },
      {
        label: "Douglas Electric — Rebate Programs",
        url: "https://www.dec.coop/rebates/",
      },
      {
        label: "Douglas Electric — Electric furnace conversion form",
        url: "https://www.directefficiency.com/dec-air-source-heat-pump-rebate/",
      },
      {
        label: "Emerald PUD — Ducted Heat Pump Application",
        url: "https://www.epud.org/res-ducted-hp-inc/",
      },
      {
        label: "Emerald PUD — Ductless Heat Pump Application",
        url: "https://www.epud.org/residential-ductless-heat-pump-incentive-application/",
      },
      {
        label: "Emerald PUD — Heat Pump Water Heater Application",
        url: "https://www.epud.org/res-hpwh-inc/",
      },
      {
        label: "Emerald PUD — Split System Water Heater Application",
        url: "https://www.epud.org/res-split-system-hpwh-inc/",
      },
      {
        label: "Eugene Water & Electric Board — Ducted Heat Pumps",
        url: "https://www.eweb.org/rebates-and-savings/residential-incentives-rebates-loans-and-conservation/ducted-heat-pumps",
      },
      {
        label: "Eugene Water & Electric Board — Ductless Heat Pumps",
        url: "https://www.eweb.org/rebates-and-savings/residential-incentives-rebates-loans-and-conservation/ductless-heat-pump",
      },
      {
        label: "Eugene Water & Electric Board — Heat Pump Water Heaters",
        url: "https://www.eweb.org/rebates-and-savings/residential-incentives-rebates-loans-and-conservation/heat-pump-water-heaters",
      },
      {
        label: "Forest Grove Light & Power — Energy Efficiency Rebates",
        url: "https://or-forestgrove.civicplus.com/206/Energy-Efficiency-and-Conservation-Progr",
      },
      {
        label: "Hermiston Energy Services — Conservation Programs",
        url: "https://www.hermiston.gov/energy/page/conservation-programs",
      },
      {
        label: "Hood River Electric — Rebates",
        url: "https://hoodriver.coop/electric-service/rebates/",
      },
      {
        label: "Idaho Power — Ducted Air-Source Heat Pump",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/ducted-air-source-heat-pump-existing-homes/",
      },
      {
        label: "Idaho Power — Ductless Heat Pump",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/ductless-heat-pump-existing-homes/",
      },
      {
        label: "Idaho Power — Ground-Source Heat Pump",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/ducted-ground-source-heat-pump-existing-homes/",
      },
      {
        label: "Idaho Power — Heat Pump Water Heater",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/heat-pump-water-heater/",
      },
      {
        label: "Idaho Power — Rebate terms and conditions",
        url: "https://www.idahopower.com/ways-to-save/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/terms-conditions/",
      },
      {
        label: "Idaho Power — Proposed sale of its Oregon service area",
        url: "https://www.idahopower.com/accounts-service/oregon-frequently-asked-questions/",
      },
      {
        label: "Lane Electric — Heat Pump Program",
        url: "https://www.laneelectric.com/energy-efficiency/heat-pump-program/",
      },
      {
        label: "Lane Electric — Ductless Rebate Packet (PDF)",
        url: "https://www.laneelectric.com/wp-content/uploads/0-Regular-DHP-Packet-16.pdf",
      },
      {
        label: "Lane Electric — Income-Qualified Ductless Grant (PDF)",
        url: "https://www.laneelectric.com/wp-content/uploads/0-LI-DHP-Packet.pdf",
      },
      {
        label: "Lane Electric — Heat Pump Water Heaters",
        url: "https://www.laneelectric.com/energy-efficiency/heat-pump-water-heaters/",
      },
      {
        label: "McMinnville Water & Light — Rebates",
        url: "https://www.mc-power.com/energy-efficiency/energy-efficiency-rebates-incentives/",
      },
      {
        label: "Midstate Electric — Residential Incentives",
        url: "https://www.midstateelectric.coop/energy-efficiency/incentives/residential/",
      },
      {
        label: "Milton-Freewater — Residential Rebates",
        url: "https://www.mfcity.com/electric/page/residential-rebates",
      },
      {
        label: "Northern Wasco County PUD — Rebate list, July 2026 (PDF)",
        url: "https://www.nwascopud.org/wp-content/uploads/TEEUP-Measure-Resource-List-v10.3-072726.pdf",
      },
      {
        label: "Northern Wasco County PUD — Income-qualified rebate list, July 2026 (PDF)",
        url: "https://www.nwascopud.org/wp-content/uploads/IQEEUP-Measure-Resource-List-v5.3-072726.pdf",
      },
      {
        label: "Oregon Trail Electric — Rebates",
        url: "https://www.otec.coop/rebates",
      },
      {
        label: "Salem Electric — Incentives",
        url: "https://www.salemelectric.com/energy-efficiency/incentives/",
      },
      {
        label: "Springfield Utility Board — Ducted Heat Pumps",
        url: "https://www.subutil.com/conservation/for-your-home/rebates-loans/heat-pumps-ducted/",
      },
      {
        label: "Springfield Utility Board — Ductless Heat Pumps",
        url: "https://www.subutil.com/conservation/for-your-home/rebates-loans/ductless-heat-pumps/",
      },
      {
        label: "Springfield Utility Board — Heat Pump Water Heaters",
        url: "https://www.subutil.com/conservation/for-your-home/rebates-loans/heat-pump-water-heaters/",
      },
      {
        label: "Tillamook PUD — Residential Heat Pump Program",
        url: "https://www.tpud.org/ways-to-save/heat-pump-programs/residential-heat-pump-program/",
      },
      {
        label: "Tillamook PUD — Water Heater Rebates",
        url: "https://www.tpud.org/ways-to-save/appliance-water-heater-rebates/",
      },
      {
        label: "Umatilla Electric — Heat Pump Program",
        url: "https://www.umatillaelectric.com/energy-efficiency/residential-rebates-programs/heat-pump-hvac-program/",
      },
      {
        label: "Umatilla Electric — Heat Pump Water Heaters",
        url: "https://www.umatillaelectric.com/energy-efficiency/residential-rebates-programs/heat-pump-water-heater/",
      },
      {
        label: "Wasco Electric — Residential Rebates",
        url: "https://www.wascoelectric.com/rebates-energy-efficiency/residential-rebates/",
      },
      {
        label: "West Oregon Electric — Rebates",
        url: "https://www.westoregon.org/members/rebates/",
      },
      {
        label: "Oregon Housing and Community Services — Weatherization",
        url: "https://www.oregon.gov/ohcs/energy-weatherization/Pages/weatherization-services.aspx",
      },
      {
        label: "Oregon Housing and Community Services — Weatherization fact sheet, 2026 (PDF)",
        url: "https://www.oregon.gov/ohcs/energy-weatherization/Documents/factsheets/oliwap-factsheet-2026.pdf",
      },
      {
        label: "Portland — Cooling Portland",
        url: "https://www.portland.gov/bps/cleanenergy/heat-response-program",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit (25C)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS — Residential Clean Energy Credit (25D)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
    ],
  },

  WA: {
    stateCode: "WA",
    stateName: "Washington",
    status: "open",
    lastVerified: "2026-12-28",
    lastUpdated: "2027-01-01",
    summary:
      "Most Washington rebates come from the company that sends your electric or gas bill. PSE pays $1,500 for a heat pump, and up to $4,000 to replace gas heat if your income qualifies. Seattle City Light pays $1,250 or $1,500, Snohomish County PUD $1,800 or $2,500, Tacoma Power $1,000 or $2,000, Clark $500 to $1,250, and Pacific Power up to $2,500. Avista gives your contractor a discount of $300, $400 or $600. Many PUDs pay $600 to $1,560, and Chelan PUD pays up to $3,300. The state's HEAR money is open through local groups for incomes up to 150% of the area median. The federal HARP rebate, up to $8,000, is expected in February 2027. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "WA Commerce — State HEAR Program (open)",
        url: "https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/hear/",
      },
      {
        label: "WA Commerce — Federal HARP and HOMES rebates",
        url: "https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/ira-home-energy-rebates/",
      },
      {
        label: "Puget Sound Energy — Home heating rebates",
        url: "https://www.pse.com/en/rebates/heating",
      },
      {
        label: "Seattle City Light — Heat pump rebates",
        url: "https://citylight.seattle.gov/heat-pump",
      },
      {
        label: "Snohomish County PUD — Heating rebates",
        url: "https://www.snopud.com/save-energy/residential/rebates/heating/",
      },
      {
        label: "Avista — Heat pump discounts through contractors",
        url: "https://www.myavista.com/energy-savings/rebates-washington/hvac-and-water-heating-discounts",
      },
      {
        label: "Avista — New manufactured home rebate",
        url: "https://www.myavista.com/energy-savings/rebates-washington/single-family-energy-rebates-washington/washington-manufactured-home-rebate",
      },
      {
        label: "Clark Public Utilities — Heat pump program",
        url: "https://www.clarkpublicutilities.com/residential-customers/reduce-energy-waste-and-lower-your-bill/all-rebates-incentives/heat-pump-program/",
      },
      {
        label: "Tacoma Power — Heat pump rebates and loans",
        url: "https://www.mytpu.org/ways-to-save/for-my-home/heating-cooling/heat-pump/",
      },
      {
        label: "Pacific Power — Washington heat pump rebates",
        url: "https://wattsmartsavings.net/washington-residential/find-savings-heating-and-cooling/heat-pumps-wa/",
      },
      {
        label: "PSE — Replacing electric heat with a heat pump",
        url: "https://www.pse.com/en/rebates/heating/electric-resistance-to-air-source-heat-pump-conversion-rebate",
      },
      {
        label: "PSE — Replacing an old heat pump",
        url: "https://www.pse.com/en/rebates/heating/heat-pump-to-heat-pump-upgrade-rebate",
      },
      {
        label: "PSE — Heat pump with a gas furnace",
        url: "https://www.pse.com/en/rebates/heating/hybrid-heat-pump",
      },
      {
        label: "PSE — Replacing gas heat, income-qualified",
        url: "https://www.pse.com/en/rebates/heating/mi-heatpump",
      },
      {
        label: "PSE — Income-qualified gas replacement form (PDF)",
        url: "https://www.pse.com/-/media/PDFs/REBATES/8614_IncomeQualifiedFuelSwitchingHeatPumpRebate.pdf",
      },
      {
        label: "PSE — Manufactured home rebates",
        url: "https://www.pse.com/en/rebates/manufactured-homes",
      },
      {
        label: "PSE — Contractor discounts",
        url: "https://www.pse.com/en/rebates/heating/midstream-customer",
      },
      {
        label: "PSE — Heat pump water heaters",
        url: "https://www.pse.com/en/rebates/water-heating/heat-pump-water-heater-rebate",
      },
      {
        label: "PSE — Efficiency Boost",
        url: "https://www.pse.com/en/rebates/efficiency-boost",
      },
      {
        label: "Seattle City Light — Heat pump rebate requirements (PDF)",
        url: "https://www.seattle.gov/documents/Departments/CityLight/iEnergy/HeatPumpRebate_ProgramRequirements.pdf",
      },
      {
        label: "Seattle City Light — Contractor discounts and water heaters",
        url: "https://www.seattle.gov/city-light/residential-services/home-energy-solutions/heating-and-cooling-your-home",
      },
      {
        label: "Seattle City Light — Water heater rebate form",
        url: "https://formstack.io/A152A",
      },
      {
        label: "Seattle Clean Heat Program (oil-to-heat-pump rebates)",
        url: "https://www.seattle.gov/environment/climate-change/buildings-and-energy/seattles-clean-heat-program",
      },
      {
        label: "Seattle Clean Heat — Homeowner form (PDF)",
        url: "https://www.seattle.gov/documents/Departments/OSE/Building%20Energy/Clean%20Heat/Homeowner%20Participation%20Form_2026.pdf",
      },
      {
        label: "Seattle HomeWise — Weatherization Program",
        url: "https://www.seattle.gov/housing/homeowners/weatherization",
      },
      {
        label: "Energy Smart Eastside — Rebates",
        url: "https://www.energysmarteastside.org/rebates",
      },
      {
        label: "Energy Smart Eastside — Boost Program (closed)",
        url: "https://www.energysmarteastside.org/boost",
      },
      {
        label: "Energy Smart Eastside — Rental property rebates",
        url: "https://www.energysmarteastside.org/rebates-rental",
      },
      {
        label: "City of Shoreline — Energize Shoreline",
        url: "https://www.shorelinewa.gov/goelectric",
      },
      {
        label: "Northwest Native Chamber — Vancouver HEAR",
        url: "https://nwnc.org/hear/",
      },
      {
        label: "Snohomish County PUD — Installation standards 2026 (PDF)",
        url: "https://www.snopud.com/wp-content/uploads/2021/08/HP-Specs_2026.pdf",
      },
      {
        label: "Snohomish County PUD — Heat pump water heaters",
        url: "https://www.snopud.com/save-energy/residential/rebates/heat-pump-water-heaters/",
      },
      {
        label: "Snohomish County PUD — Installed water heater savings",
        url: "https://www.snopud.com/save-energy/residential/rebates/installed-water-heater-savings/",
      },
      {
        label: "Clark Public Utilities — Ductless heat pumps",
        url: "https://www.clarkpublicutilities.com/residential-customers/reduce-energy-waste-and-lower-your-bill/all-rebates-incentives/ductless-heat-pump-program/",
      },
      {
        label: "Clark Public Utilities — Heat pump water heaters",
        url: "https://www.clarkpublicutilities.com/residential-customers/reduce-energy-waste-and-lower-your-bill/all-rebates-incentives/heat-pump-water-heater-program/",
      },
      {
        label: "Tacoma Power — Program requirements, April 2026 (PDF)",
        url: "https://www.mytpu.org/wp-content/uploads/5060-Requirements-Up-to-4.pdf",
      },
      {
        label: "Tacoma Power — Heat pump water heaters",
        url: "https://www.mytpu.org/ways-to-save/for-my-home/hybrid-water-heater/",
      },
      {
        label: "Tacoma Power — Rental property loans",
        url: "https://www.mytpu.org/ways-to-save/for-rental-property-owners/income-qualified-rental-property-incentives/",
      },
      {
        label: "Pacific Power — Heat pump application (PDF)",
        url: "https://wattsmartsavings.net/wp-content/uploads/PP26-18_WA-HES_HEAT_PUMP_App.pdf",
      },
      {
        label: "Pacific Power — Heat pump water heaters",
        url: "https://wattsmartsavings.net/washington-residential/find-savings-plumbing-and-water-heating/heat-pump-water-heaters/",
      },
      {
        label: "Pacific Power — Planned Changes for January 1, 2027 (PDF)",
        url: "https://wattsmartsavings.net/wp-content/uploads/Staff-Comments_WA-WSH-planned-modifications-for-01012027-eblast.pdf",
      },
      {
        label: "Benton PUD — Residential Rebates",
        url: "https://www.bentonpud.org/rebates-savings/rebates/residential-rebates",
      },
      {
        label: "Benton PUD — Low-Income Home Rebates",
        url: "https://www.bentonpud.org/rebates-savings/rebates/low-income-home-rebates",
      },
      {
        label: "Clallam County PUD — Residential Rebates",
        url: "https://www.clallampud.net/ways-to-save/rebates-incentives/residential/",
      },
      {
        label: "Chelan PUD — Heat pump rebates",
        url: "https://www.chelanpud.org/conservationhome/residential/heat-pump-rebates",
      },
      {
        label: "Chelan PUD — Income-qualified rebates",
        url: "https://www.chelanpud.org/conservationhome/residential/income-qualified-rebate-program",
      },
      {
        label: "Chelan PUD — Heat pump water heaters",
        url: "https://www.chelanpud.org/conservationhome/residential/heat-pump-water-heater-rebates",
      },
      {
        label: "Cowlitz PUD — Residential Efficiency Programs",
        url: "https://www.cowlitzpud.org/efficiency/residential-programs/residential-efficiency-programs/",
      },
      {
        label: "Cowlitz PUD — Heat pump application (PDF)",
        url: "https://www.cowlitzpud.org/wp-content/uploads/HVAC-Rebate-Application_Eff20260801.pdf",
      },
      {
        label: "Cowlitz PUD — State HEAR program",
        url: "http://www.cowlitzpud.org/hear-grant",
      },
      {
        label: "Grant PUD — Rebates",
        url: "https://www.grantpud.org/rebates",
      },
      {
        label: "Franklin PUD — Rebates",
        url: "https://www.franklinpud.com/programs-services/energy-efficiency/rebates-incentive-programs/",
      },
      {
        label: "Grays Harbor PUD — Heating and cooling",
        url: "https://www.ghpud.org/energy-efficiency/residential-programs/heating-cooling/",
      },
      {
        label: "Inland Power & Light — Heat Pumps",
        url: "https://www.inlandpower.com/heat-pumps",
      },
      {
        label: "Inland Power & Light — State HEAR program",
        url: "https://www.inlandpower.com/hear-program",
      },
      {
        label: "Inland Power & Light — Hybrid Water Heaters",
        url: "https://www.inlandpower.com/hybrid-water-heaters",
      },
      {
        label: "Lewis County PUD — Ducted Heat Pumps",
        url: "https://www.lcpud.org/save-energy/ducted-heat-pumps/",
      },
      {
        label: "Lewis County PUD — Ductless Heat Pumps",
        url: "https://www.lcpud.org/save-energy/ductless-heat-pumps/",
      },
      {
        label: "Lewis County PUD — Heat Pump Water Heaters",
        url: "https://www.lcpud.org/energy-efficiency/rebates/residential/heat-pump-water-heaters/",
      },
      {
        label: "Lewis County PUD — Lower-income program (waitlist)",
        url: "https://www.lcpud.org/energy-efficiency/income-qualified/",
      },
      {
        label: "Mason County PUD 3 — Heat pumps",
        url: "https://www.pud3.org/heat-pump-incentives/",
      },
      {
        label: "Mason County PUD 3 — Ductless heat pumps",
        url: "https://www.pud3.org/ductless-heat-pump-incentives/",
      },
      {
        label: "Modern Electric Water Company — Rebates",
        url: "https://directefficiency.com/modern-rebates/",
      },
      {
        label: "Peninsula Light — Heat pumps",
        url: "https://www.penlight.org/energy-efficiency/incentives/heat-pump-incentives/",
      },
      {
        label: "Pend Oreille PUD — Rebates and Incentives",
        url: "https://popud.org/your-account/save-energy-2/rebates-and-incentives",
      },
      {
        label: "City of Richland — Rebates and programs",
        url: "https://www.richlandwa.gov/departments/energy-services/energy-efficiency/residential-programs-and-rebates",
      },
      {
        label: "City of Richland — Rebate checklist (PDF)",
        url: "https://www.richlandwa.gov/home/showpublisheddocument/4026/639100481455170000",
      },
      {
        label: "Cascade Natural Gas — Home rebates",
        url: "https://www.cngc.com/energy-efficiency/residential-rebate-offerings/",
      },
      {
        label: "NW Natural — Rebates and offers",
        url: "https://www.nwnatural.com/ways-to-save/rebates-offers",
      },
      {
        label: "Energy Trust of Oregon — Washington home incentives",
        url: "https://energytrust.org/fact-sheets/washington-cash-incentives-single-family-homes",
      },
      {
        label: "Spokane County — HEAR rebates",
        url: "https://www.spokanecounty.gov/5727/Home-Electrification-Appliance-Rebates-H",
      },
      {
        label: "WA Commerce — Weatherization",
        url: "https://www.commerce.wa.gov/weatherization/",
      },
      {
        label: "DOE Program Notice 26-2",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "ENERGY STAR — Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS 25D (expired)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "Ballotpedia News — Initiative 2066 ruling (September 2026)",
        url: "https://news.ballotpedia.org/2026/09/18/washington-supreme-court-overturns-natural-gas-initiative-approved-by-voters-in-2024/",
      },
    ],
  },

  NY: {
    stateCode: "NY",
    stateName: "New York",
    status: "open",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-25",
    summary:
      "NYS Clean Heat pays up to $14,000 for an air-source heat pump and $40,000 for geothermal. Since September 1, 2026, the top amounts go to weatherized homes, and other single-family homes of 1,000 square feet or more get $7,000–$9,000 when they remove the old fossil system. EmPower+ helps households under 80% of median income, but generally not homes that heat with natural gas. PSEG Long Island pays $4,000–$7,500, and many village utilities have their own rebates. A 25% geothermal tax credit (max $10,000) is still open. Federal 25C/25D expired Dec 31, 2025.",
    sources: [
      {
        label: "NYS Clean Heat — Program Manual v3 (September 2026)",
        url: "https://visionelements.customerapplication.com/Framework/Ny_statewide/NYS-Clean-Heat-Program-Manual.Pdf",
      },
      {
        label: "NYS Clean Heat — Contractor Toolkit (links the current manual)",
        url: "https://nyscleanheat.com/",
      },
      {
        label: "NYSERDA — NYS Clean Heat Program",
        url: "https://www.nyserda.ny.gov/All-Programs/Heat-Pump-Program",
      },
      {
        label: "NYSERDA — EmPower+",
        url: "https://www.nyserda.ny.gov/All-Programs/EmPower-New-York-Program",
      },
      // VERSION-ENCODED URL. The /uploads/2026/12/ path carries the revision, so a
      // reissued manual lands at a new path while this one keeps returning 200 —
      // the watch freezes healthy instead of failing. versionEncodedUrl() flags it
      // as a year/month upload path and it reports under VERSION-ENCODED URLS in
      // the scraper advisory; re-check the path whenever the manual is revised.
      // Basis for the income tiers, the caps, the SFP/HEAR exclusion and the
      // minimum-insulation gate on the NY page.
      {
        label: "NYSERDA — EmPower+ Program Manual (rev 12.21.2026)",
        url: "https://hpwescontractorsupport.com/wp-content/uploads/2026/12/EmPower-Program-Manual-12212026.pdf",
      },
      {
        label: "NYSERDA — EmPower+ offer for delivered-fuel homes (December 2026)",
        url: "https://hpwescontractorsupport.com/01012027-2/",
      },
      {
        label: "NYSERDA — Appliance Upgrade Program",
        url: "https://www.nyserda.ny.gov/All-Programs/Appliance-Upgrade-Program",
      },
      {
        label: "Con Edison — Heat Pump Incentives",
        url: "https://www.coned.com/en/save-money/rebates-incentives-tax-credits/rebates-incentives-tax-credits-for-residential-customers/electric-heating-and-cooling-technology-for-renters-homeowners/save-on-a-central-air-source-heat-pump",
      },
      {
        label: "National Grid — Electric Heating & Cooling",
        url: "https://www.nationalgridus.com/Upstate-NY-Home/Energy-Saving-Programs/Electric-Heating-Cooling",
      },
      {
        label: "Central Hudson — Heat Pump Incentives",
        url: "https://www.cenhud.com/en/my-energy/save-energy-money/residential-incentives/heatpumpincentives/",
      },
      {
        label: "Orange & Rockland — New York Savings Guide",
        url: "https://www.oru.com/en/save-money/rebates-incentives-credits/heat-pumps/ny-savings-guide",
      },
      {
        label: "PSEG Long Island — Heat Pump Rebates",
        url: "https://www.psegliny.com/en/saveenergyandmoney/homeefficiency/HomeComfort/HeatPumps/Rebates",
      },
      {
        label: "PSEG Long Island — Geothermal Rebates",
        url: "https://www.psegliny.com/en/saveenergyandmoney/GreenEnergy/Geothermal",
      },
      {
        label: "PSEG Long Island — Heat Pump Water Heaters",
        url: "https://www.psegliny.com/en/saveenergyandmoney/homeefficiency/HomeComfort/hpwh",
      },
      {
        label: "IEEP — Program options for village and city utilities",
        url: "https://www.meua.org/ieep/ieep-program-options/",
      },
      {
        label: "Village of Solvay — Heat Pump Rebate Form, October 2026 (PDF)",
        url: "https://solvayny.gov/wp-content/uploads/2026/10/Heat-Pump-Rebate-Sept2026.pdf",
      },
      {
        label: "Village of Endicott — Energy Efficiency Rebates",
        url: "https://endicottny.gov/news-announcements/village-of-endicott-electric-customers-may-qualify-for-energy-efficiency-rebates",
      },
      {
        label: "Village of Springville — Heat Pump Rebate Form, October 2026 (PDF)",
        url: "https://www.villageofspringvilleny.gov/content/IEEP%20Heat%20Pump%20Rebate%20Form%202026.pdf",
      },
      {
        label: "Otsego Electric Cooperative — Clean Heat Program",
        url: "https://www.otsegoec.coop/oec-clean-heat-program",
      },
      {
        label: "NYS Tax Department — Geothermal energy system credit",
        url: "https://www.tax.ny.gov/pit/credits/geothermal-energy-system-credit.htm",
      },
      {
        label: "NYS Homes and Community Renewal — Weatherization",
        url: "https://hcr.ny.gov/weatherization",
      },
      {
        label: "NYS Department of State — Building code notices",
        url: "https://dos.ny.gov/notice-adoption",
      },
      {
        label: "ENERGY STAR — Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "EIA — New York energy analysis",
        url: "https://www.eia.gov/states/NY/analysis",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  CT: {
    stateCode: "CT",
    stateName: "Connecticut",
    status: "open",
    lastVerified: "2026-09-18",
    lastUpdated: "2027-01-01",
    summary:
      "Connecticut heat pump incentives are active through Energize CT. In 2026, rebates ranged from $250–$1,500 per ton depending on system type and fuel switching; the Energy Optimization rate rose to $1,500/ton for all qualifying installs on September 1, 2026. Federal tax credits ended December 31, 2025. HEAR rebates are funded but not yet available. The 2027 amounts weren’t posted when we checked on December 28, 2026. The Smart-E Loan offer of 1.99% APR on 5-year terms was extended through March 31, 2027.",
    sources: [
      {
        label: "Energize CT — 2026 Residential Rebates: Air Source Heat Pump (PDF, rev 04/26)",
        url: "https://www.energizect.com/media/12241/download?inline=",
      },
      {
        label: "Energize CT — 2026 Residential Rebates: Energy Optimization (PDF, rev 09/26)",
        url: "https://www.energizect.com/media/19011/download?inline=",
      },
      {
        label: "Energize CT — Heat Pump Water Heater Rebates",
        url: "https://www.energizect.com/rebates-incentives/residential-water-heater/heat-pump",
      },
      {
        label: "Energize CT — Income-Eligible Programs (HES-IE)",
        url: "https://www.energizect.com/energy-evaluations/income-eligible-options",
      },
      {
        label: "CT DEEP — IRA Home Energy Rebate Programs (HEAR/HOMES status)",
        url: "https://portal.ct.gov/deep/energy/inflation-reduction-act-home-energy-rebate-programs",
      },
      {
        label: "ENERGY STAR — Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "Energize CT — IRA FAQ",
        url: "https://www.energizect.com/IRA-FAQ",
      },
      {
        label: "CT Green Bank — Smart-E Heat Pump Special Offer (1.99% APR, through March 31, 2027)",
        url: "https://www.ctgreenbank.com/smart-e-heat-pump-special-offer/",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  CO: {
    stateCode: "CO",
    stateName: "Colorado",
    status: "limited",
    lastVerified: "2026-12-27",
    lastUpdated: "2027-01-01",
    summary:
      "It depends on your electric company. Xcel pays $1,500 a ton for a cold-climate heat pump if you heat with gas, propane or oil, or $750 a ton if you heat with electricity, but most payments are paused until 2027. Black Hills, Colorado Springs, Efficiency Works, Holy Cross and many co-ops pay their own rebates. The state tax credit takes at least $333 off, and Power Ahead pays $1,500 in the Denver area. HEAR is closed for single-family homes, and federal tax credits have ended.",
    sources: [
      {
        label: "Colorado Energy Office — State heat pump tax credit",
        url: "https://energyoffice.colorado.gov/hptc",
      },
      {
        label: "Xcel Energy — 2026 Colorado rebate summary (effective October 1, 2026)",
        url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000VaKHh/LOhy1LXjBUFmC3Wtx5nXUMWKdLrID1qbswR8JUCuM8Q",
      },
      {
        label: "Black Hills Energy — Colorado electric rebates",
        url: "https://www.blackhillsenergy.com/efficiency-and-savings/residential-rebates/colorado-electric-residential-rebates",
      },
      {
        label: "Colorado Springs Utilities — Heating and cooling rebates",
        url: "https://www.csu.org/rebates-incentives/residential-hvac",
      },
      {
        label: "Efficiency Works — Home rebates and 2027 changes",
        url: "https://efficiencyworks.org/for-your-home-rebates-and-incentives/",
      },
      {
        label: "Holy Cross Energy — Residential rebates 2026",
        url: "https://www.holycross.com/member-programs/energy-efficiency-and-rebates/residential-rebates-2026",
      },
      {
        label: "United Power — Heat pump rebates",
        url: "https://www.unitedpower.com/heat-pumps",
      },
      {
        label: "Power Ahead Colorado — Rebate program overview",
        url: "https://poweraheadcolorado.org/resources/rebate-program-overview",
      },
      {
        label: "Power Ahead Colorado — Cost guide for heat pumps",
        url: "https://poweraheadcolorado.org/resources/homes/cost-summary-guide",
      },
      {
        label: "Colorado Energy Office — Home Energy Rebates (HEAR and HER)",
        url: "https://energyoffice.colorado.gov/home-energy-rebates",
      },
      {
        label: "Colorado Energy Office — Rebates for single-family and mobile homes",
        url: "https://energyoffice.colorado.gov/home-energy-rebates-single-family",
      },
      {
        label: "Colorado Energy Office — Home Energy Rebates FAQ",
        url: "https://energyoffice.colorado.gov/ira-rebate-faq",
      },
      {
        label: "Colorado Energy Office — HEAR dashboard",
        url: "https://energyoffice.colorado.gov/hear-dashboard",
      },
      {
        label: "Colorado Energy Office — Weatherization Assistance Program",
        url: "https://energyoffice.colorado.gov/weatherization-assistance-program",
      },
      {
        label: "U.S. Department of Energy — Program Notice 26-2 (May 29, 2026)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Xcel Energy — Colorado heat pumps",
        url: "https://co.my.xcelenergy.com/s/residential/heating-cooling/heat-pumps",
      },
      {
        label: "Xcel Energy — Mountain Energy Project rebate sheet",
        url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000KhHbZ/EfWQTuW7eTTtuMLBJ6Od9LCDCGeYeKipysIrYjtSeps",
      },
      {
        label: "Xcel Energy — Colorado heating and cooling application and rules",
        url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000AUDyC/0dmQWYtv_X1xTo.8xA3XPFWcAPxoV66sQ7JZm6TiVwU",
      },
      {
        label: "Xcel Energy — Mountain Energy Project application and rules",
        url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000IlbjJ/w5Tj7e76UTpX3aYesccoDhdrT5g7c0Nx7.sk9Shfl0c",
      },
      {
        label: "Xcel Energy — Mountain Energy Project",
        url: "https://co.my.xcelenergy.com/s/residential/home-rebates/mep-rebates",
      },
      {
        label: "Xcel Energy — Financing",
        url: "https://co.my.xcelenergy.com/s/residential/home-rebates/energy-efficiency-financing",
      },
      {
        label: "Xcel Energy — Home Energy Squad",
        url: "https://co.my.xcelenergy.com/s/residential/home-services/home-energy-squad",
      },
      {
        label: "Xcel Energy — Income-qualified Home Energy Squad",
        url: "https://xcelenergycores.clearesult.com/income-qualified",
      },
      {
        label: "Black Hills Energy — 2027 standard rebate form (PDF)",
        url: "https://www.blackhillsenergy.com/sites/blackhillsenergy.com/files/2027-COE-EE-Residential-Precriptive-Rebate-App.pdf",
      },
      {
        label: "Black Hills Energy — Electrification rebates (PDF, January 2026)",
        url: "https://www.blackhillsenergy.com/sites/blackhillsenergy.com/files/COE_Residential_Beneficial_Electification_Rebate_Application.pdf",
      },
      {
        label: "Black Hills Energy — Moderate-income program (PDF)",
        url: "https://www.blackhillsenergy.com/sites/blackhillsenergy.com/files/moderate-income-residential-catalog-application-coe.pdf",
      },
      {
        label: "Colorado Springs Utilities — 2026 rebate form (PDF)",
        url: "https://www.csu.org/hubfs/Document%20Library/RESRebateApplication.pdf?hsLang=en",
      },
      {
        label: "Colorado Springs Utilities — Rebate rules",
        url: "https://www.csu.org/rebates-incentives/residential-rules?hsLang=en",
      },
      {
        label: "Efficiency Works — Heating and cooling rebate amounts (PDF)",
        url: "https://efficiencyworks.org/wp-content/uploads/2025/02/EW_HVAC-Incentives.pdf",
      },
      {
        label: "Efficiency Works — 2026 program guide (PDF)",
        url: "https://efficiencyworks.org/wp-content/uploads/2025/02/Efficiency-Works-Residential-Programs-Guide-2026.pdf",
      },
      {
        label: "Holy Cross Energy — Rebate rules",
        url: "https://www.holycross.com/rebate-rules",
      },
      {
        label: "Holy Cross Energy — On-bill repayment",
        url: "https://www.holycross.com/member-programs/on-bill-repayments",
      },
      {
        label: "United Power — All rebates",
        url: "https://www.unitedpower.com/rebates",
      },
      {
        label: "Mountain View Electric — Heat pump rebates",
        url: "https://mvea.coop/save-energy-money/rebates/electric-heat-pump-rebates/",
      },
      {
        label: "Mountain View Electric — 2027 rebate guide (PDF)",
        url: "https://mvea.coop/wp-content/uploads/2026/12/2027_MVEA_RebateProductGuide.pdf",
      },
      {
        label: "Poudre Valley REA — Heating and cooling rebates",
        url: "https://pvrea.coop/for-members/rebates/heating-cooling-rebates/",
      },
      {
        label: "La Plata Electric — Heat pump rebates",
        url: "https://lpea.coop/heat-pump-rebatesmini-split-system-rebates",
      },
      {
        label: "La Plata Electric — Heat pump water heater rebates",
        url: "https://lpea.coop/heat-pump-water-heater-rebates",
      },
      {
        label: "La Plata Electric — Rebate limits",
        url: "https://lpea.coop/rebates",
      },
      {
        label: "CORE Electric Cooperative — Energy savings",
        url: "https://core.coop/energy-savings/",
      },
      {
        label: "DMEA — Energy efficiency",
        url: "https://www.dmea.com/efficiency",
      },
      {
        label: "Empire Electric — 2026 heat pump rebates",
        url: "https://eea.coop/2026-heat-pump-rebate-program-information",
      },
      {
        label: "Grand Valley Power — Energy efficiency",
        url: "https://www.gvp.org/energy-efficiency",
      },
      {
        label: "Gunnison County Electric — Rebates",
        url: "https://www.gcea.coop/energy-efficiency/rebates/",
      },
      {
        label: "Gunnison County Electric — Ducted heat pumps",
        url: "https://www.gcea.coop/ducted-air-source-heat-pump/",
      },
      {
        label: "Highline Electric — 2027 rebate guide (PDF)",
        url: "https://www.hea.coop/sites/default/files/2026-11/2027rebateguide.pdf",
      },
      {
        label: "Morgan County REA — Rebates",
        url: "https://www.mcrea.org/energy-efficiency-rebates",
      },
      {
        label: "Mountain Parks Electric — 2027 rebates",
        url: "https://mpei.com/rebates",
      },
      {
        label: "San Isabel Electric — Rebates",
        url: "https://siea.com/rebates/",
      },
      {
        label: "San Luis Valley REC — Rebate application (PDF)",
        url: "https://www.slvrec.com/sites/default/files/downloads/programs/SLV-REC_Energy_Efficiency_Rebate-26.pdf",
      },
      {
        label: "San Miguel Power — Rebates",
        url: "https://www.smpa.com/energy",
      },
      {
        label: "Sangre de Cristo Electric — Rebates",
        url: "https://www.myelectric.coop/energy-efficiency/energy-efficiency-credit-programs/",
      },
      {
        label: "Sangre de Cristo Electric — Heat pump rules (PDF, 2025)",
        url: "https://www.myelectric.coop/wp-content/uploads/heat-pump-pages-4-1.pdf",
      },
      {
        label: "Southeast Colorado Power — Rebates",
        url: "https://secpa.com/rebates",
      },
      {
        label: "Yampa Valley Electric — Rebates",
        url: "https://www.yvea.com/energy-efficiency/rebates/",
      },
      {
        label: "Fountain Utilities — City of Fountain",
        url: "https://fountain.colorado.gov/residents/fountain-utilities",
      },
      {
        label: "Tri-State — On-bill repayment",
        url: "https://tristate.coop/on-bill-repayment/",
      },
      {
        label: "The Colorado Sun — Heat pump rebates (February 2026)",
        url: "https://coloradosun.com/2026/02/19/heat-pump-colorado-rebates-contractors/",
      },
      {
        label: "Energy Outreach Colorado — CARE program",
        url: "https://www.energyoutreach.org/care/",
      },
      {
        label: "Colorado Department of Human Services — LEAP",
        url: "https://cdhs.colorado.gov/leap",
      },
      {
        label: "IRS — End dates for the 25C and 25D credits",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit (25C, expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS — Residential Clean Energy Credit (25D, expired)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "Empire Electric — 2026 heat pump rebate form",
        url: "https://www.eea.coop/form/2026-heat-pump-rebate",
      },
    ],
  },

  IL: {
    stateCode: "IL",
    stateName: "Illinois",
    status: "open",
    lastVerified: "2026-09-18",
    lastUpdated: "2026-12-29",
    summary:
      "Federal tax credits expired. Utility rebates are the primary incentive: ComEd up to $2,000 ducted, Ameren Illinois up to $900 ducted, MidAmerican up to $713. Illinois HEAR has not been processed by DOE; HOMES is awarded and awaiting approval for a two-agency pilot.",
    sources: [
      {
        label: "Illinois EPA — Energy Rebates",
        url: "https://epa.illinois.gov/topics/energy/energy-rebates.html",
      },
      {
        label: "ComEd — Heating & Cooling Rebates",
        url: "https://www.comed.com/ways-to-save/for-your-home/rebates-discounts/heating-cooling-discounts",
      },
      {
        label: "Ameren Illinois — HVAC Discounts",
        url: "https://amerenillinoissavings.com/residential/products-discounts-and-rebates/hvac-and-water-heating-discounts/",
      },
      {
        label: "MidAmerican Energy — Home Discounts",
        url: "https://www.midamericanenergy.com/home-discounts-and-rebates",
      },
      {
        label: "IRS — OBBB FAQs",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "EIA — Illinois State Profile",
        url: "https://www.eia.gov/state/analysis.php?sid=IL",
      },
    ],
  },

  TX: {
    stateCode: "TX",
    stateName: "Texas",
    status: "limited",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-26",
    summary:
      "Texas has no statewide heat pump rebate, so what you get depends on your electric utility. SWEPCO pays up to $3,500, Austin Energy $650–$1,600, and CPS Energy in San Antonio $90–$310 a ton. Many city utilities and co-ops have their own rebates. Oncor, AEP Texas, TNMP and Entergy Texas are closed for 2026. Federal tax credits ended December 31, 2025, and the state’s HOMES and HEAR rebates ($690 million) haven’t opened.",
    sources: [
      {
        label: "Austin Energy — heat pump rebate on its own",
        url: "https://austinenergy.com/energy-efficiency/rebates-incentives/residential/cooling-heating/ac",
      },
      {
        label: "Austin Energy — Home Energy Savings (whole-home project and loan)",
        url: "https://austinenergy.com/energy-efficiency/rebates-incentives/residential/home-improvements/home-energy-savings",
      },
      {
        label: "Velocity Credit Union — Austin Energy loans",
        url: "https://www.velocitycu.com/loans/austin-energy/",
      },
      {
        label: "Austin Energy — Weatherization Assistance",
        url: "https://austinenergy.com/energy-efficiency/rebates-incentives/residential/home-improvements/weatherization",
      },
      {
        label: "Austin Energy — heat pump water heater rebate",
        url: "https://austinenergy.com/energy-efficiency/rebates-incentives/residential/appliances-equipment/hp-water-heater",
      },
      {
        label: "CPS Energy — heating and cooling rebate amounts",
        url: "https://resi-savenow.cpsenergy.com/cps-energy/savings/hvac-rebates-specifications/",
      },
      {
        label: "CPS Energy — rebate application and dates (PDF)",
        url: "https://resi-savenow.cpsenergy.com/cps-energy/sites/cps-energy/files/2026-09/PY5_HeatingCoolingApp_Fillable.pdf",
      },
      {
        label: "CPS Energy — rebate questions and answers",
        url: "https://resi-savenow.cpsenergy.com/cps-energy/faq/",
      },
      {
        label: "CPS Energy — Casa Verde rebate amounts (PDF)",
        url: "https://www.cpsenergy.com/content/dam/corporate/en/Documents/casa-verde/Weatherization_Rebate_Incentive_Summary_102125_ADA.pdf",
      },
      {
        label: "CPS Energy — Casa Verde program manual (PDF)",
        url: "https://www.cpsenergy.com/content/dam/corporate/en/Documents/casa-verde/Casa_Verde_Weatherization_Program_Manual_ADA_81926.pdf",
      },
      {
        label: "SWEPCO — Texas HVAC Incentive Program",
        url: "https://www.swepcosolutions.com/programs/residential-programs/texas-hvac-incentive-program/",
      },
      {
        label: "SWEPCO — Texas water heater and appliance rebates",
        url: "https://swepcosolutions.com/rebates/texas/",
      },
      {
        label: "SWEPCO — Texas Weatherization Program",
        url: "https://www.swepcosolutions.com/programs/residential-programs/texas-weatherization-program/",
      },
      {
        label: "CenterPoint Energy — heating and cooling incentives (Houston)",
        url: "https://www.centerpointenergy.com/en-us/savings-solutions/energy-efficiency/heating-cooling",
      },
      {
        label: "El Paso Electric — Texas cooling and heat pump rebates",
        url: "https://www.epelectric.com/energy-efficiency/texas-residential-energy-efficiency-programs/texas-residential-energy-rebates-and-incentives/refrigerated-cooling",
      },
      {
        label: "El Paso Electric — 2026 rebate application (PDF)",
        url: "https://www.epelectric.com/el-paso-electric/uploads/2026_epe_tx_evap_refrigerated-air_rebate_app-july.pdf",
      },
      {
        label: "El Paso Electric — 2026 heat pump water heater application (PDF)",
        url: "https://www.epelectric.com/el-paso-electric/uploads/energy-efficiency/2026_epe_tx_hpwh_rebate_app.pdf",
      },
      {
        label: "Denton Municipal Electric — GreenSense program manual (PDF)",
        url: "https://www.cityofdenton.com/DocumentCenter/View/10308",
      },
      {
        label: "New Braunfels Utilities — rebates",
        url: "https://www.nbutexas.com/ways-to-save/rebates/",
      },
      {
        label: "New Braunfels Utilities — heat pump rebate application",
        url: "https://forms.nbutexas.com/Forms/rebate-air-conditioner-and-heat-pump-application",
      },
      {
        label: "Garland Power & Light — EnergySaver program",
        url: "https://www.gpltexas.org/save-energy-money/energysaver-program",
      },
      {
        label: "Garland Power & Light — rebate amounts and dates (PDF)",
        url: "https://www.gpltexas.org/home/showpublisheddocument/744/639264396674000000",
      },
      {
        label: "College Station Utilities — Energy Back rebates",
        url: "https://www.cstx.gov/living-here/utilities/energy-conservation-and-rebates/energy-back-rebates/",
      },
      {
        label: "Kerrville (KPUB) — rebates",
        url: "https://www.kpub.com/save-energy-money/",
      },
      {
        label: "Kerrville (KPUB) — 2027 heating and cooling application (PDF)",
        url: "https://www.kpub.com/wp-content/uploads/2026/10/KPUB_HVAC_Energy-Rebate-Application_2027.pdf",
      },
      {
        label: "Brownsville (BPUB) — Go Green rebates",
        url: "https://www.bpub.com/programs/go-green-rebates",
      },
      {
        label: "GVEC — heat pump rebate",
        url: "https://www.gvec.org/electric/hvac_rebate/",
      },
      {
        label: "Magic Valley Electric Cooperative — rebates",
        url: "https://www.magicvalley.coop/rebate/",
      },
      {
        label: "Wise Electric Cooperative — rebates",
        url: "https://www.wiseec.com/energy-services/rebates-savings/",
      },
      {
        label: "Farmers Electric Cooperative — rebates",
        url: "https://farmerselectric.coop/energy-solutions/rebates-incentives/",
      },
      {
        label: "Medina Electric Cooperative — rebates",
        url: "https://www.medinaec.org/rebates",
      },
      {
        label: "MidSouth Electric Co-op — rewards",
        url: "https://www.midsouthelectric.com/services/residential-services/energy-efficiency/midsouthrewards/",
      },
      {
        label: "United Cooperative Services — rebates",
        url: "https://ucs.net/rebate-programs",
      },
      {
        label: "Tri-County Electric Cooperative — rebates",
        url: "https://www.tcectexas.com/energy-efficiency-rebates",
      },
      {
        label: "Heart of Texas Electric Cooperative — rebates",
        url: "https://www.hotec.coop/rebates",
      },
      {
        label: "Bartlett Electric Cooperative — rebates",
        url: "https://www.bartlettec.coop/b-green-rebates",
      },
      {
        label: "Fayette Electric Cooperative — rebates",
        url: "https://fayette.coop/rebates",
      },
      {
        label: "Southwest Rural Electric — rebates",
        url: "https://swre.com/products-rebates",
      },
      {
        label: "Oncor — Home Energy Efficiency Program",
        url: "https://www.oncor.com/content/oncorwww/talot/en/home/get-started/residential/home-efficiency.html",
      },
      {
        label: "Oncor — 2026 program manual (PDF)",
        url: "https://www.oncor.com/content/dam/oncorwww/eepm/documents/residential-resources/2026/2026%20HEE%20SOP%20Program%20Manual%20final.pdf.coredownload.pdf",
      },
      {
        label: "Oncor — who gets paid",
        url: "https://www.oncor.com/content/oncorwww/talot/en/home/faq.html",
      },
      {
        label: "Oncor — Low-Income Weatherization",
        url: "https://www.oncor.com/content/oncorwww/talot/en/home/get-started/residential/weatherization.html",
      },
      {
        label: "AEP Texas — 2026 program manual (PDF)",
        url: "https://aeptxsaves.com/wp-content/uploads/2026-AEP-Texas-Combo-RSOP_HTR-Manual-v1.2.pdf",
      },
      {
        label: "AEP Texas — residential program",
        url: "https://aeptxsaves.com/residential-programs/residential-standard-offer/",
      },
      {
        label: "TNMP — 2026 program manual (PDF)",
        url: "https://tnmp.com/sites/default/files/inline-images/2026%20RESHTR%20Program%20Manual%20Updated_0.pdf",
      },
      {
        label: "Entergy Texas — heat pump amounts",
        url: "https://www.entergytexas.com/energyefficiency/residential/hvac",
      },
      {
        label: "Entergy Texas — 2026 program guide (PDF)",
        url: "https://www.entergytexas.com/wp-content/uploads/EntergyTexas_2026-Distributed-Products-Program-HVAC-Program-Guide.pdf",
      },
      {
        label: "CoServ — energy saving programs",
        url: "https://www.coserv.com/energy-solutions/energy-savings/energy-saving-programs/",
      },
      {
        label: "SECO — HOMES and HEAR rebates",
        url: "https://comptroller.texas.gov/programs/seco/funding/ira/",
      },
      {
        label: "SECO — warning about signing early",
        url: "https://comptroller.texas.gov/programs/seco/",
      },
      {
        label: "U.S. Department of Energy — state rebate allocations",
        url: "https://www.energy.gov/articles/biden-harris-administration-announces-state-and-tribe-allocations-home-energy-rebate",
      },
      {
        label: "U.S. Department of Energy — HEAR Program Notice 26-2",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "U.S. Department of Energy — rebates for earlier work",
        url: "https://www.energy.gov/cmei/scep/slsc/home-energy-rebates-program/articles/doe-provides-states-and-territories-retroactive",
      },
      {
        label: "IRS — Section 25C credit (ended)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS — when the 25C and 25D credits ended",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "TDHCA — Weatherization Assistance Program",
        url: "https://www.tdhca.texas.gov/ca/wap",
      },
      {
        label: "TDHCA — weatherization state plan and income limit (PDF)",
        url: "https://www.tdhca.texas.gov/sites/default/files/community-affairs/wap/docs/25-DOE-WAP-StatePlan.pdf",
      },
      {
        label: "TDHCA — Comprehensive Energy Assistance Program",
        url: "https://www.tdhca.texas.gov/comprehensive-energy-assistance-program-ceap",
      },
    ],
  },

  NJ: {
    stateCode: "NJ",
    stateName: "New Jersey",
    status: "open",
    lastVerified: "2026-12-25",
    lastUpdated: "2027-01-01",
    summary:
      "All four electric utilities (PSE&G, JCP&L, Atlantic City Electric, and RECO) pay up to $10,000 to replace gas, oil, or propane heat with a heat pump. At PSE&G, JCP&L, and Atlantic City Electric, homes that already heat with electricity get $300–$2,000 for an air-source heat pump. Whole Home pays up to $7,500 for a package of upgrades, but each heat pump only gets paid for once. Federal HEAR/HOMES rebates haven't launched. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "PSE&G Whole Home Energy Solutions",
        url: "https://homeenergy.pseg.com/WHES",
      },
      {
        label: "NJNG Whole Home Energy Solutions (TES rebate schedule)",
        url: "https://www.savegreen.com/residential/whole-home-efficiency.aspx",
      },
      {
        label: "PSE&G HVAC Instant Rebates",
        url: "https://myhomeenergy.pseg.com/appliance-offers/heatingandcooling",
      },
      {
        label: "JCP&L HVAC Rebates (CLEAResult)",
        url: "https://residential.energysavenj.com/jersey-central/hvac/",
      },
      {
        label: "Atlantic City Electric HVAC Program",
        url: "https://homeenergysavings.atlanticcityelectric.com/residential/rebates/hvac-efficiency-program",
      },
      {
        label: "Rockland Electric — Heat Pump Rebates (New Jersey tab)",
        url: "https://www.oru.com/en/save-money/rebates-incentives-credits/heat-pumps/air-source",
      },
      {
        label: "NJ BPU — IRA HEAR/HOMES Funding ($185M)",
        url: "https://www.nj.gov/bpu/newsroom/2025/approved/20250127.html",
      },
      {
        label: "NJ Comfort Partners (Income-Eligible, via JCP&L)",
        url: "https://www.firstenergycorp.com/save_energy/save_energy_new_jersey/comfort-partners.html",
      },
      {
        label: "NJNG SAVEGREEN Heat Pump Rebates",
        url: "https://www.savegreen.com/applications/residential-applications/hvac-and-water-heating-rebate-application.aspx",
      },
      {
        label: "IRS — 25C/25D Expiration (OBBBA FAQ)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "JCP&L — HVAC rebate application, September 2026 (PDF)",
        url: "https://residential.energysavenj.com/jersey-central/sites/jersey-central/files/2026-10/rebate-hvac-application.pdf",
      },
      {
        label: "JCP&L — Clean Comfort application, June 2026 (PDF)",
        url: "https://jcpl.clearesult.com/media/wysiwyg/JCPL/0925_JCP_L_Res_Bldg_Decarb-Rebate_Application_2026.pdf",
      },
      {
        label: "Atlantic City Electric — Residential Electrification",
        url: "https://homeenergysavings.atlanticcityelectric.com/residential/electrification",
      },
      {
        label: "Atlantic City Electric — Electrification rebate application (PDF)",
        url: "https://homeenergysavings.atlanticcityelectric.com/sites/default/files/60395_ACE_Bldg_Decarb_Elec_App_Ph1_v4_RELEASE_508.pdf",
      },
      {
        label: "Snugg Pro — How NJ decarbonization and Whole Home rebates combine",
        url: "https://support.snuggpro.com/en/articles/12771909-nj-building-decarbonization-phase-1",
      },
      {
        label: "NJNG — Hybrid heating rebates (PDF)",
        url: "https://www.savegreen.com/pdf/01.31-t2-hybrid-decarb-flyer.pdf",
      },
      {
        label: "NJ BPU — FY2027 clean energy budget order (PDF)",
        url: "https://nj.gov/bpu/pdf/boardorders/2026/20260630/8B%20ORDER%20NJCEP%20Compliance%20Filings%20and%20Budgets%20FY27.pdf",
      },
    ],
  },

  MD: {
    stateCode: "MD",
    stateName: "Maryland",
    status: "open",
    lastVerified: "2026-09-17",
    lastUpdated: "2026-12-29",
    summary:
      "EmPOWER Maryland is the main incentive: whole-home electrification up to $15,000 (75% of cost) at BGE, Pepco, Delmarva and SMECO, and $10,000 at Potomac Edison. Without an audit, a cold-climate heat pump that replaces gas, oil or propane heat gets up to $3,000 at BGE, $3,500 at Pepco or Delmarva Power, and up to $5,700 at Potomac Edison. BGE and Potomac Edison say those amounts are for work installed by December 31, 2026. Montgomery County's Electrify MC adds up to $2,500, but only through Elysian Energy. Federal 25C/25D expired Dec 2025. Maryland's IRA rebates (HEAR and HERO, formerly HOMES) have DOE conditional approval only, with no launch date.",
    sources: [
      {
        label: "BGE Smart Energy — Heating & Cooling",
        url: "https://bgesmartenergy.com/residential/help-me-save/heating-cooling",
      },
      {
        label: "Pepco — HVAC Efficiency Program",
        url: "https://homeenergysavings.pepco.com/md/residential/hvac-efficiency-program",
      },
      {
        label: "Potomac Edison — Switch to Electric",
        url: "https://energysavemd-home.com/switch-to-electric-program/",
      },
      {
        label: "Potomac Edison — Home Performance",
        url: "https://energysavemd-home.com/home-performance/",
      },
      {
        label: "Delmarva Power — HVAC Efficiency",
        url: "https://homeenergysavings.delmarva.com/md/residential/hvac-efficiency-program",
      },
      {
        label: "SMECO — Heat Pump Water Heaters",
        url: "https://www.smeco.coop/energy-efficiency/residential-programs/appliance-rebates/heat-pump-water-heaters/",
      },
      {
        label: "MEA — IRA Rebates Status",
        url: "https://energy.maryland.gov/Pages/IRArebates.aspx",
      },
      {
        label: "MEA — Financial Resources & Incentives",
        url: "https://energy.maryland.gov/Pages/BuildingIncentives.aspx",
      },
      {
        label: "Montgomery County — Electrify MC",
        url: "https://www.montgomerycountymd.gov/DEP/energy/homes/electrify-mc.html",
      },
      {
        label: "DHCD — BeSMART Home Loans",
        url: "https://dhcd.maryland.gov/Energy-Home-Repair/pages/homeowner-loans/besmart.aspx",
      },
      {
        label: "IRS — 25C/25D Expiration (OBBBA FAQ)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "BGE — Switch to Electric",
        url: "https://bgesmartenergy.com/residential/electrification",
      },
      {
        label: "Pepco — Make The Switch to Electric",
        url: "https://homeenergysavings.pepco.com/md/residential/switch-to-electric",
      },
    ],
  },

  MI: {
    stateCode: "MI",
    stateName: "Michigan",
    status: "limited",
    lastVerified: "2026-08-22",
    lastUpdated: "2027-01-01",
    summary:
      "Michigan's MiHER program stopped taking new home applications on December 22, 2026, and expects to reopen in spring or early summer 2027. If you applied before then, your income papers were due December 31, 2026. If your income is already approved, your contractor can send a project proposal through January 6, 2027. Approved projects are still supported. Utility rebates, 2026 amounts: DTE Energy paid $150–$1,200 (electric-heat replacements only). Consumers Energy paid $300–$350 (existing-heat-pump replacements for ducted/GSHP). TCLP in Traverse City paid up to $3,000 per heat pump system. Ann Arbor A2ZERO's $4,000–$5,500 belongs to a 2025–26 program year that ended June 30, 2026; a new schedule was pending as of July 2026. Federal tax credits (25C/25D) ended December 31, 2025.",
    sources: [
      {
        label: "MiHER Home Energy Rebates (EGLE)",
        url: "https://www.michigan.gov/egle/about/organization/materials-management/energy/rfps-loans/home-energy-rebate-programs",
      },
      {
        label: "MiHER: How to Get Your Rebate",
        url: "https://www.michigan.gov/egle/about/organization/materials-management/energy/rfps-loans/home-energy-rebate-programs/get-rebate",
      },
      {
        label: "MiHER Program Status Notice (CLEAResult Help Center)",
        url: "https://mienergyrebates.clearesult.com/help-center",
      },
      {
        label: "MiHER Pause: Questions and Answers (EGLE)",
        url: "https://www.michigan.gov/egle/faqs/climate-and-energy/home-energy-rebates-program",
      },
      {
        label: "DTE Energy Heat Pump Rebates",
        url: "https://www.dteenergy.com/us/en/residential/save-money-energy/rebates-and-offers/air-conditioners.html",
      },
      {
        label: "Consumers Energy 2026 Qualifying Measures (PDF)",
        url: "https://www.consumersenergy.com/-/media/CE/Documents/residential/save-money-and-energy/rebates/hvac/res-programs.pdf",
      },
      {
        label: "TCLP — Residential Incentives",
        url: "https://www.tclp.org/residential-incentives/",
      },
      {
        label: "TCLP — 2026 rebate list (PDF)",
        url: "https://www.tclp.org/wp-content/uploads/2026/07/Energy-Rewards-Residential-Measures-Updated.pdf",
      },
      {
        label: "TCLP — On-bill financing",
        url: "https://www.tclp.org/on-bill-financing/",
      },
      {
        label: "Lansing BWL 2026 Rebate Application",
        url: "https://www.lbwl.com/sites/default/files/documents/BWL%20HES_Residential%20Application_2026_v01.09.pdf",
      },
      {
        label: "Ann Arbor A2ZERO Home Energy Rebates (2025–26 year closed June 30, 2026)",
        url: "https://www.a2gov.org/sustainability-innovations-home/sustainability-me/for-families-individuals/home-energy-rebates/",
      },
      {
        label: "Michigan Saves Financing",
        url: "https://michigansaves.org/home-energy-improvements/",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  PA: {
    stateCode: "PA",
    stateName: "Pennsylvania",
    status: "limited",
    lastVerified: "2026-12-28",
    lastUpdated: "2026-12-28",
    summary:
      "Most Pennsylvania rebates come from the company that sends your electric bill. FirstEnergy pays $750 or $1,000 for a ducted heat pump, and $1,500 to replace working electric resistance heat. UGI Electric pays $500, or $175 to $1,500 for a mini-split. PPL pays $225 or $325, or up to $475 at a lower income. PECO pays $150 to $300, and Duquesne Light takes $80 or $215 off. Some co-ops pay $100 to $500. The state's Penn Energy Savers rebate, up to $8,000, isn't open yet, and its site says spring 2027. The EAP rebate in the Philadelphia area is closed for now. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Penn Energy Savers — State HEAR and HOMES rebates (not open yet)",
        url: "https://www.pennenergysavers.com",
      },
      {
        label: "FirstEnergy — Heating and cooling rebates",
        url: "https://firstenergy.clearesult.com/rebates/hvac",
      },
      {
        label: "PECO — Heating and cooling rebates",
        url: "https://pecohomerebateprogram.com/heating-cooling-rebates.html",
      },
      {
        label: "PPL — Rebate site",
        url: "https://ppl.clearesult.com/",
      },
      {
        label: "Duquesne Light — Residential Instant Discounts",
        url: "https://dlcinstantdiscount.com/",
      },
      {
        label: "UGI Electric — Equipment rebates",
        url: "https://www.ugi.com/rebates-for-home/electric/equipment-rebate-program/",
      },
      {
        label: "United Electric Cooperative — Heat pumps",
        url: "https://unitedpa.com/heat-pumps",
      },
      {
        label: "Claverack Rural Electric Cooperative — Rebate programs",
        url: "https://claverack.com/rebate-programs",
      },
      {
        label: "Tri-County Rural Electric Cooperative — Rebates",
        url: "https://www.tri-countyrec.com/energy-star-appliances/",
      },
      {
        label: "Adams Electric Cooperative — U-Shift credits",
        url: "https://adamsec.coop/u-shift-u-save",
      },
      {
        label: "Penn Energy Savers — Customer questions",
        url: "https://www.pennenergysavers.com/customer-faqs",
      },
      {
        label: "Penn Energy Savers — Rebate amounts (contractor questions)",
        url: "https://www.pennenergysavers.com/contractor-faqs",
      },
      {
        label: "PA DEP — Penn Energy Savers status",
        url: "https://www.pa.gov/agencies/dep/residents/saving-energy/inflation-reduction-act",
      },
      {
        label: "DOE — Home Energy Rebates FAQ, September 2026 (posted by NASEO)",
        url: "https://www.naseo.org/Data/Sites/1/media/tknaseo/home-energy-rebates-faq-september-2026.pdf",
      },
      {
        label: "Penn Energy Savers — Contractor manual (August 2025)",
        url: "https://www.pennenergysavers.com/s/PennEnergySaversContractorParticipationManual82925.pdf",
      },
      {
        label: "FirstEnergy — HVAC rebate form (Rev. 12/01/2026)",
        url: "https://firstenergy.clearesult.com/media/wysiwyg/FEPA/1126_FEPA___RES_7912531_ResReb_HVAC_Fillable_Final.pdf",
      },
      {
        label: "FirstEnergy — Replacing electric heat with a heat pump",
        url: "https://firstenergy.clearesult.com/resistive-electric-heat-to-air-source-heat-pump",
      },
      {
        label: "FirstEnergy — Income-qualified programs",
        url: "https://home.energysavepa.com/firstenergy/eligibility-based-programs/",
      },
      {
        label: "PECO — Rebate application forms",
        url: "https://pecohomerebateprogram.com/rebate-download.html",
      },
      {
        label: "PECO — Water heating rebates",
        url: "https://pecohomerebateprogram.com/water-heating-rebates.html",
      },
      {
        label: "PPL — Air-source heat pump rebate form (June 2026)",
        url: "https://ppl.clearesult.com/media/wysiwyg/PPL/PY18_Rebate_Form_6.30.26_ASHP_FILL.pdf",
      },
      {
        label: "PPL — Income-based offers",
        url: "https://www.pplelectricsavings.com/ppl/income-based-offers",
      },
      {
        label: "PPL — Rebates overview (PDF, June 1, 2026)",
        url: "https://www.pplelectricsavings.com/ppl/media/allresrebates_612026.pdf",
      },
      {
        label: "Duquesne Light — Residential discount table (December 1, 2026)",
        url: "https://dlcinstantdiscount.com/wp-content/uploads/2026/12/DLC-Residential-HVAC-Product-Incentives-Customers-v261201.pdf",
      },
      {
        label: "UGI Electric — Rebate form (2026)",
        url: "https://www.ugi.com/wp-content/uploads/2026/03/ResidentialHVACApplication_2026_v1.pdf",
      },
      {
        label: "UGI Electric — All home rebates",
        url: "https://www.ugi.com/rebates-for-home/electric/",
      },
      {
        label: "Duquesne Light — Income-eligible energy assessment",
        url: "https://duquesnelight.com/account-billing/payment-assistance/income-eligible-energy-assessment",
      },
      {
        label: "UGI — Low Income Usage Reduction Program",
        url: "https://www.ugi.com/assistance-programs/liurp/",
      },
      {
        label: "EAP — Fall 2026 rebate round (closed)",
        url: "https://www.eap.org/rebate/2026-hvac-rebate",
      },
      {
        label: "Philadelphia Energy Authority — Built to Last",
        url: "https://philaenergy.org/programs/residents-communities/built-to-last-process/",
      },
      {
        label: "Philadelphia Energy Authority — January 2026 board update (heat pump pilot)",
        url: "https://philaenergy.org/wp-content/uploads/2026/08/PEA-FY26-Q2-Board-Overview.pptx.pdf",
      },
      {
        label: "Philadelphia Energy Authority — July 2026 board update",
        url: "https://philaenergy.org/wp-content/uploads/2026/08/PEA-FY26-Q4-Board-Overview.pdf",
      },
      {
        label: "Columbia Gas of Pennsylvania — Rebates",
        url: "https://www.columbiagaspa.com/energy-efficiency/for-your-home/available-rebates",
      },
      {
        label: "PGW — Home rebates",
        url: "https://pgwenergysense.com/residential-rebates/",
      },
      {
        label: "PHFA — HEELP loan",
        url: "https://www.phfa.org/programs/repairs/heelp.aspx",
      },
      {
        label: "NEIF — KEEP Home Energy Loan",
        url: "https://www.neifund.org/keepenergyloan/",
      },
      {
        label: "PA DCED — Weatherization income limits",
        url: "https://dced.pa.gov/housing-and-development/weatherization/income-eligibility/",
      },
      {
        label: "PA DHS — LIHEAP 2026–27 facts for customers",
        url: "https://www.pa.gov/content/dam/copapwp-pagov/en/dhs/documents/providers/documents/liheap-vendors/2026-2027-liheap-important-facts-for-customers.pdf",
      },
      {
        label: "PA DHS — LIHEAP income limits",
        url: "https://www.pa.gov/agencies/dhs/resources/liheap",
      },
      {
        label: "PA PUC — Act 129 programs, 2026 to 2031",
        url: "https://www.puc.pa.gov/press-release/2025/puc-approves-next-phase-of-state-energy-efficiency-program-06182025",
      },
      {
        label: "PA PUC — UGI Electric's voluntary program",
        url: "https://www.puc.pa.gov/electricity/voluntary-electric-eec-programs/",
      },
    ],
  },

  VA: {
    stateCode: "VA",
    stateName: "Virginia",
    status: "limited",
    lastVerified: "2026-12-25",
    lastUpdated: "2027-01-01",
    summary:
      "Federal tax credits expired Dec 31, 2025. Virginia's HEAR and HOMES rebates have not launched — Virginia Energy submitted updated application materials to DOE in September 2026 and gives no launch date. Utility rebates are the main incentive: Washington Gas pays up to $1,500 for a dual-fuel heat pump replacing central AC, Dominion Energy pays $1,000–$1,500 to replace electric baseboard heat with an air-source heat pump, and Appalachian Power pays $300–$400 for mini-splits. Dominion's and Appalachian Power's current programs end Dec 31, 2026, and 2027 amounts aren't posted. None of the 11 electric cooperatives we checked lists its own heat pump rebate, but customers of Powell Valley Electric Cooperative and BVU Authority can use TVA's rebates. Income-qualified households can get free upgrades through WAP and Dominion's Income and Age Qualifying program.",
    sources: [
      {
        label: "Virginia Energy — Home Energy Rebates FAQ",
        url: "https://www.energy.virginia.gov/energy-efficiency/HomeEnergyRebatesFrequentlyAskedQuestions.shtml",
      },
      {
        label: "ENERGY STAR — Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "IRS — OBBBA FAQ (25C/25D Expiration)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "Dominion Energy Savings — Water & Energy Rebates",
        url: "https://www.domsavings.com/home-program/water-energy-rebate",
      },
      {
        label: "Washington Gas — VA Home Heating Rebates",
        url: "https://wgsmartsavings.com/programs-rebates/va/home-heating",
      },
      {
        label: "Appalachian Power — TakeCharge VA Rebates",
        url: "https://takechargeva.com/rebates",
      },
      {
        label: "Virginia DHCD — Weatherization Assistance Program",
        url: "https://www.dhcd.virginia.gov/wx",
      },
      {
        label: "Charlottesville — Retrofit Mini Grant",
        url: "https://www.charlottesville.gov/m/newsflash/home/detail/2241",
      },
      {
        label: "Virginia Energy Sense — Incentives & Rebates",
        url: "https://www.virginiaenergysense.org/incentives-and-rebates/",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit (25C)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS — Residential Clean Energy Credit (25D)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "U.S. DOE — Home Energy Rebate Programs",
        url: "https://www.energy.gov/scep/home-energy-rebate-programs",
      },
      {
        label: "Dominion Energy — Home Energy Evaluation Program",
        url: "https://domsavings.com/home-program/home-energy-evaluation",
      },
      {
        label: "Dominion Energy — Home Energy Evaluation Measures Chart (v0826)",
        url: "https://cdn.prod.website-files.com/65958228b169b942d36366af/6ac9495e3480e78342e0b7a8_DEV-DENC_HEEP_Measures_Chart_v0826_7-29-26.pdf",
      },
      {
        label: "Dominion Energy — Heat Pump Upgrade Rebate Application (v0625)",
        url: "https://cdn.prod.website-files.com/65958228b169b942d36366af/684c7ffc6017392cafea9195_DEV-HEEP-2HPUP_v0625_Writable.pdf",
      },
      {
        label: "Dominion Energy — Income & Age Qualifying Program",
        url: "https://www.dominionenergy.com/virginia/save-energy/income-and-age-qualifying-home-improvements",
      },
      {
        label: "Dominion Energy — EnergyShare",
        url: "https://www.dominionenergy.com/virginia/billing/billing-options/energyshare",
      },
      {
        label: "Appalachian Power — Efficient Products Program",
        url: "https://takechargeva.com/programs/for-your-home/efficient-products-program-appliances",
      },
      {
        label: "Appalachian Power — Home Performance Program",
        url: "https://takechargeva.com/programs/for-your-home/home-performance-home-energy-assessments",
      },
      {
        label: "Appalachian Power — Home Performance Incentive Guide (JAN26)",
        url: "https://takechargeva.com/resources/docs/HP-Customer-Incentive-Guide-JAN26.pdf",
      },
      {
        label: "Harrisonburg Electric Commission — Energy Save & Earn Rebate",
        url: "https://www.harrisonburgelectric.com/programs/energy-save-earn-rebate/",
      },
      {
        label: "TVA EnergyRight — Residential Rebates",
        url: "https://energyright.com/residential/rebates/",
      },
      {
        label: "Charlottesville — Residential Retrofit Mini-Grant",
        url: "https://www.charlottesville.gov/1916/Residential-Retrofit-Mini-Grant",
      },
      {
        label: "Columbia Gas of Virginia — Energy Efficiency Rebates",
        url: "https://www.columbiagasva.com/energy-efficiency/for-your-home/available-rebates",
      },
      {
        label: "Virginia Natural Gas — Rebates",
        url: "https://www.virginianaturalgas.com/residential/ways-to-save/rebates.html",
      },
      {
        label: "EIA — Home Heating Fuels by State (2020 survey)",
        url: "https://www.eia.gov/consumption/residential/data/2020/state/pdf/State%20Space%20Heating%20Fuels.pdf",
      },
    ],
  },

  RI: {
    stateCode: "RI",
    stateName: "Rhode Island",
    status: "open",
    lastVerified: "2026-07-14",
    lastUpdated: "2026-12-29",
    summary:
      "Clean Heat RI covers up to 60% of heat pump costs (max $11,500) and is the primary incentive available in 2026. Rhode Island Energy adds smaller per-ton rebates. Federal tax credits are gone, and HEAR does not cover heat pump HVAC systems in Rhode Island (only electrical upgrades and appliances).",
    sources: [
      {
        label: "Clean Heat RI — OER",
        url: "https://energy.ri.gov/heating-cooling/clean-heat-ri",
      },
      {
        label: "Clean Heat RI Incentives",
        url: "https://cleanheatri.com/resources/incentives/",
      },
      {
        label: "RI Energy — Electric Heating & Cooling Rebates",
        url: "https://www.rienergy.com/site/ways-to-save/save-money-with-rebates-and-incentives/electric-heating-and-cooling",
      },
      {
        label: "HEAR/HOMES — RI OER",
        url: "https://energy.ri.gov/energy-incentives/home-energy-rebate-programs",
      },
      {
        label: "RI OER — Moderate-income HEAR pilot announcement (May 11, 2026)",
        url: "https://energy.ri.gov/press-releases/rhode-island-office-energy-resources-announces-expansion-home-electrification-and",
      },
      {
        label: "RI OER — HOMES program (multifamily)",
        url: "https://energy.ri.gov/incentives/home-owner-managing-energy-savings-homes-program",
      },
      {
        label: "IRS — 25C/25D Expiration (OBBBA FAQ)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "Green Energy Consumers Alliance — RI",
        url: "https://www.greenenergyconsumers.org/heatpumps/Incentives",
      },
      {
        label: "Capital Good Fund — DoubleGreen",
        url: "https://capitalgoodfund.org/loans/weatherization/",
      },
    ],
  },

  VT: {
    stateCode: "VT",
    stateName: "Vermont",
    status: "open",
    lastVerified: "2026-09-25",
    lastUpdated: "2027-01-01",
    summary:
      "Vermont heat pump rebates come from Efficiency Vermont ($1,200–$2,200 ducted; ductless $375–$475 per system, not per head) and utility-specific programs. Burlington Electric lists up to $5,250 for income-qualified ducted systems installed in 2027, down from $7,950 in 2026. GMP income bonus adds $2,200/condenser for ≤80% AMI households. Federal 25C/25D ended Dec 31, 2025. HEAR ($29.2M) is on pause.",
    sources: [
      {
        label: "Efficiency Vermont — Heat Pump Rebates",
        url: "https://www.efficiencyvermont.com/rebates/list/heat-pump-heating-cooling-system",
      },
      {
        label: "Efficiency Vermont — Ducted Heat Pumps",
        url: "https://www.efficiencyvermont.com/rebates/list/centrally-ducted-heat-pumps",
      },
      {
        label: "Efficiency Vermont — VPPSA Member Utility Offers",
        url: "https://www.efficiencyvermont.com/vppsa",
      },
      {
        label: "Green Mountain Power — Heat Pump Programs",
        url: "https://greenmountainpower.com/rebates-programs/home-and-yard/heat-pump/",
      },
      {
        label: "Burlington Electric Department — Heat Pumps",
        url: "https://www.burlingtonelectric.com/heatpumps/",
      },
      {
        label: "Vermont Electric Cooperative — Energy Transformation",
        url: "https://vermontelectric.coop/energy-transformation-programs",
      },
      {
        label: "Vermont Gas Systems — Residential Rebates",
        url: "https://vgsvt.com/energy-efficiency/residential-services/rebates-financing/",
      },
      {
        label: "VT Dept of Public Service — IRA Home Energy Rebates",
        url: "https://publicservice.vermont.gov/efficiency/inflation-reduction-act-bolster-vermont-weatherization-and-electrification-efforts",
      },
      {
        label: "VT Dept of Public Service — Home Energy Rebate Briefing (Allocations)",
        url: "https://publicservice.vermont.gov/sites/dps/files/documents/PSD_Proposal_Homes_and_Hear_Briefing.pdf",
      },
      {
        label: "VT DCF — Weatherization Assistance Program",
        url: "https://dcf.vermont.gov/benefits/weatherization",
      },
      {
        label: "Efficiency Vermont — Home Energy Loan",
        url: "https://www.efficiencyvermont.com/services/financing/homes/home-energy-loan",
      },
      {
        label: "IRS — OBBBA FAQ (25C/25D Expiration)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  NH: {
    stateCode: "NH",
    stateName: "New Hampshire",
    status: "open",
    lastVerified: "2026-09-06",
    lastUpdated: "2026-12-24",
    summary:
      "HEAR is open as Energy Saver NH: up to $8,000 for a heat pump for households at or below 150% AMI, including homes that keep an oil or propane system. NHSaves pays $250–$2,000/ton ($2,000/ton for replacing electric resistance heat, installed by December 30, 2026). The NE Heat Pump Accelerator adds $650/unit but shouldn't be counted with HEAR. Federal 25C/25D expired Dec 31, 2025. R-410A banned from NHSaves qualified list for 2026.",
    sources: [
      {
        label: "NHSaves — Heat Pumps & Central A/C",
        url: "https://nhsaves.com/residential/electric-heating-cooling-equipment/",
      },
      {
        label: "NHSaves — Heat Pump Water Heater",
        url: "https://nhsaves.com/residential/heat-pump-water-heater-2/",
      },
      {
        label: "NH DOE — HEAR Program",
        url: "https://www.energy.nh.gov/funding-opportunities/funding-opportunities-homeowners/home-electrification-and-appliance-rebates",
      },
      {
        label: "Energy Saver NH — HEAR program rules",
        url: "https://energysavernh.org/about-the-program/home-electrification-and-appliance-rebates-hear/",
      },
      {
        label: "Energy Saver NH — FAQ",
        url: "https://energysavernh.org/frequently-asked-questions/",
      },
      {
        label: "New Hampshire Bulletin — HEAR applications open (December 11, 2026)",
        url: "https://newhampshirebulletin.com/2026/12/11/state-now-accepting-applications-for-home-electrification-rebate-program/",
      },
      {
        label: "NH DOE — HOMES Program",
        url: "https://www.energy.nh.gov/funding-opportunities/funding-opportunities-homeowners/home-efficiency-rebates-program",
      },
      {
        label: "NH DOE — Rebates Hub",
        url: "https://www.energy.nh.gov/consumers/energy-efficiency/energy-efficiency-rebates-and-incentives",
      },
      {
        label: "NE Heat Pump Accelerator",
        url: "https://www.nehpa.org/",
      },
      {
        label: "NH DOE — Weatherization Assistance",
        url: "https://www.energy.nh.gov/consumers/help-energy-and-utility-bills/weatherization-assistance-program",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  WI: {
    stateCode: "WI",
    stateName: "Wisconsin",
    status: "limited",
    lastVerified: "2026-08-22",
    lastUpdated: "2026-12-28",
    summary:
      "Focus on Energy offers $400–$900 instant discounts for air-source heat pumps statewide. HEAR money is fully reserved, so don't count on it for a new heat pump. HOMES pays up to $10,000 for whole-home projects, depending on income and energy savings; ask an IRA Registered Contractor whether it can take yours. HEAR claims for self-installed equipment, such as a heat pump water heater, are accepted through February 28, 2027. Federal tax credits expired December 31, 2025.",
    sources: [
      {
        label: "Focus on Energy — Heating & Cooling",
        url: "https://focusonenergy.com/residential/heating-and-cooling",
      },
      {
        label: "Focus on Energy — IRA HEAR Program",
        url: "https://focusonenergy.com/ira-hear",
      },
      {
        label: "Focus on Energy — Home Energy Rebates (HOMES)",
        url: "https://focusonenergy.com/home-energy-rebates",
      },
      {
        label: "Focus on Energy — HOMES Amounts and Steps",
        url: "https://focusonenergy.com/ira-homes",
      },
      {
        label: "Focus on Energy — IRA Money Left (monthly report)",
        url: "https://focusonenergy.com/ira-resources",
      },
      {
        label: "Wisconsin PSC — Federal Funding",
        url: "https://psc.wi.gov/Pages/ServiceType/OEI/FederalFunding.aspx",
      },
      {
        label: "Wisconsin PSC — Heat Pumps",
        url: "https://psc.wi.gov/Pages/ServiceType/OEI/HeatPumps.aspx",
      },
      {
        label: "DOE — Home Energy Rebates Program Notice 26-2",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "IRS — 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  GA: {
    stateCode: "GA",
    stateName: "Georgia",
    status: "limited",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-24",
    summary:
      "HER whole-home rebates are open to every income: up to $4,000, or up to $16,000 under 80% AMI. HEAR no longer covers heat pumps, only wiring and panels done with an HER project. Georgia Power pays up to $1,500 to replace an electric furnace with a heat pump and up to $500 for a mini split. Co-op rebates run about $100\u2013$600. Federal 25C/25D credits expired Dec 2025.",
    sources: [
      {
        label: "Georgia\u2019s Home Energy Rebates (GEFA)",
        url: "https://energyrebates.georgia.gov/",
      },
      {
        label: "GEFA \u2014 HEAR Program Updates (reopened for wiring and panels only)",
        url: "https://energyrebates.georgia.gov/hear-program-updates",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "GEFA \u2014 HEAR Program Details",
        url: "https://energyrebates.georgia.gov/home-electric-appliance-rebates",
      },
      {
        label: "GEFA \u2014 Home Efficiency Rebates (HER)",
        url: "https://energyrebates.georgia.gov/home-efficiency-rebates",
      },
      {
        label: "GEFA \u2014 Rebates Dashboard",
        url: "https://energyrebates.georgia.gov/rebates-dashboard",
      },
      {
        label: "GEFA \u2014 Home Energy Rebates FAQ",
        url: "https://energyrebates.georgia.gov/faqs",
      },
      {
        label: "Georgia Power \u2014 Home Energy Improvement Program",
        url: "https://www.georgiapower.com/residential/solutions/home-solutions/heip.html",
      },
      {
        label: "Georgia Power \u2014 HEIP requirements and terms (PDF)",
        url: "https://www.georgiapower.com/content/dam/georgia-power/pdfs/programs/heip/HEIP_Preconditions_Requirements_2026.pdf",
      },
      {
        label: "Jackson EMC \u2014 Heat Pump Rebate",
        url: "https://www.jacksonemc.com/member-services/home-services/rebates-incentives-loans/heat-pump-rebate",
      },
      {
        label: "GreyStone Power \u2014 Rebate Requirements",
        url: "https://www.greystonepower.com/rebate-requirements",
      },
      {
        label: "Sawnee EMC \u2014 Rebates and Incentives",
        url: "https://sawnee.coop/rebates-and-incentives",
      },
      {
        label: "Central Georgia EMC \u2014 Residential Rebates",
        url: "https://www.cgemc.com/residential-rebates",
      },
      {
        label: "Walton EMC \u2014 Rebates",
        url: "https://www.waltonemc.com/residential/rebates/",
      },
      {
        label: "Cobb EMC \u2014 Energy Efficiency Incentive",
        url: "https://www.cobbemc.com/energy-efficiency-incentive",
      },
      {
        label: "Coweta-Fayette EMC \u2014 Home Rebates",
        url: "https://utility.org/energy-savings/",
      },
      {
        label: "Snapping Shoals EMC \u2014 Energy Efficiency Rebates",
        url: "https://ssemc.com/energy-efficiency-rebates",
      },
      {
        label: "Diverse Power \u2014 Rebates",
        url: "https://www.diversepower.com/energy-tools/rebates/",
      },
      {
        label: "Southern Rivers Energy \u2014 Rebates",
        url: "https://www.southernriversenergy.com/rebates",
      },
      {
        label: "Mitchell EMC \u2014 Consumer Rebates",
        url: "https://mitchellemc.com/customer-service/consumer-rebates",
      },
      {
        label: "Habersham EMC \u2014 Rebates",
        url: "https://www.habershamemc.com/energy-efficiency/energy-management/rebates/",
      },
      {
        label: "Jefferson Energy Cooperative \u2014 Products and rebates",
        url: "https://www.jec.coop/member-services/products/",
      },
      {
        label: "Marietta Power \u2014 Rebates & Incentives",
        url: "https://www.mariettaga.gov/765/Rebates-Incentives",
      },
      {
        label: "EPB \u2014 Home Energy Improvement Rebates",
        url: "https://epb.com/energy/save-energy-and-money/rebates-incentives/home-energy-improvement-rebates/",
      },
      {
        label: "GEFA \u2014 Weatherization Assistance Program",
        url: "https://gefa.georgia.gov/weatherization-assistance-program",
      },
      {
        label: "IRS 25C (expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "DOE Building America \u2014 Climate zones by county",
        url: "https://www.energy.gov/sites/prod/files/2015/10/f27/ba_climate_region_guide_7.3.pdf",
      },
      {
        label: "Georgia DCA \u2014 Current state minimum codes for construction",
        url: "https://dca.georgia.gov/community-assistance/construction-codes/current-state-minimum-codes-construction",
      },
    ],
  },

  HI: {
    stateCode: "HI",
    stateName: "Hawaii",
    status: "open",
    lastVerified: "2026-12-29",
    lastUpdated: "2027-01-01",
    summary:
      "On every island except Kauai, Hawaii Energy pays $400 to $550 for each mini-split that qualifies and $500 or $700 for a heat pump water heater, through June 30, 2027 or until the money runs out. On Kauai, KIUC pays $500 for a heat pump water heater, and $250 or $350 for a split air conditioner (ask if a heat pump counts). The state\u2019s eHale program (HEAR and HOMES) isn\u2019t open: its page says early 2027 in one place and that it can\u2019t estimate a date in another. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Hawaii Energy \u2014 2026\u201327 mini-split application",
        url: "https://hawaiienergy.com/wp-content/uploads/mini-split-app_fillable.pdf",
      },
      {
        label: "Hawaii State Energy Office \u2014 eHale Energy Saver Rebate Program",
        url: "https://energy.hawaii.gov/ehale-rebates/",
      },
      {
        label: "KIUC \u2014 Cooling and ventilation rebates",
        url: "https://kiuc.coop/cooling",
      },
      {
        label: "HGIA \u2014 GEM$ home energy efficiency financing",
        url: "https://gems.hawaii.gov/residential-energy-efficiency-applications/",
      },
      {
        label: "Hawaii DLIR \u2014 Weatherization Assistance Program",
        url: "https://labor.hawaii.gov/ocs/service-programs-index/weatherization-assistance-program/",
      },
      {
        label: "Department of Energy \u2014 Program Notice 26-2, the May 2026 HEAR changes",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "HHFDC \u2014 2026 income limits, Honolulu",
        url: "https://dbedt.hawaii.gov/hhfdc/2026/06/23/honolulu-county-income-rent-sales-price-guidelines-2026/",
      },
      {
        label: "Hawaii Energy \u2014 HVAC Rebates",
        url: "https://hawaiienergy.com/for-homes/rebates/hvac/",
      },
      {
        label: "Hawaii Energy \u2014 2026\u201327 central AC application",
        url: "https://hawaiienergy.com/wp-content/uploads/cac-retrofit-app_fillable.pdf",
      },
      {
        label: "Hawaii Energy \u2014 Home HVAC contractor rules",
        url: "https://hawaiienergy.com/clean-energy-allies/residential-hvac-participating-contractors/",
      },
      {
        label: "Hawaii Energy \u2014 Water Heating Rebates",
        url: "https://hawaiienergy.com/for-homes/rebates/water-heating/",
      },
      {
        label: "Hawaii Energy \u2014 Heat pump water heater guide",
        url: "https://hawaiienergy.com/for-homes/water-heating/heat-pump/",
      },
      {
        label: "Hawaii Energy \u2014 Heat pump water heater guide (PDF)",
        url: "https://hawaiienergy.com/wp-content/uploads/guide-to-heat-pump-water-heaters.pdf",
      },
      {
        label: "Hawaii Energy \u2014 2026\u201327 rebates announcement",
        url: "https://hawaiienergy.com/news/hawaii-energy-announces-2026-2027-rebates-to-help-residents-and-businesses-lower-energy-costs/",
      },
      {
        label: "KIUC \u2014 Split A/C rebate application",
        url: "https://kiuc.coop/sites/default/files/2025-03/splitacrebateapplication.pdf",
      },
      {
        label: "KIUC \u2014 Water heating programs",
        url: "https://kiuc.coop/solar-water-heating-programs",
      },
      {
        label: "KIUC \u2014 Heat pump water heater rebate form",
        url: "https://kiuc.coop/form/heat-pump-water-heater-rebate-pr",
      },
      {
        label: "Hawaii Energy \u2014 Appliance Rebates",
        url: "https://hawaiienergy.com/for-homes/rebates/appliances/",
      },
      {
        label: "Hawaii Energy \u2014 Energy Smart 4 Homes",
        url: "https://hawaiienergy.com/for-homes/energy-smart-4-homes/",
      },
      {
        label: "KIUC \u2014 Appliance programs",
        url: "https://kiuc.coop/appliance-programs",
      },
      {
        label: "KIUC \u2014 Commercial programs",
        url: "https://kiuc.coop/commercial-programs",
      },
      {
        label: "ENERGY STAR \u2014 Hawaii utility rebate list",
        url: "https://www.energystar.gov/dime?state_filter=Hawaii&page_number=1",
      },
      {
        label: "Hawaii State Energy Office \u2014 June 2026 newsletter, HEAR changes",
        url: "https://createsend.com/t/t-AFB9A209D3A25A602540EF23F30FEDED",
      },
      {
        label: "Hawaii State Energy Office \u2014 Rebates and incentives",
        url: "https://energy.hawaii.gov/rebates-and-incentives/",
      },
      {
        label: "Hawaii State Energy Office \u2014 February 2024 rebate plans",
        url: "https://energy.hawaii.gov/wp-content/uploads/2024/02/HSEO-HER-and-HEAR-Program-Overview.pdf",
      },
      {
        label: "Governor Green \u2014 HEAR Program Announcement",
        url: "https://governor.hawaii.gov/main/lowering-costs-for-working-class-families-the-home-electrification-and-appliance-rebates-hear-program/",
      },
      {
        label: "Public Law 117-169 \u2014 HEAR rebate limits, section 50122",
        url: "https://www.govinfo.gov/content/pkg/PLAW-117publ169/html/PLAW-117publ169.htm",
      },
      {
        label: "HGIA \u2014 GEM$ for landlords and tenants",
        url: "https://gems.hawaii.gov/landlord-tenant-applications/",
      },
      {
        label: "HGIA \u2014 Approved improvements list",
        url: "https://gems.hawaii.gov/approved-energy-improvements-ei-list/",
      },
      {
        label: "HGIA \u2014 Approved contractors",
        url: "https://gems.hawaii.gov/hgia-approved-contractors/",
      },
      {
        label: "HGIA \u2014 $18 million in loan capital (December 2025)",
        url: "https://gems.hawaii.gov/main/press-release-hgia-releases-18m/",
      },
      {
        label: "HGIA \u2014 Other programs that lower energy bills",
        url: "https://gems.hawaii.gov/save-on-your-energy-bill-programs-for-hawaii-households/",
      },
      {
        label: "Hawaii DLIR \u2014 Weatherization policies, April 2025 (PDF)",
        url: "https://labor.hawaii.gov/ocs/files/2025/04/WAP-Policies-and-Procedures-Updated-04.10.2025-1.pdf",
      },
      {
        label: "HHFDC \u2014 2026 income limits, Maui County",
        url: "https://dbedt.hawaii.gov/hhfdc/2026/06/23/mauai-county-income-rent-sales-price-guidelines-2026-2/",
      },
      {
        label: "HHFDC \u2014 2026 income limits, Kauai",
        url: "https://dbedt.hawaii.gov/hhfdc/2026/06/23/kauai-county-income-rent-sales-price-guidelines-2026/",
      },
      {
        label: "HHFDC \u2014 2026 income limits, Hawaii County",
        url: "https://dbedt.hawaii.gov/hhfdc/2026/06/23/hawaii-county-income-rent-sales-price-guidelines-2026/",
      },
      {
        label: "IRS \u2014 Energy Efficient Home Improvement Credit",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "Hawaii State Energy Office \u2014 State renewable energy tax credit",
        url: "https://energy.hawaii.gov/retitc/",
      },
      {
        label: "Hawaii Gas \u2014 Rewards",
        url: "https://www.hawaiigas.com/for-home/hawaii-gas-rewards",
      },
      {
        label: "EIA \u2014 Electricity prices by state",
        url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a",
      },
      {
        label: "ENERGY STAR \u2014 2019 design temperatures by county",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
    ],
  },

  IA: {
    stateCode: "IA",
    stateName: "Iowa",
    status: "limited",
    lastVerified: "2026-06-11",
    lastUpdated: "2026-12-29",
    summary:
      "MidAmerican Energy and Alliant Energy offer $300\u2013$713 instant discounts for air-source heat pumps, with cold-climate models at the top tier. Iowa has an IRA allocation of more than $120 million, but its HEAR and HOMES rebates haven\u2019t launched and there is no current launch date. Federal 25C/25D credits expired Dec 31, 2025.",
    sources: [
      {
        label: "MidAmerican Energy \u2014 Home Discounts and Rebates",
        url: "https://www.midamericanenergy.com/home-discounts-and-rebates",
      },
      {
        label: "MidAmerican Energy \u2014 Iowa Residential Qualifications",
        url: "https://www.midamericanenergy.com/ia_qualifications-and-conditions",
      },
      {
        label: "Alliant Energy \u2014 Iowa Instant Discounts",
        url: "https://www.alliantenergy.com/ways-to-save/instant-discounts/iowa",
      },
      {
        label: "Alliant Energy \u2014 Rebate terms",
        url: "https://www.alliantenergy.com/ways-to-save/rebate-terms",
      },
      {
        label: "Iowa Economic Development Authority \u2014 Residential energy rebates",
        url: "https://opportunityiowa.gov/community/energy/grants-funding/residential-energy-efficiency-programs",
      },
      {
        label: "Iowa HHS \u2014 Weatherization Assistance Program",
        url: "https://hhs.iowa.gov/assistance-programs/housing-rent-assistance/weatherization-assistance",
      },
      {
        label: "City of Ames \u2014 Smart Energy Residential Rebates",
        url: "https://www.cityofames.org/My-Government/Departments/Electric/Smart-Energy/Residential-Programs",
      },
      {
        label: "Eastern Iowa REC \u2014 Rebates",
        url: "https://www.easterniowa.com/rebates",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  ID: {
    stateCode: "ID",
    stateName: "Idaho",
    status: "limited",
    lastVerified: "2026-12-22",
    lastUpdated: "2026-12-24",
    summary:
      "Federal tax credits ended Dec 31, 2025. Idaho rejected IRA-funded HEAR and HOMES rebates. Only utility rebates remain: Idaho Power $800 for a ducted heat pump replacing electric heat (or propane or oil where natural gas isn\u2019t available), Avista $300\u2013$600, Rocky Mountain Power $450\u2013$2,000 (with the top amount for a heat pump paired with a gas furnace), Idaho Falls Power up to $2,400 or a zero-interest loan instead. No state tax credit for air-source heat pumps.",
    sources: [
      {
        label: "Idaho Office of Energy and Mineral Resources \u2014 Programs & Incentives",
        url: "https://oemr.idaho.gov/financial-information/incentives/",
      },
      {
        label: "Idaho Power \u2014 Heating and Cooling Efficiency Program",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/",
      },
      {
        label: "Idaho Power \u2014 Ducted Air-Source Heat Pump, Existing Homes",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/ducted-air-source-heat-pump-existing-homes/",
      },
      {
        label: "Idaho Power \u2014 Ductless Heat Pump, Existing Homes",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/ductless-heat-pump-existing-homes/",
      },
      {
        label: "Idaho Power \u2014 Heat Pump Water Heater",
        url: "https://www.idahopower.com/savings-rebates/savings-for-your-home/rebates-and-offers/heating-and-cooling-efficiency-program/heat-pump-water-heater/",
      },
      {
        label: "Avista Utilities \u2014 HVAC and Water Heating Incentives (Washington and Idaho)",
        url: "https://www.myavista.com/energy-savings/rebates-washington/hvac-and-water-heating-discounts",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Idaho Heat Pumps",
        url: "https://wattsmarthomes.com/rebates/air-source-heat-pumps-id/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Idaho Dual-Fuel Heat Pumps",
        url: "https://wattsmarthomes.com/rebates/dual-fuel-heat-pumps-id/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Idaho Ductless Heat Pumps",
        url: "https://wattsmarthomes.com/rebates/ductless-heat-pumps-id/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Idaho Ground-Source Heat Pumps",
        url: "https://wattsmarthomes.com/rebates/ground-source-heat-pumps-id/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Idaho Heat Pump Water Heaters",
        url: "https://wattsmarthomes.com/rebates/heat-pump-water-heaters-id/",
      },
      {
        label: "Idaho Falls Power \u2014 Heating & Air Conditioning Rebates",
        url: "https://www.ifpower.org/accounts-and-services/energy-efficiency/your-home/heating-air-conditioning/",
      },
      {
        label: "Idaho Falls Power \u2014 Water Heating Rebates",
        url: "https://www.ifpower.org/accounts-and-services/energy-efficiency/your-home/water-heating/",
      },
      {
        label: "OEMR State Energy Loan Program",
        url: "https://oemr.idaho.gov/loan-program/",
      },
      {
        label: "Idaho Capital Sun \u2014 Legislature Kills Federal Home Energy Rebate Funding",
        url: "https://idahocapitalsun.com/2025/03/19/idaho-legislatures-budget-committee-kills-federal-funding-for-home-energy-rebates/",
      },
    ],
  },

  AZ: {
    stateCode: "AZ",
    stateName: "Arizona",
    status: "open",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-29",
    summary:
      "Efficiency Arizona, the state’s HEAR program, pays up to $8,000 toward a heat pump if your household earns 150% of the area median income or less. It can’t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump. SRP pays up to $1,125, TEP up to $720 and UniSource up to $450, and some co-ops have rebates too. APS doesn’t list a heat pump rebate, and Flagstaff’s program is out of money. The city says more may be available from July 1, 2027. Federal tax credits ended December 31, 2025. The state planned to open HOMES in November 2026, but its rebate website’s HOMES page doesn’t say it has opened.",
    sources: [
      {
        label: "Efficiency Arizona — Products and rebate amounts",
        url: "https://efficiencyarizona.com/products/",
      },
      {
        label: "Efficiency Arizona — Frequently Asked Questions",
        url: "https://efficiencyarizona.com/frequently-asked-questions/",
      },
      {
        label: "Efficiency Arizona — Eligibility",
        url: "https://efficiencyarizona.com/eligibility/",
      },
      {
        label: "Efficiency Arizona — Income limits by county, from June 2026 (PDF)",
        url: "https://efficiencyarizona.com/wp-content/uploads/2026/10/Arizona-AMI-2026-27-2-3.pdf",
      },
      {
        label: "Efficiency Arizona — Program Guideline Changes (July 2026)",
        url: "https://efficiencyarizona.com/significant-changes-coming-to-the-efficiency-arizona-program-due-to-federal-government-notice/",
      },
      {
        label: "Efficiency Arizona — HOMES Program",
        url: "https://efficiencyarizona.com/the-homes-program/",
      },
      {
        label: "Efficiency Arizona — 2026 plans, including HOMES (PDF slides)",
        url: "https://buildingssummit.naseo.org/data/energymeetings/presentations/Efficiency%20Arizona%20-%20Joe%20Vollmar.pdf",
      },
      {
        label: "Arizona Governor’s Office of Resiliency — Efficiency Arizona",
        url: "https://resilient.az.gov/resiliency-programs/energy-programs/energy-affordability/efficiency-arizona",
      },
      {
        label: "U.S. Department of Energy — Home Energy Rebates Program",
        url: "https://www.energy.gov/cmei/scep/slsc/home-energy-rebates-program",
      },
      {
        label: "U.S. Department of Energy — Program Notice 26-2 (HEAR rules)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "SRP — Air Conditioner Rebates (Cool Cash)",
        url: "https://www.srpnet.com/energy-savings-rebates/home/rebates/air-conditioner",
      },
      {
        label: "SRP — Cool Cash Rebate Application (PDF)",
        url: "https://www.srpnet.com/v3/assets/bltefc1fc708dcc94e7/blt61c06c646c8371af/ac-rebate-application.pdf",
      },
      {
        label: "SRP — Residential rebates",
        url: "https://www.srpnet.com/energy-savings-rebates/home/rebates/residential-rebates",
      },
      {
        label: "SRP — Heat Pump Water Heater Rebates",
        url: "https://www.srpnet.com/energy-savings-rebates/home/rebates/heat-pump-water-heater",
      },
      {
        label: "TEP — Efficient Home Program",
        url: "https://www.tep.com/efficient-home-program/",
      },
      {
        label: "TEP — Heat Pump Water Heater Rebate",
        url: "https://www.tep.com/efficient-home-water-heating/",
      },
      {
        label: "UniSource — Efficient Home Program",
        url: "https://www.uesaz.com/efficient-home/",
      },
      {
        label: "Mohave Electric — Heat Pump Rebate",
        url: "https://www.mohaveelectric.com/energy-solutions/rebates/heat-pump-rebate/",
      },
      {
        label: "Mohave Electric — Ductless Mini-Split Rebate",
        url: "https://www.mohaveelectric.com/energy-solutions/rebates/mini-split-rebate/",
      },
      {
        label: "Mohave Electric — Heat Pump Rebate Form (PDF)",
        url: "https://www.mohaveelectric.com/wp-content/uploads/Heat-Pump-Rebate-Income-2025.pdf",
      },
      {
        label: "Columbus Electric — 2026 Heat Pump Rebate Application (PDF)",
        url: "https://www.columbusco-op.org/sites/default/files/Heat%20Pump%20Whole%20House%20Fan%20Evap%20Rebate%20Application%202026.pdf",
      },
      {
        label: "SSVEC — Rebate Programs",
        url: "https://www.ssvec.org/rebate-programs",
      },
      {
        label: "ED3 — Residential Rebates",
        url: "https://ed3online.org/energy-services/residential-rebates",
      },
      {
        label: "ED3 — HVAC Rebate Application (PDF)",
        url: "https://www.ed3online.org/home/showpublisheddocument/166/639155655680130000",
      },
      {
        label: "Garkane Energy — Energy Efficient Rebates",
        url: "https://www.garkaneenergy.com/energy-efficient-rebates",
      },
      {
        label: "Garkane Energy — Heat Pump Water Heater Application (PDF)",
        url: "https://www.garkaneenergy.com/sites/default/files/files/Water%20Heater%20application.pdf",
      },
      {
        label: "Garkane Energy — Heat Pump Rebate Application (2023, PDF)",
        url: "https://www.garkaneenergy.com/sites/default/files/files/ac%20heatpump2023.pdf",
      },
      {
        label: "Dixie Power — Rebates",
        url: "https://www.dixiepower.com/services/rebates/",
      },
      {
        label: "Dixie Power — Heat Pump Rebate Form",
        url: "https://www.dixiepower.com/forms/heat-pump-rebate/",
      },
      {
        label: "Trico Electric — Energy Efficiency Loan Program",
        url: "https://trico.coop/sustainable-programs/energy-efficiency-loan-program/",
      },
      {
        label: "APS — Energy savings options",
        url: "https://www.aps.com/en/Residential/Save-Money-and-Energy/Your-Energy-Your-Options",
      },
      {
        label: "APS — Assistance Programs",
        url: "https://www.aps.com/en/Residential/Account/Assistance-Programs",
      },
      {
        label: "City of Flagstaff — Rebates and Healthy Homes",
        url: "https://www.flagstaff.az.gov/5298/Information-For-Residents",
      },
      {
        label: "City of Flagstaff — Money and Rebates",
        url: "https://www.flagstaff.az.gov/5268/Money-Rebates",
      },
      {
        label: "City of Flagstaff — 2026–27 Heat Pump Rebate Application (PDF)",
        url: "https://www.flagstaff.az.gov/DocumentCenter/View/95782",
      },
      {
        label: "Switch Together — Flagstaff heat pump group discount",
        url: "https://switchtogether.com/en-us/heatpumps/flagstaff",
      },
      {
        label: "Arizona Department of Housing — Weatherization Assistance Program",
        url: "https://housing.az.gov/general-public/weatherization-assistance-program",
      },
      {
        label: "City of Phoenix — Weatherization Assistance Program",
        url: "https://www.phoenix.gov/administration/departments/nsd/housing-repairs/weatherization.html",
      },
      {
        label: "UniSource — Weatherization income limits",
        url: "https://www.uesaz.com/weatherization-assistance/",
      },
      {
        label: "TEP — Weatherization in Tucson and Pima County",
        url: "https://www.tep.com/weatherization-assistance/",
      },
      {
        label: "SHILA — Home Improvement Loans",
        url: "https://shilaaz.org/home-improvement/",
      },
      {
        label: "ENERGY STAR — Design Temperatures by County (2019, PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "Arizona Corporation Commission — Energy Efficiency Rules Repealed (July 8, 2026)",
        url: "https://azcc.gov/news/home/2026/07/08/acc-repeals-outdated-electric-energy-efficiency-standards-rules--eliminating-surcharges",
      },
      {
        label: "IRS — 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
    ],
  },

  NV: {
    stateCode: "NV",
    stateName: "Nevada",
    status: "limited",
    lastVerified: "2026-06-03",
    lastUpdated: "2026-06-03",
    summary:
      "NV Energy PowerShift offers $510\u2013$3,400 for heat pumps (active, first-come first-served). IRA-funded HEAR (up to $8,000) and HOMES programs approved but not yet launched. Federal 25C/25D tax credits expired Dec 2025. No state tax credits (no state income tax).",
    sources: [
      {
        label: "NV Energy \u2014 PowerShift Rebate Program",
        url: "https://www.nvenergy.com/save-with-powershift",
      },
      {
        label: "Nevada Governor\u2019s Office of Energy \u2014 Home Efficiency Rebates",
        url: "https://www.energy.nv.gov/funding-opportunities/home-efficiency-rebates-program/",
      },
      {
        label: "Nevada Clean Energy Fund \u2014 Federal Rebates (HEAR)",
        url: "https://nevadacef.org/federal-rebates/",
      },
      {
        label: "Nevada Clean Energy Fund \u2014 RE-UP Loans",
        url: "https://nevadacef.org/re-up-loans/",
      },
      {
        label: "DSIRE \u2014 NV Energy Residential Energy Efficiency Rebate Program",
        url: "https://programs.dsireusa.org/system/program/detail/3138",
      },
      {
        label: "Nevada Housing Division \u2014 Weatherization Assistance Program",
        url: "https://housing.nv.gov/programs/Weatherization/",
      },
      {
        label: "Boulder City \u2014 Utility Rebate Program",
        url: "https://www.bcnv.org/284/Utility-Rebate-Program",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  NM: {
    stateCode: "NM",
    stateName: "New Mexico",
    status: "limited",
    lastVerified: "2026-09-06",
    lastUpdated: "2026-12-29",
    summary:
      "HEAR offers up to $8,000 per heat pump for households below 80% AMI, but New Mexico's program page lists heat pump rebates as both 'Coming Soon' and 'Apply Now' in two tables, and one HVAC contractor is approved statewide. Under DOE Program Notice 26-2, HEAR reaches only upgrades from existing electric equipment. PNM rebates cover $550\u2013$700. Sustainable Building Tax Credit adds up to $1,000\u2013$2,000. Geothermal credit covers 30% up to $9,000 at all income levels. Federal 25C/25D credits expired.",
    sources: [
      {
        label: "NM HEAR Program (ECMD)",
        url: "https://clean.energy.nm.gov/programs/hear/",
      },
      {
        label: "EMNRD Sustainable Building Tax Credit",
        url: "https://www.emnrd.nm.gov/ecmd/tax-incentives/sustainable-building-tax-credit-sbtc/",
      },
      {
        label: "EMNRD Geothermal Heat Pump Tax Credit",
        url: "https://www.emnrd.nm.gov/ecmd/tax-incentives/ggchp-tax-credit/",
      },
      {
        label: "PNM Heating & Cooling Midstream Program",
        url: "https://www.pnm.com/midstream",
      },
      {
        label: "PNM CLEAResult HPWH Rebates",
        url: "https://pnm.clearesult.com/heat-pump-water-heaters-55-gallons-or-less",
      },
      {
        label: "El Paso Electric NM Residential Programs",
        url: "https://www.epelectric.com/energy-efficiency/new-mexico-residential-energy-efficiency-programs/residential-comprehensive",
      },
      {
        label: "Tri-State Electrify and Save (Co-ops)",
        url: "https://350newmexico.org/rural-electric-coop-rebates/",
      },
      {
        label: "EMNRD HOMES/HER RFP",
        url: "https://www.emnrd.nm.gov/ecmd/about-us/requests-for-proposals-applications/home-efficiency-rebates-her-rfp/",
      },
    ],
  },

  NC: {
    stateCode: "NC",
    stateName: "North Carolina",
    status: "open",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-25",
    summary:
      "Energy Saver NC pays up to $8,000 through HEAR or $16,000 through HOMES for income-eligible households. Since September 1, 2026, HEAR only pays for a heat pump that replaces electric equipment, not gas, propane, or oil. Duke pays $350\u2013$2,500, Dominion pays up to $1,500 to replace electric baseboard heat, and many co-ops and cities pay $100\u2013$600. Federal 25C/25D credits expired December 31, 2025.",
    sources: [
      {
        label: "Energy Saver NC \u2014 Program Portal",
        url: "https://www.energysavernc.org/",
      },
      {
        label: "NC DEQ \u2014 Energy Saver North Carolina",
        url: "https://www.deq.nc.gov/energy-climate/state-energy-office/energy-saver-north-carolina",
      },
      {
        label: "Energy Saver NC \u2014 HEAR Program Details",
        url: "https://www.energysavernc.org/about-the-program/home-electrification-and-appliance-rebates-hear/",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (HEAR fuel-switching removal)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "NC DEQ \u2014 All 100 Counties Press Release (Feb 2026)",
        url: "https://www.deq.nc.gov/news/press-releases/2026/02/10/governor-stein-deq-announce-cost-saving-energy-program-now-available-all-100-counties",
      },
      {
        label: "Duke Energy \u2014 Smart $aver Rebates",
        url: "https://www.duke-energy.com/home/products/smart-saver",
      },
      {
        label: "Duke Energy \u2014 Smart $aver Heat Pump Water Heater",
        url: "https://www.duke-energy.com/home/products/smart-saver/heat-pump-water-heater",
      },
      {
        label: "NC DEQ \u2014 Energy Efficiency Rebates FAQ",
        url: "https://www.deq.nc.gov/energy-climate/state-energy-office/energy-saver-north-carolina/energy-efficiency-rebates",
      },
      {
        label: "Duke Energy \u2014 Increased Incentives Announcement (Jan 2025)",
        url: "https://news.duke-energy.com/releases/new-year-bigger-incentives-as-temperatures-fall-in-the-carolinas-duke-energy-increases-financial-incentives-for-customer-energy-efficiency-and-demand-response-programs",
      },
      {
        label: "Dominion Energy NC \u2014 Home Energy Evaluation",
        url: "https://domsavings.com/home-program/home-energy-evaluation",
      },
      {
        label: "Piedmont Electric \u2014 Heat Pump Rebate",
        url: "https://pemc.coop/rebates-and-programs/heat-pump-rebate/",
      },
      {
        label: "Blue Ridge Energy \u2014 Smart Rebates",
        url: "https://www.blueridgeenergy.com/residential/smart-rebates",
      },
      {
        label: "NC DEQ \u2014 Weatherization Assistance Program",
        url: "https://www.deq.nc.gov/energy-climate/state-energy-office/weatherization-assistance-program",
      },
      {
        label: "Carolina SURE Loan Program",
        url: "https://energyfundsforall.org/upgrades-for-residential-efficiency/",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "NC DEQ \u2014 Energy Saver NC program changes (September 2026)",
        url: "https://www.deq.nc.gov/energy-climate/state-energy-office/energy-saver-north-carolina/program-changes",
      },
      {
        label: "Dominion Energy NC \u2014 Rebate chart, July 2026 (PDF)",
        url: "https://cdn.prod.website-files.com/65958228b169b942d36366af/6ac9495e3480e78342e0b7a8_DEV-DENC_HEEP_Measures_Chart_v0826_7-29-26.pdf",
      },
      {
        label: "Brunswick Electric \u2014 Rebates",
        url: "https://www.bemc.org/rebates/",
      },
      {
        label: "Four County EMC \u2014 Rebates",
        url: "https://www.fourcty.org/energy-efficiency/rebates/",
      },
      {
        label: "South River EMC \u2014 Heating and cooling rebates",
        url: "https://www.sremc.com/index.php/energy-star-heating-cooling",
      },
      {
        label: "Central Electric \u2014 Loans and rebates",
        url: "https://www.cemcpower.com/member-services/loans-and-rebates",
      },
      {
        label: "Fayetteville PWC \u2014 HVAC incentive",
        url: "https://www.faypwc.com/hvac-incentive-program/",
      },
      {
        label: "City of High Point \u2014 Appliance rebates",
        url: "https://www.highpointnc.gov/531/Appliance-Rebates",
      },
      {
        label: "City of Statesville \u2014 Heat pump rebates",
        url: "https://www.statesvillenc.net/electric-heat-pump-rebates/",
      },
      {
        label: "City of Concord \u2014 Heat pump rebate",
        url: "https://concordnc.gov/Departments/Electric-Systems/Electric-Heat-Pump-Rebate",
      },
      {
        label: "Tideland EMC \u2014 Rebates",
        url: "https://www.tidelandemc.com/member-service/products-services/rebates",
      },
      {
        label: "City of Gastonia \u2014 Rebate programs",
        url: "https://gastonianc.gov/rebate-programs",
      },
      {
        label: "City of New Bern \u2014 Energy rebate program",
        url: "https://www.newbernnc.gov/departments/utilities/electric/energy_rebate_program.php",
      },
      {
        label: "Town of Apex \u2014 Heat pump and water heater rebates",
        url: "https://apexnc.org/253",
      },
    ],
  },

  ND: {
    stateCode: "ND",
    stateName: "North Dakota",
    status: "limited",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-29",
    summary:
      "Utility rebates only. Otter Tail Power offers $400\u2013$600/ton for cold-climate heat pumps on a controlled rate. Xcel Energy has no heat pump rebate in North Dakota. Minnkota co-ops offer $150/ton. City utilities in Valley City, Cavalier, Hillsboro, Lakota, and Northwood also offer rebates, with Valley City paying $150\u2013$1,050 for an air-source heat pump. MDU offers nothing. Federal 25C/25D credits expired. HEAR ($37.1M) and HOMES ($37.2M) funded but not launched.",
    sources: [
      {
        label: "ND Commerce \u2014 Home Energy Rebates Program",
        url: "https://www.commerce.nd.gov/community-services/energy-efficiency-program/home-energy-rebates-program",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ND Commerce \u2014 Weatherization Assistance",
        url: "https://www.commerce.nd.gov/community-services/low-income-programs/weatherization-assistance",
      },
      {
        label: "Otter Tail Power \u2014 Heat Pump Rebates (choose your state)",
        url: "https://www.otpco.com/rebates-and-efficiency-programs/programs/heat-pump/",
      },
      {
        label: "Xcel Energy \u2014 North Dakota Home Rebates",
        url: "https://nd.my.xcelenergy.com/s/residential/home-rebates",
      },
      {
        label: "Minnkota Power \u2014 Rebates & Energy Incentives",
        url: "https://www.minnkota.com/our-programs/rebates-energy-incentives",
      },
      {
        label: "Montana-Dakota Utilities \u2014 Savings for Your Home",
        url: "https://www.montana-dakota.com/energy-efficiency/savings-for-your-home/",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "DOE Program Notice 26-2",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Roughrider Electric \u2014 Heat Pump Rebates",
        url: "https://www.roughriderelectric.com/heat-pump-rebates",
      },
      {
        label: "Verendrye Electric \u2014 Rebates",
        url: "https://verendrye.com/rebates",
      },
      {
        label: "McLean Electric \u2014 Rebates",
        url: "https://mcleanelectric.com/rebates",
      },
      {
        label: "Bright Energy Solutions \u2014 Member utilities",
        url: "https://www.brightenergysolutions.com/members",
      },
      {
        label: "Bright Energy Solutions \u2014 Valley City Home Rebates",
        url: "https://www.brightenergysolutions.com/members/valley-city-public-works?rebates=residential",
      },
    ],
  },

  FL: {
    stateCode: "FL",
    stateName: "Florida",
    status: "limited",
    lastVerified: "2026-12-27",
    lastUpdated: "2026-12-27",
    summary:
      "No state rebate or federal credit is open. Utility rebates run $40\u2013$1,750 for most homes: Duke Energy up to $1,000 to replace strip heat, OUC $45\u2013$1,150, Tampa Electric $40 or $550, Lakeland $450, Clay Electric $250, and FPL and JEA $200. Some Panhandle co-ops pay by size, mostly for dual-fuel and mini-split systems. LCEC, Withlacoochee River, and SECO list none. Florida\u2019s $346M for HEAR and HOMES hasn\u2019t launched and has no date.",
    sources: [
      {
        label: "FDACS \u2014 Florida Energy Saver Program",
        url: "https://floridaenergysaverprogram.fdacs.gov/en-US/",
      },
      {
        label: "FDACS \u2014 HEEHR Program",
        url: "https://floridaenergysaverprogram.fdacs.gov/en-US/heehr-program/",
      },
      {
        label: "FDACS \u2014 HOMES Program",
        url: "https://floridaenergysaverprogram.fdacs.gov/en-US/homes-program/",
      },
      {
        label: "FDACS \u2014 HEAR and HOMES webinar slides (PDF)",
        url: "https://ccmedia.fdacs.gov/content/download/116313/file/webinar-powerpoint-presentation.pdf",
      },
      {
        label: "FPL \u2014 A/C and Heat Pump Rebate",
        url: "https://www.fpl.com/save/programs/ac-rebate.html",
      },
      {
        label: "FPL \u2014 Residential HVAC Program Standards",
        url: "https://www.fpl.com/content/dam/fplgp/us/en/save/pdf/residential-air-conditioning-program-standards.pdf",
      },
      {
        label: "FPL \u2014 Ceiling Insulation Rebate",
        url: "https://www.fpl.com/save/resources/ceiling-insulation.html",
      },
      {
        label: "FPL \u2014 On Call Terms and Conditions (PDF)",
        url: "https://www.fpl.com/content/dam/fplgp/us/en/save/pdf/ROC%20Terms%20and%20Conditions.pdf",
      },
      {
        label: "FPL \u2014 Low-Income Renter Pilot Program Standards (PDF)",
        url: "https://partner.fpl.com/content/dam/partner/us/en/images/contractor/pdfs/low-income-renter-pilot-program-standards.pdf",
      },
      {
        label: "Florida PSC \u2014 FPL Pilot Program Status, May 2026 (PDF)",
        url: "https://floridapsc.com/pscfiles/library/filings/2026/02858-2026/02858-2026.pdf",
      },
      {
        label: "Duke Energy Florida \u2014 HVAC Replacement Rebates",
        url: "https://www.duke-energy.com/Home/Products/Home-Energy-Improvement/HVAC-Replacement?jur=FL01",
      },
      {
        label: "Duke Energy Florida \u2014 Rebate Requirements",
        url: "https://www.duke-energy.com/home/products/home-energy-improvement/prerequisites?jur=FL01",
      },
      {
        label: "Duke Energy Florida \u2014 Multifamily and Manufactured Home Rebates",
        url: "https://www.duke-energy.com/home/products/multifamily-manufactured-homes/hvac-replacement?jur=FL01",
      },
      {
        label: "Duke Energy Florida \u2014 HPWH Rebates",
        url: "https://www.duke-energy.com/home/products/home-energy-improvement/heat-pump-water-heater?jur=FL01",
      },
      {
        label: "Tampa Electric \u2014 Heating & Cooling Program",
        url: "https://www.tampaelectric.com/residential/saveenergy/heatingcooling/",
      },
      {
        label: "JEA \u2014 Heating and Cooling Rebates",
        url: "https://www.jea.com/residential_customers/residential_rebates/heating_and_cooling_rebates/",
      },
      {
        label: "JEA \u2014 Heat Pump Water Heaters",
        url: "https://www.jea.com/residential_customers/residential_rebates/heat_pump_water_heaters/",
      },
      {
        label: "OUC \u2014 Heat Pump Rebate",
        url: "https://www.ouc.com/solutions-programs/savings/rebates/heat-pump-ac/",
      },
      {
        label: "OUC \u2014 Residential Rebates",
        url: "https://www.ouc.com/residential/save-energy-water-money/rebates",
      },
      {
        label: "OUC \u2014 Efficiency Delivered",
        url: "https://www.ouc.com/solutions-programs/savings/efficiency-delivered/",
      },
      {
        label: "LCEC \u2014 Save Energy",
        url: "https://www.lcec.net/my-services/save-energy/",
      },
      {
        label: "Withlacoochee River Electric \u2014 Energy Saving Tips",
        url: "https://wrec.net/energy-saving-tips",
      },
      {
        label: "SECO Energy \u2014 Energy Saving Tips",
        url: "https://secoenergy.com/energy-saving-tips",
      },
      {
        label: "SECO Energy \u2014 Smart Connect",
        url: "https://secoenergy.com/smart-connect",
      },
      {
        label: "Clay Electric \u2014 Energy Rebates",
        url: "https://clayelectric.com/energy-rebates-loans",
      },
      {
        label: "Lakeland Electric \u2014 Energy Rebates",
        url: "https://lakelandelectric.com/programs-and-services/energy",
      },
      {
        label: "City of Tallahassee \u2014 AC and Heat Pump Rebates",
        url: "https://www.talgov.com/you/you-products-home-hvac-rebates",
      },
      {
        label: "City of Tallahassee \u2014 Water Heater Rebates",
        url: "https://www.talgov.com/you/water-heaters",
      },
      {
        label: "City of Tallahassee \u2014 Ceiling Insulation Grant",
        url: "https://www.talgov.com/you/you-products-home-ceiling-insulation.aspx",
      },
      {
        label: "Gainesville Regional Utilities \u2014 Rebates for Homes",
        url: "https://www.gru.com/My-Home/Content/Rebates-and-Incentives-for-Homes",
      },
      {
        label: "Gainesville Regional Utilities \u2014 LEEP plus",
        url: "https://www.gru.com/TabID/3656/Default.aspx",
      },
      {
        label: "Kissimmee Utility Authority \u2014 Rebates",
        url: "https://kua.com/energy-conservation/rebates",
      },
      {
        label: "CHELCO \u2014 Heat Pump Rebate Program",
        url: "https://www.chelco.com/heat-pump-rebate-program",
      },
      {
        label: "CHELCO \u2014 Existing Manufactured Home Rebate",
        url: "https://www.chelco.com/existing-manufactured-home-rebate",
      },
      {
        label: "Beaches Energy \u2014 Energy Rebates",
        url: "https://www.beachesenergy.com/energy-savings/energy-rebates",
      },
      {
        label: "Escambia River Electric \u2014 Heat Pump Program",
        url: "https://www.erec.com/energy-efficiency/rebates/efficiency-programs/heat-pump-program/",
      },
      {
        label: "Escambia River Electric \u2014 Manufactured Home Program",
        url: "https://www.erec.com/energy-efficiency/rebates/efficiency-programs/manufactured-home-program/",
      },
      {
        label: "Florida Public Utilities \u2014 Residential Electric Rebates",
        url: "https://fpuc.com/residential-electric/residential-electric-rebates/",
      },
      {
        label: "Florida Public Utilities \u2014 Rebate flyer (PDF)",
        url: "https://fpuc.com/wp-content/uploads/FPU25-114-E_ECP_Rebate_Home_Biz-OnePager_Edits_PRINT_ADA.pdf",
      },
      {
        label: "Fort Pierce Utilities Authority \u2014 Ways to Save",
        url: "https://fpua.com/ways-to-save/",
      },
      {
        label: "Green Cove Springs \u2014 Energy Efficiency Rebates",
        url: "https://www.greencovesprings.com/215/Energy-Efficiency-Programs-Rebates",
      },
      {
        label: "City of Homestead \u2014 Rebate Programs",
        url: "https://www.homesteadfl.gov/452/Rebate-Programs",
      },
      {
        label: "City of Leesburg \u2014 Electric Rebate Forms",
        url: "https://leesburgflorida.gov/services/forms.php",
      },
      {
        label: "Ocala Electric Utility \u2014 Rebates",
        url: "https://www.ocalafl.gov/Services/Ocala-Electric-Utility/Rebates",
      },
      {
        label: "West Florida Electric \u2014 Heat Pump Rebates",
        url: "https://www.westflorida.coop/heat-pump-rebates",
      },
      {
        label: "Gulf Coast Electric \u2014 Manufactured Home Rebate",
        url: "https://www.gcec.com/resources/residential-energy-savings/manufactured-home-rebate/",
      },
      {
        label: "Peoples Gas \u2014 Heating and Cooling Rebates",
        url: "https://www.peoplesgas.com/residential/saveenergy/rebates/heatingandcooling/",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Florida Weatherization State Plan, 2025 (PDF)",
        url: "https://nascsp.org/wp-content/uploads/2025/12/PY25_WAP-State-Plan_Florida.pdf",
      },
      {
        label: "Florida Building Code, Energy Conservation 2026 \u2014 climate zones by county (PDF)",
        url: "https://shop.iccsafe.org/media/wysiwyg/material/5681L26-Sample.pdf",
      },
      {
        label: "ENERGY STAR \u2014 Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  OH: {
    stateCode: "OH",
    stateName: "Ohio",
    status: "limited",
    lastVerified: "2026-12-29",
    lastUpdated: "2026-12-29",
    summary:
      "Most of Ohio\u2019s big electric companies don\u2019t pay for heat pumps. The Energy Cooperative pays $400 or $600, and five smaller co-ops pay $300 to $600. Ohio Power\u2019s HELP program is for limited incomes and electric heat. It has paid up to $15,000 for a ducted heat pump or $20,000 for a mini-split, and it\u2019s paused until January 2027. Efficiency Smart pays $100 to $750 in 16 cities and villages. The state\u2019s HEAR and HOMES rebates aren\u2019t open and have no date. HWAP weatherization is free for lower incomes, with a waiting list in each county. The federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Ohio Department of Development \u2014 Home Energy Savings Program",
        url: "https://development.ohio.gov/individual/energy-assistance/energy-savings",
      },
      {
        label: "Ohio Power (formerly AEP Ohio) \u2014 HELP Program",
        url: "https://www.aepohio.com/homeupgrades",
      },
      {
        label: "Ohio Power \u2014 HELP Program Manual (February 2026)",
        url: "https://www.aepohio.com/lib/docs/savings/home/contractors/AEPOH26-29_Program-Manual_V3-1v1.pdf",
      },
      {
        label: "FirstEnergy Ohio \u2014 Programs for Your Home",
        url: "https://www.firstenergycorp.com/save_energy/save_energy_ohio/for_your_home.html",
      },
      {
        label: "Duke Energy Ohio \u2014 Electric security plan (PUCO)",
        url: "https://puco.ohio.gov/news/puco-authorizes-electric-security-plan-for-duke-energy-ohio",
      },
      {
        label: "AES Ohio \u2014 HB 6 Program End Notice",
        url: "https://www.aes-ohio.com/mandated-end-energy-efficiency-programs",
      },
      {
        label: "The Energy Cooperative \u2014 Rebate Programs",
        url: "https://myenergycoop.com/rebate-programs",
      },
      {
        label: "Efficiency Smart \u2014 Home Energy Rebates",
        url: "https://www.efficiencysmart.org/home-energy-rebates",
      },
      {
        label: "Butler Rural Electric \u2014 Heat Pump Rebates",
        url: "https://butlerrural.coop/heat-pump-rebates",
      },
      {
        label: "Butler Rural Electric \u2014 All Rebates",
        url: "https://butlerrural.coop/co-op-rebates",
      },
      {
        label: "Butler Rural Electric \u2014 2026 Rebates Insert",
        url: "https://butlerrural.coop/sites/default/files/2026-01/rebate-bill-insert-february.pdf",
      },
      {
        label: "Carroll Electric \u2014 Heat Pump Rebate 2026\u201327",
        url: "https://cecpower.coop/sites/default/files/2026-07/heat-pump-rebate-2026-27.pdf",
      },
      {
        label: "Carroll Electric \u2014 Geothermal Rebate 2026\u201327",
        url: "https://cecpower.coop/sites/default/files/2026-07/geothermal-rebate-2026-27.pdf",
      },
      {
        label: "Consolidated Cooperative \u2014 Residential Rebates",
        url: "https://www.consolidated.coop/residential-rebates",
      },
      {
        label: "Mid-Ohio Energy \u2014 Heat Pumps and Geothermal",
        url: "https://www.midohioenergy.com/heat-pumps-geothermal",
      },
      {
        label: "Mid-Ohio Energy \u2014 All Rebates",
        url: "https://www.midohioenergy.com/rebates",
      },
      {
        label: "Midwest Electric \u2014 Rebates",
        url: "https://www.midwestrec.com/rebates",
      },
      {
        label: "Midwest Electric \u2014 Member Rebate Form",
        url: "https://www.midwestrec.com/form/member-rebate-form",
      },
      {
        label: "South Central Power \u2014 Savings Program",
        url: "https://www.southcentralpower.com/savings/",
      },
      {
        label: "Columbia Gas of Ohio \u2014 WarmChoice",
        url: "https://www.columbiagasohio.com/WarmChoice",
      },
      {
        label: "LISC Greater Cincinnati \u2014 Revive + Thrive Loan",
        url: "https://lisc.org/greater-cincinnati/what-we-do/housing-our-future/revive-thrive-hamilton-county",
      },
      {
        label: "The Port, Cincinnati \u2014 Legacy Home Improvement Loan",
        url: "https://www.cincinnatiport.org/legacy-loan-program/",
      },
      {
        label: "Ohio Consumers\u2019 Counsel \u2014 HWAP Factsheet",
        url: "https://www.occ.ohio.gov/factsheet/home-weatherization-assistance-program-hwap",
      },
      {
        label: "Ohio JFS \u2014 2026 HWAP State Plan",
        url: "https://dam.assets.ohio.gov/image/upload/jfs.ohio.gov/Energy%20and%20Community%20Assistance/PY2026_OH-HWAP_State_Plan_-_APPROVED_1.pdf",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (HEAR rules)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Ohio Treasurer \u2014 Programs for Ohioans & Small Businesses",
        url: "https://tos.ohio.gov/initiatives-for-a-stronger-ohio/",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  IN: {
    stateCode: "IN",
    stateName: "Indiana",
    status: "open",
    lastVerified: "2026-07-20",
    lastUpdated: "2027-01-01",
    summary:
      "Indiana Energy Saver Program (HEAR) offers up to $8,000 for heat pumps for households below 150% AMI; under DOE Program Notice 26-2, HEAR reaches only upgrades from existing electric equipment. HOMES rebates cover up to $4,000 for other homeowners and remain fuel-neutral. Utility rebates add $275\u2013$3,000. Federal tax credits expired Dec 31, 2025.",
    sources: [
      {
        label: "Indiana Office of Energy Development \u2014 Home Energy Rebates",
        url: "https://www.in.gov/oed/grants-and-funding-opportunities/homeowner-incentives/",
      },
      {
        label: "Indiana Energy Saver Program",
        url: "https://indianaenergysaver.com/",
      },
      {
        label: "Indiana Energy Saver \u2014 Home Appliance Rebate (HEAR)",
        url: "https://indianaenergysaver.com/programs/home-appliance-rebate/",
      },
      {
        label: "Indiana Energy Saver \u2014 Home Efficiency Rebate (HOMES)",
        url: "https://indianaenergysaver.com/programs/home-efficiency-rebate/",
      },
      {
        label: "AES Indiana \u2014 Home Improvement Rebates",
        url: "https://www.aesindiana.com/home-improvement-rebates",
      },
      {
        label: "Duke Energy Indiana \u2014 Smart $aver Rebates",
        url: "https://www.duke-energy.com/home/products/smart-saver",
      },
      {
        label: "NIPSCO \u2014 Residential Rebates",
        url: "https://www.nipsco.com/energy-efficiency/for-your-home/rebates",
      },
      {
        label: "CenterPoint Energy Indiana \u2014 Residential Rebates",
        url: "https://centerpointenergyindiana-residential-rebate.clearesult.com/browse-products",
      },
      {
        label: "IHCDA \u2014 Weatherization Assistance Program",
        url: "https://www.in.gov/ihcda/homeowners-and-renters/weatherizationenergy-conservation/",
      },
      {
        label: "Bloomington Green Home Improvement Program",
        url: "https://bloomington.in.gov/sustainability/bghip",
      },
    ],
  },

  TN: {
    stateCode: "TN",
    stateName: "Tennessee",
    status: "limited",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-24",
    summary:
      "TVA EnergyRight pays $500\u2013$800 for an air-source heat pump, $800 for a ductless mini split, $1,500 for geothermal, and $900 off a heat pump water heater. Switching from gas heat doesn\u2019t qualify. IRA-funded HEAR and HOMES rebates have not launched because the state is still waiting for full federal approval. Federal tax credits expired December 31, 2025.",
    sources: [
      {
        label: "TVA EnergyRight \u2014 Heat Pump Rebates",
        url: "https://energyright.com/residential/rebates/heat-pump/",
      },
      {
        label: "TVA EnergyRight \u2014 Residential Rebates",
        url: "https://energyright.com/residential/rebates/",
      },
      {
        label: "TVA EnergyRight \u2014 Heat Pump Water Heater Coupon",
        url: "https://energyright.com/residential/heat-pump-water-heater/",
      },
      {
        label: "TVA EnergyRight \u2014 Financing",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/financing/",
      },
      {
        label: "TVA EnergyRight \u2014 Home Uplift",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/",
      },
      {
        label: "TDEC \u2014 Home Energy Rebate Programs",
        url: "https://www.tn.gov/environment/program-areas/energy/state-energy-office/programs-projects/inflation-reduction-act/energy-rebate.html",
      },
      {
        label: "EPB \u2014 Home Energy Improvement Rebates",
        url: "https://epb.com/energy/save-energy-and-money/rebates-incentives/home-energy-improvement-rebates/",
      },
      {
        label: "MTE \u2014 Home Rebates",
        url: "https://mte.com/HomeRebates",
      },
      {
        label: "Appalachian Power \u2014 Home Savings",
        url: "https://www.appalachianpower.com/savings/home/",
      },
      {
        label: "THDA \u2014 Weatherization Assistance Program",
        url: "https://thda.org/weatherization",
      },
      {
        label: "DOE \u2014 How to Apply for Weatherization Assistance",
        url: "https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance",
      },
      {
        label: "DOE \u2014 Tennessee energy code status",
        url: "https://www.energycodes.gov/status/states/tennessee",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "Chattanooga Gas \u2014 Residential Conversion Rebates",
        url: "https://www.chattanoogagas.com/submit-your-rebate.html",
      },
      {
        label: "KUB \u2014 Natural Gas Rebate Program Terms",
        url: "https://www.kub.org/start-stop-service/new-service/natural-gas-service/converting-to-natural-gas/natural-gas-rebate-program-faqs-terms-and-conditions",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  SC: {
    stateCode: "SC",
    stateName: "South Carolina",
    status: "limited",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-26",
    summary:
      "Utility rebates of $300\u2013$2,500 are open. Duke and Dominion both pay $1,500 to replace an electric furnace, and Santee Cooper pays $300\u2013$700. The state's geothermal tax credit covers 25% of the cost, up to $3,500 a year. HEAR and HOMES rebates haven't launched and have no date. Federal tax credits expired December 31, 2025.",
    sources: [
      {
        label: "SC Energy Office \u2014 Rebates",
        url: "https://energy.sc.gov/rebates",
      },
      {
        label: "SC Energy Office \u2014 Home Energy Rebate Programs",
        url: "https://energy.sc.gov/programs/funding/home-energy-rebate-programs",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "Duke Energy \u2014 Smart $aver Rebates",
        url: "https://www.duke-energy.com/home/products/smart-saver",
      },
      {
        label: "Dominion Energy SC \u2014 Heating & Cooling Rebates",
        url: "https://www.dominionenergy.com/south-carolina/save-energy/heating-and-cooling-rebates",
      },
      {
        label: "Santee Cooper \u2014 EmpowerHome",
        url: "https://www.santeecooper.com/programs-incentives/empowerhome/",
      },
      {
        label: "Santee Cooper \u2014 2027 rebate program manual (PDF)",
        url: "https://www.santeecooper.com/Programs-Incentives/EmpowerHome/_pdfs/SEEH-Program-Manual.pdf",
      },
      {
        label: "SC DOR Form TC-38 (Geothermal Credit)",
        url: "https://dor.sc.gov/sites/dor/files/forms/TC38.pdf",
      },
      {
        label: "Electric Cooperatives of SC \u2014 Help My House",
        url: "https://www.ecsc.org/help-my-house",
      },
      {
        label: "Dominion Energy SC \u2014 Electric furnace replacement",
        url: "https://www.dominionenergy.com/south-carolina/save-energy/heating-and-cooling-rebates/electric-furnace",
      },
      {
        label: "SC Energy Office \u2014 2025 utility program report (PDF)",
        url: "https://energy.sc.gov/sites/energy/files/Documents/Reports/2025_Demand_Side_Management_Report.pdf",
      },
      {
        label: "City of Rock Hill \u2014 SmartChoice rebates and loans",
        url: "https://www.cityofrockhill.com/departments/utilities/residential-services/smartchoice-rebates-loans",
      },
      {
        label: "Berkeley Electric \u2014 Dual fuel rebate",
        url: "https://www.berkeleyelectric.coop/dual-fuel-heating-system",
      },
      {
        label: "Palmetto Electric \u2014 Dual fuel rebate",
        url: "https://www.palmetto.coop/dual-fuel-heat-pumps",
      },
    ],
  },

  MO: {
    stateCode: "MO",
    stateName: "Missouri",
    status: "limited",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-27",
    summary:
      "It depends on your electric company. Ameren and Evergy are closed, but some city utilities and many co-ops are open. Columbia pays $800 to $2,400 for an existing home, Springfield pays $400 to $500, and many co-ops pay $300 or $500 a ton with gas or propane backup. HEAR and HOMES haven\u2019t opened, and federal tax credits have ended.",
    sources: [
      {
        label: "Missouri DNR \u2014 Home Energy Rebates (HEAR and HOMES)",
        url: "https://dnr.mo.gov/energy/what-were-doing/inflation-reduction-act-home-energy-rebates-programs",
      },
      {
        label: "Ameren Missouri \u2014 PAYS is closed for 2026",
        url: "https://www.ameren.com/efficiency/programs/PAYS",
      },
      {
        label: "Evergy \u2014 FastTrack HVAC PAYS, no new sign-ups",
        url: "https://www.evergy.com/ways-to-save/programs-link/research-and-pilot-program/fasttrack-hvac-pays",
      },
      {
        label: "City Utilities of Springfield \u2014 Heating and cooling rebate form (PDF)",
        url: "https://www.cityutilities.net/DocumentCenter/View/251",
      },
      {
        label: "Columbia \u2014 Air Conditioner and Heat Pump Rebates",
        url: "https://www.como.gov/utilities/columbia-power-partners/residential-programs-and-tools/air-conditioner-and-heat-pump-rebates/",
      },
      {
        label: "Independence Power & Light \u2014 Residential Programs",
        url: "https://www.independencemo.gov/government/city-departments/power-and-light/customers/residential-programs",
      },
      {
        label: "Boone Electric \u2014 Take Control & Save",
        url: "https://booneelectric.coop/energy-solutions/take-control-saver/",
      },
      {
        label: "Boone Electric \u2014 Dual fuel heat pump rebates",
        url: "https://booneelectric.coop/energy-solutions/dual-fuel/",
      },
      {
        label: "Cuivre River Electric \u2014 Rebates",
        url: "https://www.cuivre.com/rebates",
      },
      {
        label: "Ameren Missouri \u2014 2026 PAYS amounts (PDF, closed)",
        url: "https://www.ameren.com/-/media/files/save-money-energy/energy-efficiency/hvac-pays-incentives.ashx",
      },
      {
        label: "Ameren Missouri \u2014 September 2026 filing on its efficiency programs",
        url: "https://ameren.mediaroom.com/2026-09-29-Ameren-Missouri-seeks-to-continue-programs-that-help-customers-save-energy-and-money",
      },
      {
        label: "Missouri DNR \u2014 Contractor picked for Home Energy Rebates (August 2026)",
        url: "https://dnr.mo.gov/communications/news/department-natural-resources-selects-firm-deliver-home-energy-rebates-program",
      },
      {
        label: "Missouri DNR \u2014 HOMES application to the U.S. Department of Energy (PDF)",
        url: "https://eiera.mo.gov/wp-content/uploads/sites/11/2026/06/Attachment-1-MoDNR-IRA-50121-Narrative-Document.pdf",
      },
      {
        label: "Missouri Public Service Commission \u2014 Ameren order, November 2026",
        url: "https://efis.psc.mo.gov/Document/Display/898580",
      },
      {
        label: "Missouri Public Service Commission \u2014 Evergy order, December 2026",
        url: "https://www.efis.psc.mo.gov/Document/Display/902008",
      },
      {
        label: "Liberty (Empire District) \u2014 2025 program list filed with the state",
        url: "https://efis.psc.mo.gov/Document/Display/821743",
      },
      {
        label: "Columbia \u2014 Efficient Electrification Rebate",
        url: "https://www.como.gov/utilities/columbia-power-partners/residential-programs-and-tools/efficient-electrification/",
      },
      {
        label: "Columbia \u2014 Heat Pump Water Heater Rebate",
        url: "https://www.como.gov/utilities/columbia-power-partners/residential-programs-and-tools/residential-heat-pump-water-heater-rebate/",
      },
      {
        label: "Columbia \u2014 Home Performance Rebates and Loans",
        url: "https://www.como.gov/utilities/columbia-power-partners/residential-programs-and-tools/home-performance-rebates-and-loans/",
      },
      {
        label: "Columbia \u2014 Utility Rates",
        url: "https://www.como.gov/utilities/utility-rates/",
      },
      {
        label: "City Utilities of Springfield \u2014 HVAC Rebate",
        url: "https://www.cityutilities.net/269/HVAC-Rebate",
      },
      {
        label: "City Utilities of Springfield \u2014 Water Heater Rebate",
        url: "https://www.cityutilities.net/650/Water-Heater-Rebate",
      },
      {
        label: "Independence Power & Light \u2014 Heat pump rebate form (PDF)",
        url: "https://www.independencemo.gov/sites/default/files/2023-08/Residential%20Heat%20Pump%20rebate.pdf",
      },
      {
        label: "Atchison-Holt Electric \u2014 Rebates",
        url: "https://ahec.coop/index.php/products-services/rebate-information/",
      },
      {
        label: "Black River Electric \u2014 Rebates",
        url: "https://www.brec.coop/rebate-programs",
      },
      {
        label: "Callaway Electric \u2014 Rebates",
        url: "https://callawayelectric.com/rebates",
      },
      {
        label: "Central Missouri Electric \u2014 Rebates",
        url: "https://www.cmecinc.com/rebates",
      },
      {
        label: "Citizens Electric \u2014 Heat pump amounts and application",
        url: "https://directefficiency.com/cecmo-ducted-air-source-heat-pump-rebate/",
      },
      {
        label: "Consolidated Electric \u2014 Rebates",
        url: "https://consolidatedelectric.com/rebates",
      },
      {
        label: "Crawford Electric \u2014 Rebates",
        url: "https://crawfordelec.com/Rebates",
      },
      {
        label: "Farmers\u2019 Electric \u2014 Rebates",
        url: "https://fec-co.com/rebate-program",
      },
      {
        label: "Gascosage Electric \u2014 Rebates",
        url: "https://gascosage.coop/rebates",
      },
      {
        label: "Howard Electric \u2014 Rebates",
        url: "https://howardelectric.com/rebates-0",
      },
      {
        label: "Howell-Oregon Electric \u2014 Rebates",
        url: "https://www.hoecoop.org/rebates",
      },
      {
        label: "Intercounty Electric \u2014 Rebates",
        url: "https://ieca.coop/rebate-program",
      },
      {
        label: "Laclede Electric \u2014 Rebates",
        url: "https://lacledeelectric.com/rebate/",
      },
      {
        label: "Lewis County REC \u2014 Rebates",
        url: "https://lewiscountyrec.org/program-rebates",
      },
      {
        label: "Macon Electric \u2014 Rebates",
        url: "https://maconelectric.com/rebates",
      },
      {
        label: "Missouri Rural Electric \u2014 Rebates",
        url: "https://www.morec.org/rebates-products/",
      },
      {
        label: "New-Mac Electric \u2014 Rebates",
        url: "https://newmac.com/rebates",
      },
      {
        label: "Osage Valley Electric \u2014 Rebates",
        url: "https://www.osagevalley.com/energy-center/rebates",
      },
      {
        label: "Ozark Border Electric \u2014 Rebates",
        url: "https://www.ozarkborder.org/rebate-info.php",
      },
      {
        label: "Ozark Electric \u2014 Rebates",
        url: "https://www.ozarkelectric.com/rebates",
      },
      {
        label: "Ralls County Electric \u2014 July 2025 rebate changes (PDF)",
        url: "https://rallscountyelectric.com/sites/default/files/files/documents/Rebate%20update-member%20version%206.2025%20PDF.pdf",
      },
      {
        label: "Se-Ma-No Electric \u2014 Rebates",
        url: "https://semano.com/rebates",
      },
      {
        label: "Southwest Electric \u2014 Rebates and Audits",
        url: "https://www.swec.org/rebates-audits",
      },
      {
        label: "Three Rivers Electric \u2014 Rebates",
        url: "https://threeriverselectric.com/other-rebates",
      },
      {
        label: "Three Rivers Electric \u2014 Geothermal rebate",
        url: "https://threeriverselectric.com/gshp-rebate",
      },
      {
        label: "United Electric \u2014 Rebates",
        url: "https://ueci.coop/rebate-program",
      },
      {
        label: "Webster Electric \u2014 Rebates",
        url: "https://www.websterec.com/member-services/rebates/",
      },
      {
        label: "West Central Electric \u2014 Rebates",
        url: "https://westcentralelectric.coop/energy-saving-rebates",
      },
      {
        label: "White River Valley Electric \u2014 Rebates and Audits",
        url: "https://www.whiteriver.org/member-center/rebates-audits/",
      },
      {
        label: "Citizens Electric \u2014 Rebates",
        url: "https://www.cecmo.com/residential-rebates",
      },
      {
        label: "Grundy Electric \u2014 Rebates",
        url: "https://grundyec.com/rebates",
      },
      {
        label: "Sac Osage Electric \u2014 Heat pump rebates",
        url: "https://sacosage.com/heat-pump-rebate-program",
      },
      {
        label: "Tri-County Electric \u2014 Rebates",
        url: "https://www.tricountyelectric.org/rebates-efficiency",
      },
      {
        label: "Missouri DNR \u2014 Weatherization Assistance",
        url: "https://dnr.mo.gov/energy/weatherization",
      },
      {
        label: "Evergy \u2014 Income-Eligible Weatherization",
        url: "https://www.evergy.com/ways-to-save/programs-link/income-qualified-support/income-eligible-weatherization",
      },
      {
        label: "Missouri Department of Revenue \u2014 Show Me Green Sales Tax Holiday",
        url: "https://dor.mo.gov/faq/taxation/business/show-me-green-tax-holiday.html",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR \u2014 Federal HOMES rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "U.S. Department of Energy \u2014 HEAR rule change, May 29, 2026",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "U.S. Code \u2014 HOMES rebate rules (42 U.S.C. 18795)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795",
      },
      {
        label: "IRS \u2014 End dates for the 25C and 25D credits",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS \u2014 Energy Efficient Home Improvement Credit (25C, expired)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS \u2014 Residential Clean Energy Credit (25D, expired)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "ENERGY STAR \u2014 Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
    ],
  },

  DC: {
    stateCode: "DC",
    stateName: "Washington DC",
    status: "open",
    lastVerified: "2026-12-29",
    lastUpdated: "2027-01-01",
    summary:
      "DCSEU pays $4,000 or $5,000 for a heat pump that replaces gas heat, and $1,000 or $1,500 if you already heat with electricity. Heat pump water heaters get $750 to $1,600. If you heat with oil or propane, ask DCSEU first. The free program for homes at or below 80% of area median income has a waitlist, and its rules are changing. Federal tax credits have ended.",
    sources: [
      {
        label: "DCSEU — Heating & Cooling Rebate Form, fiscal year 2027 (PDF)",
        url: "https://www.dcseu.com/uploads/documents/applications/homeowners-renters/residential-heating-cooling-rebateform.pdf",
      },
      {
        label: "DCSEU — Electrification Rebate Form, fiscal year 2027 (PDF)",
        url: "https://www.dcseu.com/uploads/documents/applications/homeowners-renters/residential-electrification-rebateform.pdf",
      },
      {
        label: "DCSEU — Water Heater Rebate Form, fiscal year 2027 (PDF)",
        url: "https://www.dcseu.com/uploads/documents/applications/homeowners-renters/residential-water-heating-rebateform.pdf",
      },
      {
        label: "DCSEU — Apply for Residential Rebates",
        url: "https://www.dcseu.com/residential-rebates/apply",
      },
      {
        label: "DCSEU — Residential Electric HVAC Rebates",
        url: "https://www.dcseu.com/residential-rebates/heating-cooling",
      },
      {
        label: "DCSEU — Residential Electrification Rebates",
        url: "https://www.dcseu.com/residential-rebates/electrify",
      },
      {
        label: "DCSEU — Terms & Conditions",
        url: "https://www.dcseu.com/terms-and-conditions",
      },
      {
        label: "DCSEU — Affordable Home Electrification Program",
        url: "https://www.dcseu.com/affordable-home-electrification",
      },
      {
        label: "DCSEU — Income limits, July 2026",
        url: "https://www.dcseu.com/homeowners-renters/qualify",
      },
      {
        label: "DCSEU — What AHEP replaces",
        url: "https://www.dcseu.com/resource-library/affordable-home-electrification-equipment-eligibility-cheat-sheet",
      },
      {
        label: "DCSEU — Apply for AHEP",
        url: "https://www.dcseu.com/ahep-sfa-apply",
      },
      {
        label: "DCSEU — AHEP Application (PDF)",
        url: "https://www.dcseu.com/uploads/documents/applications/homeowners-renters/dcseu-print-ahep-sfa-application.pdf",
      },
      {
        label: "DCSEU — AHEP Application for owners of 2 to 20 unit buildings (PDF)",
        url: "https://www.dcseu.com/uploads/documents/applications/property-owners-managers/dcseu-ahep-mf-application-full.pdf",
      },
      {
        label: "DOEE — Federal Home Energy Rebates and the Healthy Homes Act of 2024",
        url: "https://doee.dc.gov/service/federal-home-energy-rebates-and-healthy-homes-act-2024",
      },
      {
        label: "DOEE — HEAR Consumer Protection Plan, September 2025 (PDF)",
        url: "https://doee.dc.gov/sites/default/files/dc/sites/doee/service_content/attachments/DC%2050122%20HEAR%20Consumer%20Protection%20Plan_updated%20Sept%202025.pdf",
      },
      {
        label: "DOEE — Weatherization Assistance Program",
        url: "https://doee.dc.gov/service/weatherization-assistance-program-wap",
      },
      {
        label: "DOEE — Emergency Repair and Weatherization Application, fiscal year 2027 (PDF)",
        url: "https://doee.dc.gov/sites/default/files/dc/sites/doee/documents/DOEE%20EMS-LRP-WAP%20Application_FY27%20%281%29.pdf",
      },
      {
        label: "DOEE — Residential Services Operations Manual, August 2026 (PDF)",
        url: "https://doee.dc.gov/sites/default/files/dc/sites/doee/documents/RSD%20Operation%20Manual_FY27-28_Final.pdf",
      },
      {
        label: "DOEE — DC Sustainable Energy Utility",
        url: "https://doee.dc.gov/service/dcseu",
      },
      {
        label: "Pepco — DC Home Energy Savings",
        url: "https://homeenergysavings.pepco.com/dc",
      },
      {
        label: "Pepco — Energy Wise Rewards in DC",
        url: "https://energywiserewards.pepco.com/dc/",
      },
      {
        label: "Washington Gas — DC Residential Programs",
        url: "https://wgsmartsavings.com/programs-rebates/home/dc",
      },
      {
        label: "DC Green Bank — Clean Energy Advantage Loan",
        url: "https://cealoan.org/washington-dc/",
      },
      {
        label: "U.S. Department of Energy — DC’s Home Energy Rebates launch, November 2024",
        url: "https://content.govdelivery.com/accounts/USDOESCEP/bulletins/3bf5e18",
      },
      {
        label: "U.S. Department of Energy — HEAR Program Notice 26-2 (May 29, 2026)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "U.S. Department of Energy — Home Energy Rebate allocations",
        url: "https://www.energy.gov/articles/biden-harris-administration-announces-state-and-tribe-allocations-home-energy-rebate",
      },
      {
        label: "IRS — When the 25C and 25D credits ended",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "ENERGY STAR — Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "EIA — Home Heating Fuels by State (2020 survey)",
        url: "https://www.eia.gov/consumption/residential/data/2020/state/pdf/State%20Space%20Heating%20Fuels.pdf",
      },
    ],
  },

  DE: {
    stateCode: "DE",
    stateName: "Delaware",
    status: "open",
    lastVerified: "2026-09-25",
    lastUpdated: "2026-09-26",
    summary:
      "Energize Delaware offers $800\u2013$2,200 for air-source heat pumps through Home Performance with ENERGY STAR, plus a limited-time 25% incentive bonus. DEMEC utility customers can stack Efficiency Smart rebates ($100\u2013$750). Delaware Electric Cooperative members can stack DEC grants of up to $3,000 for 18+ SEER2 air-source heat pumps. HEAR ($8,000/HP) awaits DOE approval. Federal 25C/25D credits expired Dec 31, 2025.",
    sources: [
      {
        label: "DNREC \u2014 Home Energy Rebate Programs",
        url: "https://dnrec.delaware.gov/climate-coastal-energy/energy-office/ira/home-energy-rebates/",
      },
      {
        label: "DNREC \u2014 Inflation Reduction Act Overview",
        url: "https://dnrec.delaware.gov/climate-coastal-energy/energy-office/ira/",
      },
      {
        label: "Energize Delaware \u2014 HPwES Rebate Pricing (PDF)",
        url: "https://energizedelaware.org/wp-content/uploads/2025/09/Rebate-Pricing.pdf",
      },
      {
        label: "Energize Delaware (DESEU)",
        url: "https://energizedelaware.org/",
      },
      {
        label: "Energize Delaware \u2014 Loan Program",
        url: "https://energizedelawareloans.org/home-energy-efficiency-loan-program/",
      },
      {
        label: "Efficiency Smart \u2014 Home Energy Rebates",
        url: "https://www.efficiencysmart.org/home-energy-rebates",
      },
      {
        label: "Delaware Electric Cooperative \u2014 Energy Grants (2026)",
        url: "https://www.delaware.coop/renewable-energy-efficiency-grants",
      },
      {
        label: "DNREC \u2014 Green Energy Program Incentive Rates (PDF)",
        url: "https://documents.dnrec.delaware.gov/energy/services/GreenEnergy/Documents/DPL/GEP-Incentives.pdf",
      },
      {
        label: "DNREC \u2014 Weatherization Assistance Program",
        url: "https://dnrec.delaware.gov/climate-coastal-energy/energy-office/programs/wap/",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "NEEP \u2014 Home Energy Rebates Roundup",
        url: "https://neep.org/blog/home-energy-rebates-roundup-across-northeast-and-mid-atlantic",
      },
      {
        label: "EIA \u2014 Delaware State Energy Profile",
        url: "https://www.eia.gov/state/?sid=DE",
      },
    ],
  },

  KY: {
    stateCode: "KY",
    stateName: "Kentucky",
    status: "limited",
    lastVerified: "2026-12-29",
    lastUpdated: "2026-12-29",
    summary:
      "Kentucky’s statewide rebates haven’t opened. LG&E and KU pay $400 for a heat pump. In homes that already heat with electricity, East Kentucky Power co-ops pay $500 to $1,000 for a ducted heat pump, TVA’s power companies pay $500 or $800 ($1,500 for geothermal), and Kentucky Power pays $400 or $500 for a ducted one. Duke Energy Kentucky pays $300 to $800, and Henderson pays $150 to $350. Federal tax credits ended December 31, 2025, and HEAR and HOMES have no opening date.",
    sources: [
      {
        label: "Kentucky Energy Rebates Program — energyrebates.ky.gov",
        url: "https://energyrebates.ky.gov/",
      },
      {
        label: "LG&E and KU — Residential Rebates",
        url: "https://lge-ku.com/residential-rebates",
      },
      {
        label: "East Kentucky Power Cooperative — Energy Efficiency",
        url: "https://www.ekpc.coop/energy-efficiency",
      },
      {
        label: "TVA EnergyRight — Residential Rebates",
        url: "https://energyright.com/residential/rebates/",
      },
      {
        label: "Kentucky Power — EnergyAdvantage at Home",
        url: "https://www.kentuckypower.com/savings/home/energy-advantage/",
      },
      {
        label: "Duke Energy — HVAC Rebate Amounts (choose Kentucky)",
        url: "https://www.duke-energy.com/home/products/smart-saver/hvac-install",
      },
      {
        label: "Henderson Municipal Power & Light — HVAC Rebate Program",
        url: "https://www.hmpl.com/hvac-system-rebate-program.html",
      },
      {
        label: "Paducah Power System — Ways to Save",
        url: "https://paducahpower.com/pps-tips/ways-to-save/",
      },
      {
        label: "Kentucky Housing Corporation — Weatherization",
        url: "https://www.kyhousing.org/programs/administering-weatherization",
      },
      {
        label: "Kentucky Energy Rebates — FAQ and Resources",
        url: "https://energyrebates.ky.gov/faq-resources/",
      },
      {
        label: "Kentucky Energy Rebates — Draft rules for homes with gas (December 2024, PDF)",
        url: "https://energyrebates.ky.gov/wp-content/uploads/2025/01/KY-Home-Energy-Rebates-Gas-Utility-Companies-Presentation_FINAL-12.4.2024-v2.pdf",
      },
      {
        label: "LG&E and KU — WeCare",
        url: "https://lge-ku.com/wecare",
      },
      {
        label: "LG&E and KU — Energy Efficiency Programs, for the WeCare income limit",
        url: "https://lge-ku.com/energy-efficiency-programs",
      },
      {
        label: "Duke Energy — Smart $aver Rebates",
        url: "https://www.duke-energy.com/home/products/smart-saver",
      },
      {
        label: "Duke Energy — Heat Pump Water Heater Rebate (choose Kentucky)",
        url: "https://www.duke-energy.com/home/products/smart-saver/heat-pump-water-heater",
      },
      {
        label: "Kentucky Power — EnergyAdvantage at Home FAQ (PDF)",
        url: "https://www.kentuckypower.com/lib/docs/savings/home/EnergyAdvantage_for_Home_FAQ.pdf",
      },
      {
        label: "Kentucky Power — Targeted Energy Efficiency",
        url: "https://www.kentuckypower.com/savings/home/targeted-energy-efficiency",
      },
      {
        label: "Kentucky Power — Homeowner Incentive Guide (PDF)",
        url: "https://trccontenthub.com/wp-content/uploads/2025/07/HEI-Incentive-Guide.pdf",
      },
      {
        label: "TVA EnergyRight — Heat Pump Rebate",
        url: "https://energyright.com/residential/rebates/heat-pump/",
      },
      {
        label: "TVA EnergyRight — Geothermal Heat Pump Rebate",
        url: "https://energyright.com/residential/rebates/geothermal-heat-pump/",
      },
      {
        label: "TVA EnergyRight — Mini Split Rebate",
        url: "https://energyright.com/residential/rebates/mini-split/",
      },
      {
        label: "TVA EnergyRight — Heat Pump Water Heater Coupon",
        url: "https://energyright.com/residential/heat-pump-water-heater/",
      },
      {
        label: "TVA EnergyRight Marketplace — Heat Pump Water Heater Coupon",
        url: "https://energyright.clearesult.com/heat-pump-water-heater",
      },
      {
        label: "TVA EnergyRight — Program Guidelines, October 2023 (posted by Decatur Utilities)",
        url: "https://www.decaturutilities.com/_files/ugd/92d8d1_acffbc062aba4a1cb581ae6477e0a51c.pdf",
      },
      {
        label: "TVA EnergyRight — Rebate Schedule, for the geothermal rule (posted by Decatur Utilities)",
        url: "https://www.decaturutilities.com/_files/ugd/92d8d1_635a3b82e39c4913b62eac6eddb591a6.pdf",
      },
      {
        label: "TVA EnergyRight — Financing",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/financing/",
      },
      {
        label: "TVA EnergyRight — Home Uplift",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/",
      },
      {
        label: "TVA EnergyRight — Smart Thermostat Rewards",
        url: "https://energyright.com/residential/rebates/smartthermostat/",
      },
      {
        label: "Henderson Municipal Power & Light — Rebate Amounts (PDF)",
        url: "https://www.hmpl.com/uploads/1/3/6/2/136286291/heating_and_cooling_rebate_program.pdf",
      },
      {
        label: "Henderson Municipal Power & Light — Application Form (PDF)",
        url: "https://www.hmpl.com/uploads/1/3/6/2/136286291/heating_and_cooling_rebate_application.pdf",
      },
      {
        label: "Henderson Municipal Power & Light — Attic Insulation Program",
        url: "https://www.hmpl.com/residential-attic-insulation-program.html",
      },
      {
        label: "Together We Save Kentucky — The 16 member co-ops",
        url: "https://togetherwesaveky.com/cooperatives",
      },
      {
        label: "Blue Grass Energy — Replacing electric heat",
        url: "https://www.bgenergy.com/replacing-resistance-heat",
      },
      {
        label: "Clark Energy — Heat pump rebate",
        url: "https://www.clarkenergy.com/heat-pump-retrofit",
      },
      {
        label: "Cumberland Valley Electric — Energy efficiency programs",
        url: "https://www.cumberlandvalley.coop/energy-efficiency-programs",
      },
      {
        label: "Cumberland Valley Electric — Filed rates (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Cumberland%20Valley%20Electric/Tariff.pdf",
      },
      {
        label: "Farmers RECC — Energy efficiency",
        url: "https://farmersrecc.com/energy-efficiency",
      },
      {
        label: "Fleming-Mason Energy — Heat pump rebates",
        url: "https://www.fme.coop/heat-pump-retrofit",
      },
      {
        label: "Grayson RECC — Heat pump rebate",
        url: "https://graysonrecc.com/heat-pump-retrofit",
      },
      {
        label: "Grayson RECC — Filed rates (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Grayson%20RECC/Tariff.pdf",
      },
      {
        label: "Inter-County Energy — Rebates and loans",
        url: "https://www.intercountyenergy.net/energy-efficiency-rebates",
      },
      {
        label: "Licking Valley RECC — Heat pump rebate and application",
        url: "https://lvrecc.com/heat-pump-retrofit-program/",
      },
      {
        label: "Owen Electric — Rebates",
        url: "https://owenelectric.com/energy-efficiency-rebates",
      },
      {
        label: "Owen Electric — Heat pump application (PDF)",
        url: "https://owenelectric.com/sites/default/files/2026-11/heat-pump-rebate-form-v5.pdf",
      },
      {
        label: "Salt River Electric — Heat pump rebates",
        url: "https://www.srelectric.com/heat-pump-retrofit/",
      },
      {
        label: "Salt River Electric — All rebates",
        url: "https://www.srelectric.com/rebates/",
      },
      {
        label: "Salt River Electric — Heat pump application (PDF)",
        url: "https://www.srelectric.com/wp-content/uploads/2026/04/Heat-Pump-Form.pdf",
      },
      {
        label: "Shelby Energy — Rebates",
        url: "https://shelbyenergy.com/index.php/programs-rebates",
      },
      {
        label: "Taylor County RECC — Energy savings",
        url: "https://tcrecc.com/energy-savings",
      },
      {
        label: "Hopkinsville Electric — Energy Efficiency Rebates, for the electric heat rule",
        url: "https://hop-electric.com/program/energy-efficiency-rebates/",
      },
      {
        label: "Warren RECC — Heat Pump Loan",
        url: "https://www.wrecc.com/heat-pump-loan-program/",
      },
      {
        label: "Hopkinsville Electric — Heat Pump Loan",
        url: "https://hop-electric.com/program/heat-pump-loan-program/",
      },
      {
        label: "West Kentucky RECC — Heat Pump Loan",
        url: "https://www.wkrecc.com/heat-pump-loan-program",
      },
      {
        label: "Tri-County Electric — Heat Pump Loans",
        url: "https://tcemc.org/heat-pump-loans/",
      },
      {
        label: "Kentucky Housing Corporation — 2026 Weatherization Plan (PDF)",
        url: "https://www.kyhousing.org/sites/default/files/2026-11/Attachment%205%2C%20Master%20File.pdf",
      },
      {
        label: "Kentucky Energy and Environment Cabinet — Home Energy Rebates",
        url: "https://eec.ky.gov/Energy/Pages/Kentucky-Home-Energy-Rebates.aspx",
      },
      {
        label: "DOE — Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "ENERGY STAR — Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR — Federal HOMES rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "U.S. Code — HEAR rebate law (42 U.S.C. 18795a)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795a",
      },
      {
        label: "U.S. Code — HOMES rebate law (42 U.S.C. 18795)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795",
      },
      {
        label: "KU — Filed rates, for the smart thermostat amounts (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Kentucky%20Utilities%20Company/Tariff.pdf",
      },
      {
        label: "LG&E — Filed rates, for the smart thermostat amounts (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Louisville%20Gas%20and%20Electric%20Company/Tariff.pdf",
      },
      {
        label: "East Kentucky Power Cooperative — Filed rates (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/East%20Kentucky%20Power%20Cooperative,%20Inc/Tariff.pdf",
      },
      {
        label: "Jackson Energy — Filed rates, for the geothermal amount (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Jackson%20Energy%20Coop.%20Corp/Tariff.pdf",
      },
      {
        label: "Kentucky Power — Filed rates, for the end date and contractor rule (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Kentucky%20Power%20Company/Tariff.pdf",
      },
      {
        label: "Duke Energy Kentucky — Filed rates, for the 2020 limits (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Duke%20Energy%20Kentucky/Tariff.pdf",
      },
      {
        label: "Kentucky Power — Program Quick Reference Guide (PDF)",
        url: "https://www.kentuckypower.com/lib/docs/savings/energyefficiencyprograms/HEIP_Program_Quick_Reference_Guide.pdf",
      },
      {
        label: "Jackson Purchase Energy — Filed rates (PDF)",
        url: "https://psc.ky.gov/tariffs/Electric/Jackson%20Purchase%20Electric%20Coop%20Corp/Tariff.pdf",
      },
      {
        label: "HHS — 2026 Poverty Guidelines",
        url: "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines",
      },
      {
        label: "IRS — 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS — Energy Efficient Home Improvement Credit (25C)",
        url: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
      },
      {
        label: "IRS — Residential Clean Energy Credit (25D)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
      {
        label: "DOE Building America — Climate zones by county",
        url: "https://www.energy.gov/sites/prod/files/2015/10/f27/ba_climate_region_guide_7.3.pdf",
      },
      {
        label: "TVA EnergyRight — Quality Contractor Network",
        url: "https://energyright.com/residential/quality-contractor-network/",
      },
      {
        label: "Kentucky Power — Rebate application site",
        url: "https://homeenergyimprovement.kentuckypowergateway.com/",
      },
      {
        label: "Duke Energy — Find it Duke contractors",
        url: "https://finditduke.duke-energy.com/",
      },
      {
        label: "Henderson Municipal Power & Light — Weatherization Assistance",
        url: "https://www.hmpl.com/weatherization-assistance.html",
      },
      {
        label: "Henderson Municipal Power & Light — Energy audit form (PDF)",
        url: "https://www.hmpl.com/uploads/1/3/6/2/136286291/energy_audit.pdf",
      },
      {
        label: "ENERGY STAR — Design temperatures by county, 2019 edition (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
    ],
  },

  LA: {
    stateCode: "LA",
    stateName: "Louisiana",
    status: "limited",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-26",
    summary:
      "Entergy Louisiana, the largest utility, lists no heat pump rebate, only up to $400 for a heat pump water heater. SWEPCO pays up to $3,500 for a heat pump. Energy Smart in New Orleans pays $200\u2013$500 through December 31, 2026, or while funds last. Claiborne Electric pays up to $500 per unit. Cleco\u2019s 2026 heat pump work ended December 18, with no 2027 amounts posted. HEAR and HOMES haven\u2019t opened. Federal tax credits ended December 31, 2025.",
    sources: [
      {
        label: "Louisiana Department of Conservation and Energy \u2014 Home Energy Rebates",
        url: "https://denr.louisiana.gov/page/home-energy-rebates-programs",
      },
      {
        label: "Entergy Louisiana \u2014 Rebate list",
        url: "https://www.entergylouisiana.com/energyefficiency/residential/retail",
      },
      {
        label: "Cleco \u2014 2026 program manual: heat pump amounts and deadlines (PDF)",
        url: "https://www.cleco.com/docs/default-source/energy-efficiency/contractor/cleco-residential-solutions-program-manual.pdf?sfvrsn=ecea9a9f_48",
      },
      {
        label: "SWEPCO \u2014 Louisiana heat pump and A/C rebate",
        url: "https://www.swepcosolutions.com/programs/residential-programs/louisiana-hvac-incentive-program/",
      },
      {
        label: "Energy Smart New Orleans \u2014 2026 heat pump rebate form (PDF)",
        url: "https://energysmartnola.info/wp-content/uploads/2026/02/ENO_AC_Replacement_Rebate_2026_Fillable.pdf",
      },
      {
        label: "Claiborne Electric \u2014 Heat pump rebate",
        url: "https://our.coop/programs/electric-heat-pump-program/",
      },
      {
        label: "Louisiana Housing Corporation \u2014 Weatherization",
        url: "https://www.lhc.la.gov/weatherization",
      },
      {
        label: "Louisiana Public Service Commission \u2014 Energy efficiency programs",
        url: "https://www.lpsc.louisiana.gov/Efficiency",
      },
      {
        label: "SWEPCO \u2014 Louisiana rebate list, including water heaters",
        url: "https://swepcosolutions.com/rebates/louisiana/",
      },
      {
        label: "SWEPCO \u2014 Water heater rebate rules, August 2026 (PDF)",
        url: "https://swepcosolutions.com/wp-content/uploads/2026/08/Heat-PumpWater-Heater-Rebate-2026.pdf",
      },
      {
        label: "SWEPCO \u2014 Louisiana weatherization program",
        url: "https://www.swepcosolutions.com/programs/residential-programs/louisiana-weatherization-program/",
      },
      {
        label: "Entergy Louisiana \u2014 Rebate application (water heater rule)",
        url: "https://entergylaincentives.com/",
      },
      {
        label: "Entergy Louisiana \u2014 2025 water heater form (PDF)",
        url: "https://www.entergylouisiana.com/wp-content/uploads/ELL_HeatPumpWaterHeater_RebateForm_2025.pdf",
      },
      {
        label: "Entergy Louisiana \u2014 Tune-ups, insulation, and sealing",
        url: "https://www.entergylouisiana.com/energyefficiency/residential/homes",
      },
      {
        label: "Entergy Louisiana \u2014 Income-qualified program",
        url: "https://www.entergylouisiana.com/energyefficiency/residential/low-income",
      },
      {
        label: "Entergy Louisiana \u2014 Service area",
        url: "https://www.entergylouisiana.com/about",
      },
      {
        label: "Energy Smart New Orleans \u2014 Appliance rebates",
        url: "https://energysmartnola.info/residential-appliances/",
      },
      {
        label: "Energy Smart New Orleans \u2014 2026 appliance rebate form (PDF)",
        url: "https://energysmartnola.info/wp-content/uploads/2026/02/ENO_Home_Appliance_Rebate_Form_2026_Fillable.pdf",
      },
      {
        label: "Cleco \u2014 Heat pump and A/C rebate",
        url: "https://clecomarketplace.com/air-conditioning-heat-pump-rebate/",
      },
      {
        label: "Cleco \u2014 Water heater rebate",
        url: "https://clecomarketplace.com/water-heater-replacement-rebate/",
      },
      {
        label: "Cleco \u2014 Geothermal rebate",
        url: "https://clecomarketplace.com/geothermal-heat-pump-rebate/",
      },
      {
        label: "Claiborne Electric \u2014 Water heater programs",
        url: "https://our.coop/programs/electric-water-heater-programs/",
      },
      {
        label: "Atmos Energy \u2014 Louisiana rebates",
        url: "https://atmosenergy.com/ways-save/louisiana-smartchoice-rebates",
      },
      {
        label: "SWEPCO \u2014 Louisiana New Homes Program",
        url: "https://www.swepcosolutions.com/programs/residential-programs/louisiana-new-homes-program/",
      },
      {
        label: "HHS \u2014 2026 federal poverty guidelines",
        url: "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines",
      },
      {
        label: "Louisiana Housing Corporation \u2014 2025 weatherization plan (PDF)",
        url: "https://www.lhc.la.gov/hubfs/PY%202025%20WAP%20State%20Plan-FINAL.pdf",
      },
      {
        label: "Louisiana Public Service Commission \u2014 Co-op participation order (PDF)",
        url: "https://lpscpubvalence.lpsc.louisiana.gov/portal/PSC/ViewFile?fileId=b6cLPt7S7qs%3D",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (May 29, 2026 HEAR rules)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR \u2014 Federal HOMES rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "U.S. Code \u2014 HOMES rebates",
        url: "https://www.law.cornell.edu/uscode/text/42/18795",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "Louisiana Administrative Code 17:I.117 \u2014 Energy code climate zones",
        url: "https://www.law.cornell.edu/regulations/louisiana/La-Admin-Code-tit-17-SS-I-117",
      },
      {
        label: "Louisiana Uniform Construction Code Council \u2014 2027 code notice (PDF)",
        url: "https://luccc.louisiana.gov/wp-content/uploads/Louisiana-Register_August-2026-publication.pdf",
      },
      {
        label: "ENERGY STAR \u2014 Design temperatures by county (PDF)",
        url: "https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf",
      },
      {
        label: "EIA \u2014 Main heating fuel by state, 2020 (PDF)",
        url: "https://www.eia.gov/consumption/residential/data/2020/state/pdf/State%20Space%20Heating%20Fuels.pdf",
      },
      {
        label: "EIA \u2014 Home electric customers by utility, 2024 (PDF)",
        url: "https://www.eia.gov/electricity/sales_revenue_price/pdf/table_6.pdf",
      },
      {
        label: "Federal minimum efficiency for heat pumps (10 CFR 430.32)",
        url: "https://www.ecfr.gov/current/title-10/chapter-II/subchapter-D/part-430/subpart-C/section-430.32",
      },
      {
        label: "New York State Clean Heat \u2014 How heat pumps remove humidity (PDF)",
        url: "https://cleanheatconnect.ny.gov/assets/pdf/Dehumidification%20in%20Heating%20Climates_09_2025.pdf",
      },
    ],
  },

  UT: {
    stateCode: "UT",
    stateName: "Utah",
    status: "limited",
    lastVerified: "2026-06-11",
    lastUpdated: "2026-12-24",
    summary:
      "Rocky Mountain Power Wattsmart offers $450\u20131,700 for heat pumps. Enbridge Gas ThermWise adds $700\u20131,200 for dual-fuel systems. Stack both for $2,450\u20132,650. Federal 25C/25D credits expired Dec 2025. Utah\u2019s $101M IRA rebates (HEAR/HOMES) on hold pending DOE approval \u2014 not launched.",
    sources: [
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Homes Heat Pump Rebates",
        url: "https://wattsmarthomes.com/rebates/air-source-heat-pumps-ut/",
      },
      {
        label: "Enbridge Gas \u2014 ThermWise HVAC Rebates (Utah)",
        url: "https://www.enbridgegas.com/utwyid/save-money/thermwise",
      },
      {
        label: "Utah Clean Energy Hub \u2014 Energy Efficiency Incentives",
        url: "https://hub.utahcleanenergy.org/energy-efficiency/energy-efficiency-incentives/",
      },
      {
        label: "Utah Office of Energy Development \u2014 Energy Efficiency",
        url: "https://energy.utah.gov/homepage/technology/energy-efficiency/",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "Provo City Power \u2014 RenewChoice Conserve Program",
        url: "https://renewchoice.com/programs/conserve/",
      },
      {
        label: "UAMPS \u2014 Smart Energy rebates",
        url: "https://www.uamps.com/smart-energy",
      },
      {
        label: "Utah Community Action \u2014 Home Weatherization",
        url: "https://utahca.org/home-weatherization/",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ (FS-2025-05)",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  SD: {
    stateCode: "SD",
    stateName: "South Dakota",
    status: "limited",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-24",
    summary:
      "South Dakota has no statewide heat pump program and was the first state to decline IRA HEAR/HOMES rebates outright ($68.56M). Federal credits expired. Utility rebates range from $0 (Xcel Energy and NorthWestern Energy) to $4,000 (Otter Tail Power) depending on provider.",
    sources: [
      {
        label: "SD Public Utilities Commission \u2014 Geothermal property tax exemption (its tax credit section is out of date)",
        url: "https://puc.sd.gov/energyefficiency/default.aspx",
      },
      {
        label: "Otter Tail Power \u2014 Heat Pump Rebates (choose your state)",
        url: "https://www.otpco.com/rebates-and-efficiency-programs/programs/heat-pump/",
      },
      {
        label: "Heartland Energy \u2014 Heating & Cooling Rebates",
        url: "https://heartlandenergy.com/for-your-home/heating-cooling-rebates/",
      },
      {
        label: "Sioux Falls \u2014 Heat Pump Rebate Program",
        url: "https://www.siouxfalls.gov/resident-services/utilities-billing/electric-light/rebate-program",
      },
      {
        label: "Sioux Valley Energy \u2014 Programs & Rebates",
        url: "https://www.siouxvalleyenergy.com/programs-and-rebates",
      },
      {
        label: "Southeastern Electric Cooperative \u2014 Heat Pumps",
        url: "https://southeasternelectric.com/member-rebates-incentives/heat-pumps/",
      },
      {
        label: "Black Hills Energy \u2014 SD Electric Residential Rebates",
        url: "https://www.blackhillsenergy.com/efficiency-and-savings/residential-rebates/electric-residential-rebates-south-dakota-and-weston",
      },
      {
        label: "Bright Energy Solutions \u2014 2026 home rebates (PDF)",
        url: "https://www.brightenergysolutions.com/general-uploads/BES_2026_Home_TriFold_Brochure.pdf",
      },
      {
        label: "SD Dept. of Social Services \u2014 Weatherization",
        url: "https://dss.sd.gov/economicassistance/energy_weatherization_assistance.aspx",
      },
      {
        label: "Xcel Energy \u2014 South Dakota home rebates",
        url: "https://sd.my.xcelenergy.com/s/residential/home-rebates",
      },
      {
        label: "Xcel Energy \u2014 South Dakota heating rates",
        url: "https://sd.my.xcelenergy.com/s/residential/heating-cooling/heating-upgrade-rebates",
      },
      {
        label: "Sioux Falls Development Foundation \u2014 Local utilities",
        url: "https://siouxfallsdevelopment.com/doing-business/infrastructure/utilities/",
      },
      {
        label: "Central Electric Cooperative \u2014 Rebates",
        url: "https://www.centralec.coop/rebates-incentives",
      },
      {
        label: "Bright Energy Solutions \u2014 Member utilities",
        url: "https://www.brightenergysolutions.com/members",
      },
      {
        label: "NorthWestern Energy \u2014 Ways to save",
        url: "https://www.northwesternenergy.com/billing-payment/ways-to-save",
      },
      {
        label: "SDCL 10-4-44 \u2014 Geothermal property tax exemption",
        url: "https://sdlegislature.gov/Statutes/10-4-44",
      },
      {
        label: "HARDI \u2014 South Dakota rejects IRA rebate funds (August 2024)",
        url: "https://hardinet.org/posts/advocacy/south-dakota-rejects-ira-funds-for-statewide-electrification-rebate-programs",
      },
      {
        label: "KORN News Radio \u2014 South Dakota\u2019s rebate allocation (October 2024)",
        url: "https://kornradio.com/latestnews/advocates-turn-in-petition-urging-acceptance-of-69m-for-energy-rebates-no-response-from-noem/",
      },
      {
        label: "WOWT \u2014 Black Hills and NorthWestern complete merger (November 2026)",
        url: "https://www.wowt.com/2026/11/16/black-hills-northwestern-energy-complete-merger-bright-horizon-energy/",
      },
    ],
  },

  WY: {
    stateCode: "WY",
    stateName: "Wyoming",
    status: "limited",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-24",
    summary:
      "Rocky Mountain Power\u2019s Wattsmart program pays up to $2,000 for a heat pump, including dual-fuel systems with a gas furnace, and up to $600 for a heat pump water heater. Enbridge Gas pays $700 to $1,200 for dual-fuel systems. Rural co-ops pay $500 to $3,000. Black Hills Energy has no efficiency rebates right now. The federal tax credits have ended, and Wyoming\u2019s $69.2M rebate program (HESP) hasn\u2019t opened.",
    sources: [
      {
        label: "Rocky Mountain Power \u2014 Wattsmart ASHP Rebates (WY)",
        url: "https://wattsmarthomes.com/rebates/air-source-heat-pumps-wy/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Dual-Fuel Heat Pumps (WY)",
        url: "https://wattsmarthomes.com/rebates/dual-fuel-heat-pumps-wy/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Ductless Heat Pumps (WY)",
        url: "https://wattsmarthomes.com/rebates/ductless-heat-pumps-wy/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Heat Pump and Window Bundle (WY)",
        url: "https://wattsmarthomes.com/rebates/air-source-heat-pump-window-bundle-wy/",
      },
      {
        label: "Rocky Mountain Power \u2014 Wattsmart Heat Pump Water Heaters (WY)",
        url: "https://wattsmarthomes.com/rebates/heat-pump-water-heaters-wy/",
      },
      {
        label: "Enbridge Gas \u2014 ThermWise Wyoming 2026 (PDF)",
        url: "https://www.enbridgegas.com/-/media/Extranet-Pages/utidwy/save-money/thermwise/appliance-rebates/Appl_HVAC-SF_WY.pdf",
      },
      {
        label: "Wyoming Energy Authority \u2014 Home Energy Savings Program",
        url: "https://wyoenergy.org/home-energy-savings-program/",
      },
      {
        label: "Wyoming DFS \u2014 Weatherization Assistance Program",
        url: "https://dfs.wyo.gov/assistance-programs/home-utilities-energy-assistance/weatherization-assistance-program-wap-2/",
      },
      {
        label: "Black Hills Energy \u2014 Wyoming Residential Rebates",
        url: "https://www.blackhillsenergy.com/efficiency-and-savings/residential-rebates/cheyenne-electric-laramie-county-residential-rebates",
      },
      {
        label: "Carbon Power & Light \u2014 Rebates",
        url: "https://www.carbonpower.com/rebates-2025",
      },
      {
        label: "High West Energy \u2014 Residential Rebates",
        url: "https://www.highwest.coop/rebates/residential",
      },
      {
        label: "Wyrulec \u2014 Rebates",
        url: "https://www.wyrulec.com/rebates",
      },
      {
        label: "Big Horn REA \u2014 Rebates",
        url: "https://www.bighornrea.com/rebates",
      },
      {
        label: "Lower Valley Energy \u2014 Residential Conservation",
        url: "https://www.lvenergy.com/energy-efficiency/conservation-residential/",
      },
      {
        label: "Lower Valley Energy \u2014 Residential Incentive Amounts (PDF)",
        url: "https://www.lvenergy.com/wp-content/uploads/FY27-Residential-Incentive-Chart.pdf",
      },
      {
        label: "Wheatland REA \u2014 Rebates",
        url: "https://www.wheatlandrea.com/rebates",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "Wyoming Public Media \u2014 HESP Funding Freeze",
        url: "https://www.wyomingpublicmedia.org/natural-resources-energy/2025-04-11/a-wyoming-program-to-help-people-save-on-electric-bills-is-held-up-in-federal-funds-freeze",
      },
      {
        label: "Wyoming Public Media \u2014 HESP Restarted by DOE (June 17, 2026)",
        url: "https://www.wyomingpublicmedia.org/natural-resources-energy/2026-06-17/wyoming-energy-savings-program-rebooted-by-the-department-of-energy",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "WOWT \u2014 Black Hills and NorthWestern complete merger (November 2026)",
        url: "https://www.wowt.com/2026/11/16/black-hills-northwestern-energy-complete-merger-bright-horizon-energy/",
      },
    ],
  },
  MS: {
    stateCode: "MS",
    stateName: "Mississippi",
    status: "limited",
    lastVerified: "2026-12-26",
    lastUpdated: "2026-12-26",
    summary:
      "Mississippi\u2019s statewide rebates haven\u2019t opened. Entergy Mississippi pays $500\u2013$1,100 for a ducted heat pump. TVA EnergyRight pays $500\u2013$800 ($1,500 for geothermal) in homes that already heat with electricity. Mississippi Power pays $160\u2013$200 a ton, and some electric co-ops pay $400. Federal tax credits have expired, and HEAR and HOMES have no opening date.",
    sources: [
      {
        label: "Entergy Mississippi \u2014 Heating & Cooling Rebates",
        url: "https://www.entergymississippi.com/energyefficiency/residential/heating-cooling",
      },
      {
        label: "Entergy Mississippi \u2014 Heating & Cooling Terms (2025, PDF)",
        url: "https://www.entergymississippi.com/wp-content/uploads/heating-cooling-terms-conditions.pdf",
      },
      {
        label: "Entergy Mississippi \u2014 Appliance Rebates (heat pump water heaters)",
        url: "https://www.entergymississippi.com/energyefficiency/residential/appliances",
      },
      {
        label: "Entergy Mississippi \u2014 Appliance Rebate Form (2025, PDF)",
        url: "https://www.entergymississippi.com/wp-content/uploads/Appliance_Combo_Brochure.pdf",
      },
      {
        label: "Entergy Mississippi \u2014 Home Energy Audit",
        url: "https://www.entergymississippi.com/energyefficiency/residential/energy-audit",
      },
      {
        label: "Mississippi Power \u2014 Rebates & Incentives",
        url: "https://www.mississippipower.com/residential/ways-to-save/rebates---incentives.html",
      },
      {
        label: "Mississippi Power \u2014 2026 HVAC Rebate Form (PDF)",
        url: "https://www.mississippipower.com/content/dam/mississippi-power/residential/ways-to-save/rebates/2026/12-16_MKT_REEP-HVAC_Rebate_Form.pdf",
      },
      {
        label: "Mississippi Power \u2014 Heat Pump Water Heater Rebate Form (PDF)",
        url: "https://www.mississippipower.com/content/dam/mississippi-power/residential/ways-to-save/rebates/9-24_MKT_REEP_Heat-Pump-Water-Heater.pdf",
      },
      {
        label: "Mississippi Power \u2014 Insulation Rebate Form (PDF)",
        url: "https://www.mississippipower.com/content/dam/mississippi-power/residential/ways-to-save/rebates/2026/05-12_MKT_REEP-Insulation_Rebate%20form.pdf",
      },
      {
        label: "Mississippi Power \u2014 Geothermal",
        url: "https://www.mississippipower.com/residential/ways-to-save/renewable-energy/geothermal.html",
      },
      {
        label: "TVA EnergyRight \u2014 Residential Rebates",
        url: "https://energyright.com/residential/rebates/",
      },
      {
        label: "TVA EnergyRight \u2014 Heat Pump Rebate",
        url: "https://energyright.com/residential/rebates/heat-pump/",
      },
      {
        label: "TVA EnergyRight \u2014 Geothermal Heat Pump Rebate",
        url: "https://energyright.com/residential/rebates/geothermal-heat-pump/",
      },
      {
        label: "TVA EnergyRight \u2014 Mini Split Rebate",
        url: "https://energyright.com/residential/rebates/mini-split/",
      },
      {
        label: "TVA EnergyRight Marketplace \u2014 Heat Pump Water Heater Coupon",
        url: "https://energyright.clearesult.com/heat-pump-water-heater",
      },
      {
        label: "TVA EnergyRight \u2014 Program Guidelines, October 2023 (posted by Decatur Utilities)",
        url: "https://www.decaturutilities.com/_files/ugd/92d8d1_acffbc062aba4a1cb581ae6477e0a51c.pdf",
      },
      {
        label: "TVA EnergyRight \u2014 Rebate Schedule, for the geothermal rule (posted by Decatur Utilities)",
        url: "https://www.decaturutilities.com/_files/ugd/92d8d1_635a3b82e39c4913b62eac6eddb591a6.pdf",
      },
      {
        label: "TVA EnergyRight \u2014 Financing",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/financing/",
      },
      {
        label: "TVA EnergyRight \u2014 Home Uplift",
        url: "https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/",
      },
      {
        label: "Tallahatchie Valley EPA \u2014 Heat Pump Loan",
        url: "https://tvepa.com/services/heat-pump-loan/",
      },
      {
        label: "Starkville Utilities \u2014 TVA Rebates",
        url: "https://www.starkvilleutilities.com/residential/save_money.phtml",
      },
      {
        label: "Electric Cooperatives of Mississippi \u2014 Member Co-ops",
        url: "https://www.ecm.coop/member-co-ops/",
      },
      {
        label: "Southwest Electric \u2014 Comfort Advantage",
        url: "https://southwestelectric.coop/comfort-advantage/",
      },
      {
        label: "Singing River Electric \u2014 Heat Pump Rebate",
        url: "https://singingriver.com/my-home/heat-pumps/",
      },
      {
        label: "Singing River Electric \u2014 Comfort Advantage",
        url: "https://singingriver.com/my-home/comfort-advantage/",
      },
      {
        label: "Coast Electric \u2014 Comfort Advantage Incentives (2023, PDF)",
        url: "https://coastelectric.coop/wp-content/uploads/2023/05/CA-incentive-flyer-Revised-with-Apartments-5-16-23.pdf.pdf",
      },
      {
        label: "Pearl River Valley Electric \u2014 Comfort Advantage (2023)",
        url: "https://help.prvepa.com/article/29-comfort-advantage",
      },
      {
        label: "Dixie Electric \u2014 Comfort Advantage",
        url: "https://www.dixieepa.com/energy-solutions/comfort-advantage/",
      },
      {
        label: "Southern Pine Electric \u2014 Member Programs",
        url: "https://southernpine.coop/member-programs/",
      },
      {
        label: "Magnolia Electric Power \u2014 New Home Incentive (FAQ)",
        url: "https://mepcoop.com/faq",
      },
      {
        label: "Mississippi Development Authority \u2014 Office of Energy",
        url: "https://mississippi.org/community-resources/office-of-energy/",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR \u2014 Federal HOMES rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (updated HEAR guidance)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "DOE \u2014 Home Energy Rebate Amounts by State",
        url: "https://www.energy.gov/articles/biden-harris-administration-announces-state-and-tribe-allocations-home-energy-rebate",
      },
      {
        label: "DOE \u2014 Rebates for Work Already Done",
        url: "https://www.energy.gov/cmei/scep/slsc/home-energy-rebates-program/articles/doe-provides-states-and-territories-retroactive",
      },
      {
        label: "U.S. Code \u2014 HEAR rebate law (42 U.S.C. 18795a)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795a",
      },
      {
        label: "U.S. Code \u2014 HOMES rebate law (42 U.S.C. 18795)",
        url: "https://www.law.cornell.edu/uscode/text/42/18795",
      },
      {
        label: "MDHS \u2014 Weatherization Assistance Program",
        url: "https://www.mdhs.ms.gov/wap/",
      },
      {
        label: "MDHS \u2014 2026 Weatherization State Plan (draft, PDF)",
        url: "https://www.mdhs.ms.gov/wp-content/uploads/2026/08/2026-DOE-WX-State-Plan-Draft-2-VR.pdf",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "EIA \u2014 Home Heating Fuel by State, 2020 (PDF)",
        url: "https://www.eia.gov/consumption/residential/data/2020/state/pdf/State%20Space%20Heating%20Fuels.pdf",
      },
      {
        label: "DOE Building America \u2014 Climate zones by county",
        url: "https://www.energy.gov/sites/prod/files/2015/10/f27/ba_climate_region_guide_7.3.pdf",
      },
    ],
  },
  MT: {
    stateCode: "MT",
    stateName: "Montana",
    status: "limited",
    lastVerified: "2026-09-22",
    lastUpdated: "2026-12-29",
    summary:
      "NorthWestern Energy offers $450 per air-source heat pump (Aug 2026\u2013Jun 2027 cycle) and up to $3,000 for a heat pump water heater replacing an electric water heater. Cooperatives pay more: Flathead Electric $600\u2013$1,560 for variable-speed systems, Missoula Electric $1,400\u2013$1,800 for HPWHs. Bozeman has offered $500 for HPWHs, but the city\u2019s rebate page was gone when we checked on December 24, 2026, so call the city before you count on it. Missoula County\u2019s rebate has closed, and the county\u2019s page no longer lists it. Federal 25C/25D expired Dec 2025 and Montana\u2019s geothermal credit was repealed. HEAR and HOMES have not launched.",
    sources: [
      {
        label: "Montana DEQ \u2014 Home Energy Rebates Program",
        url: "https://deq.mt.gov/energy/Programs/efficiency",
      },
      {
        label: "NorthWestern Energy \u2014 E+ Existing Home Electric Rebates (Form 3743, 2026\u201327)",
        url: "https://www.northwesternenergy.com/docs/default-source/default-document-library/billing-and-payment/e-programs/e-rebate-electric-existing-home.pdf",
      },
      {
        label: "NorthWestern Energy \u2014 HPWH Program",
        url: "https://northwesternenergyhpwh.com/",
      },
      {
        label: "NorthWestern Energy \u2014 HPWH Program FAQ",
        url: "https://northwesternenergyhpwh.com/faq/",
      },
      {
        label: "Flathead Electric Cooperative \u2014 Air Source Heat Pumps",
        url: "https://www.flatheadelectric.com/energy-solutions/energy-efficiency-rebate-programs/residential-rebate-programs/heat-pumps/air-source-heat-pumps/",
      },
      {
        label: "Flathead Electric Cooperative \u2014 Heat Pump Water Heaters",
        url: "https://www.flatheadelectric.com/energy-solutions/energy-efficiency-rebate-programs/residential-rebate-programs/heat-pump-water-heaters/",
      },
      {
        label: "Missoula Electric Cooperative \u2014 Ductless Heat Pumps",
        url: "https://missoulaelectric.com/energy-efficiency/residential-energy-efficiency/ductless-heat-pumps/",
      },
      {
        label: "Missoula Electric Cooperative \u2014 Heat Pump Water Heaters",
        url: "https://missoulaelectric.com/energy-efficiency/residential-energy-efficiency/heat-pump-water-heaters/",
      },
      {
        label: "Missoula Electric Cooperative \u2014 Income-Qualified Rebate Program",
        url: "https://missoulaelectric.com/energy-efficiency/residential-energy-efficiency/low-income-energy-efficiency-rebate-program/",
      },
      {
        label: "Yellowstone Valley Electric \u2014 Add-on Heat Pump Rebate",
        url: "https://www.yvec.com/member-services/rebates/add-on-heat-pump-rebate/",
      },
      {
        label: "Yellowstone Valley Electric \u2014 Geothermal Heat Pump Rebate",
        url: "https://www.yvec.com/member-services/rebates/geothermal-heat-pump-rebate/",
      },
      {
        label: "Lower Yellowstone REC \u2014 Rebates",
        url: "https://lyrec.com/rebates",
      },
      {
        label: "Montana-Dakota Utilities \u2014 Residential Rebates",
        url: "https://www.montana-dakota.com/energy-efficiency/savings-for-your-home/",
      },
      {
        label: "Missoula County \u2014 Resources for Residents",
        url: "https://www.missoulacounty.gov/departments/planning-development-and-sustainability/climate-action/resources-for-residents/",
      },
      {
        label: "Montana DEQ \u2014 Alternative Energy Revolving Loan Program",
        url: "https://deq.mt.gov/energy/Programs/AERLP",
      },
      {
        label: "Montana DOR \u2014 Repealed tax credits",
        url: "https://revenue.mt.gov/taxes/repealed/",
      },
      {
        label: "Montana DPHHS \u2014 LIHEAP & Weatherization Assistance",
        url: "https://dphhs.mt.gov/HCSD/energyassistance/index",
      },
      {
        label: "LIHEAP Clearinghouse \u2014 Montana Profile",
        url: "https://liheapch.acf.gov/profiles/Montana.htm",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },
  NE: {
    stateCode: "NE",
    stateName: "Nebraska",
    status: "limited",
    lastVerified: "2026-06-11",
    lastUpdated: "2026-09-11",
    summary:
      "Nebraska has no statewide heat pump rebate and no state tax credit. Utility rebates are the primary incentive: NPPD EnergyWise offers $400\u2013$1,200 for ASHPs, OPPD pays a flat $525, and LES offers $1,000. The City of Lincoln adds up to $3,000 for homeowners at or below 80% of Lincoln AMI ($4,000 combined with LES). Dollar and Energy Saving Loans offer 1.5\u20135% financing. Federal 25C/25D expired Dec 2025. HEAR/HOMES ($91M) not yet launched.",
    sources: [
      {
        label: "DWEE \u2014 Energy Loans, Grants & Rebates (IRA Status)",
        url: "https://dee.nebraska.gov/aid/energy-loans-grants-rebates",
      },
      {
        label: "DWEE \u2014 Dollar & Energy Saving Loans",
        url: "https://dee.nebraska.gov/state-energy-information/dollar-energy-saving-loans",
      },
      {
        label: "OPPD \u2014 HVAC Smart Rebates",
        url: "https://www.oppd.com/residential/products-services/save-money-save-energy/hvac-smart-rebates/",
      },
      {
        label: "LES \u2014 Sustainable Energy Program",
        url: "https://www.les.com/sustainability/sustainable-energy-program",
      },
      {
        label: "City of Lincoln \u2014 Heat Pump Incentives",
        url: "https://www.lincoln.ne.gov/City/Projects-Programs-Initiatives/Resilient-Lincoln/Heat-Pump-Incentives",
      },
      {
        label: "NPPD \u2014 EnergyWise Residential Incentives",
        url: "https://nppd.energywisenebraska.com/residential/",
      },
      {
        label: "DWEE \u2014 Nebraska Weatherization Assistance Program",
        url: "https://dee.nebraska.gov/aid/nebraska-weatherization-assistance-program",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  OK: {
    stateCode: "OK",
    stateName: "Oklahoma",
    status: "limited",
    lastVerified: "2026-12-28",
    lastUpdated: "2026-12-28",
    summary:
      "PSO pays $600\u2013$1,400 for a ducted heat pump. Edmond Electric pays $175\u2013$300 a ton for an all-electric one. Verdigris Valley and East Central pay $300 or $500 a ton with gas, propane or oil backup heat. CKenergy pays $2,000 a ton for new geothermal. OG&E\u2019s HVAC rebate needs a call to confirm, because its rules don\u2019t mention heat pumps. Oklahoma\u2019s HEAR and HOMES rebates haven\u2019t opened, and the state says a timeline is likely in late 2027. Federal 25C/25D ended December 31, 2025.",
    sources: [
      {
        label: "Oklahoma Dept. of Commerce \u2014 State Energy Office (HEAR and HOMES)",
        url: "https://www.okcommerce.gov/community-development/local-governments-edos/oklahoma-state-energy-office/",
      },
      {
        label: "OG&E \u2014 Rebates",
        url: "https://www.oge.com/web/portal/label_ord/energy-solutions/efficiency-programs/rebates",
      },
      {
        label: "OG&E \u2014 Oklahoma HVAC Rules, 2026 (PDF)",
        url: "https://www.oge.com/documents/d/portal/ok-hvac-replacement-guidelines-1",
      },
      {
        label: "OG&E \u2014 Efficiency Programs",
        url: "https://www.oge.com/web/portal/label_ord/energy-solutions/efficiency-programs",
      },
      {
        label: "PSO Power Forward \u2014 Heat Pumps",
        url: "https://powerforwardwithpso.com/programs/heat-pump/",
      },
      {
        label: "PSO Power Forward \u2014 Rebates",
        url: "https://powerforwardwithpso.com/rebates/",
      },
      {
        label: "PSO Power Forward \u2014 Questions and Answers",
        url: "https://powerforwardwithpso.com/support/frequently-asked-questions/",
      },
      {
        label: "PSO \u2014 Online Rebate Application",
        url: "https://pso-esp.com/",
      },
      {
        label: "Oklahoma Electric Cooperative \u2014 Rebates",
        url: "https://okcoop.org/rebates/",
      },
      {
        label: "Edmond Electric \u2014 Rebate Summary, 2026 (PDF)",
        url: "https://www.edmondok.gov/DocumentCenter/View/3157/WISE-REBATE-SUMMARY-RESIDENTIAL-and-COMMERCIAL-2026",
      },
      {
        label: "Edmond Electric \u2014 Heat Pump Rebates",
        url: "https://www.edmondok.gov/1292/Heat-Pump-Rebates",
      },
      {
        label: "Northeast Oklahoma Electric Cooperative \u2014 Rebates",
        url: "https://www.noec.coop/energy-solutions/rebates/",
      },
      {
        label: "Verdigris Valley Electric Cooperative \u2014 Rebates",
        url: "https://www.vvec.com/rebates",
      },
      {
        label: "East Central Oklahoma Electric Cooperative \u2014 Rebates",
        url: "https://ecoec.com/rebates",
      },
      {
        label: "CKenergy \u2014 Geothermal Rebate",
        url: "https://www.ckenergy.coop/energy-efficiency-geothermals",
      },
      {
        label: "Central Rural Electric Cooperative \u2014 Rebates",
        url: "https://mycentral.coop/rebates",
      },
      {
        label: "Central Rural Electric Cooperative \u2014 Program Guide, 2025 (PDF)",
        url: "https://mycentral.coop/sites/default/files/documents/2025_program_Guide.pdf",
      },
      {
        label: "Cimarron Electric Cooperative \u2014 2026 Rebates",
        url: "https://cimarronelectric.com/home/member-center/rebate-form/",
      },
      {
        label: "OMPA \u2014 WISE Rebate Program",
        url: "https://ompa.com/programs/wise-rebate-program/",
      },
      {
        label: "OMPA \u2014 Participating Cities, 2025 (PDF)",
        url: "https://www.ompa.com/wp-content/uploads/2025/03/WISE-Participation-By-City.pdf",
      },
      {
        label: "Oklahoma Natural Gas \u2014 Heating System Rebates",
        url: "https://www.oklahomanaturalgas.com/save-money/rebates-and-incentives/residential-rebates/residential-rebates-heating-system",
      },
      {
        label: "Oklahoma Dept. of Commerce \u2014 Weatherization Assistance",
        url: "https://www.okcommerce.gov/weatherization/",
      },
      {
        label: "City of Oklahoma City \u2014 Green Home Loan",
        url: "https://www.okc.gov/Infrastructure-Development/Development-Planning/Housing-Neighborhood-Programs/Sustainability/Green-Home-Loan",
      },
      {
        label: "U.S. DOE \u2014 Home Energy Rebates Program Notice 26-2",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "ENERGY STAR \u2014 HEAR Program Limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR \u2014 HOMES Program Limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
      {
        label: "IRS \u2014 Residential Clean Energy Credit (25D)",
        url: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
      },
    ],
  },

  KS: {
    stateCode: "KS",
    stateName: "Kansas",
    status: "limited",
    lastVerified: "2026-12-28",
    lastUpdated: "2027-01-01",
    summary:
      "Evergy paid $500\u2013$1,000 for a ducted heat pump in 2026, only to replace a heat pump, or a central air conditioner in a home with electric heat. Call to confirm its 2027 amounts. Wheatland pays $50 per half ton. KEPCo lists $50\u2013$125 per half ton for its 17 member co-ops to pass on, so confirm with yours. Midwest Energy offers on-bill financing. Kansas\u2019s HEAR and HOMES rebates aren\u2019t open yet. Federal 25C/25D expired Dec 2025.",
    sources: [
      {
        label: "KCC \u2014 Kansas Home Rebates (HEAR/HOMES Status)",
        url: "https://www.kcc.ks.gov/kansas-energy-office/kansas-home-rebates",
      },
      {
        label: "Kansas Home Rebates \u2014 FAQ",
        url: "https://kshomerebates.gov/faq/",
      },
      {
        label: "Evergy \u2014 Heating and Cooling Rebates",
        url: "https://www.evergy.com/ways-to-save/discounts-link/heating-and-cooling",
      },
      {
        label: "Evergy \u2014 Kansas Rebate Incentive Chart (PDF)",
        url: "https://www.evergy.com/-/media/documents/ways-to-save/discounts/kansas-rebate-incentive-chart.pdf",
      },
      {
        label: "Evergy \u2014 Heat Pump Rebates",
        url: "https://www.evergy.com/ways-to-save/discounts-link/heating-and-cooling/heat-pump",
      },
      {
        label: "Evergy \u2014 Kansas Rebate Terms and Conditions (PDF)",
        url: "https://www.evergy.com/-/media/documents/ways-to-save/discounts/kansas-hvac-terms-and-conditions.pdf",
      },
      {
        label: "Evergy \u2014 Home Efficiency Financing",
        url: "https://www.evergy.com/ways-to-save/discounts-link/heating-and-cooling/home-efficiency-financing",
      },
      {
        label: "Kansas City BPU \u2014 2026 Budget Book (PDF)",
        url: "https://bpu.com/wp-content/uploads/2026/08/2026-Budget-Book-Web.pdf",
      },
      {
        label: "Midwest Energy \u2014 How$mart Financing",
        url: "https://www.mwenergy.com/environmental/energy-efficiency/howsmart",
      },
      {
        label: "Midwest Energy \u2014 How$mart Questions (PDF)",
        url: "https://www.mwenergy.com/assets/uploads/pages/Howsmart_FAQs.pdf",
      },
      {
        label: "Wheatland Electric \u2014 Rebates",
        url: "https://www.weci.net/rebates",
      },
      {
        label: "FreeState Electric \u2014 Rebates",
        url: "https://freestate.coop/rebates",
      },
      {
        label: "FreeState Electric \u2014 Time of Use Rate",
        url: "https://freestate.coop/time-use",
      },
      {
        label: "Caney Valley Electric \u2014 Rebates",
        url: "https://caneyvalley.com/rebates",
      },
      {
        label: "KEPCo \u2014 Energy Efficiency Rebate Program",
        url: "https://www.kepco.org/energy-efficiency-rebate-program/",
      },
      {
        label: "KEPCo \u2014 Member Co-ops",
        url: "https://kepco.org/members",
      },
      {
        label: "KHRC \u2014 Weatherization Assistance Program",
        url: "https://kshousingcorp.org/weatherization-assistance/",
      },
      {
        label: "KHRC \u2014 Weatherization Application (PDF)",
        url: "https://kshousingcorp.org/wp-content/uploads/2024/06/Standardized-Weatherization-Application-2.23.26.pdf",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "ENERGY STAR \u2014 Federal HOMES rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/homes-program",
      },
      {
        label: "DOE \u2014 Program Notice 26-2 (HEAR rule changes)",
        url: "https://www.energy.gov/documents/program-notice-26-2",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },

  WV: {
    stateCode: "WV",
    stateName: "West Virginia",
    status: "limited",
    lastVerified: "2026-08-22",
    lastUpdated: "2026-12-24",
    summary:
      "West Virginia\u2019s $88.2M IRA programs (HEAR up to $8,000, HOMES up to $20,000) entered a pilot phase in 2026 \u2014 statewide waitlist registration is open via WVOE\u2019s Neighborly portal, installations begin after the pilot, and DOE\u2019s June 2026 rules ban fuel switching (like-for-like upgrades only). Appalachian Power offers $300\u2013$400 for mini-splits and HPWHs. Mon Power and Potomac Edison offer no rebates. Federal 25C/25D expired Dec 2025.",
    sources: [
      {
        label: "WV Office of Energy \u2014 Home Energy Rebate Programs",
        url: "https://energywv.org/programs-initiatives/home-energy-rebate-programs/",
      },
      {
        label: "WV Office of Energy \u2014 Home Efficiency Appliance Rebates (HEAR)",
        url: "https://energywv.org/programs-initiatives/home-energy-rebate-programs/home-efficiency-appliance-rebates/",
      },
      {
        label: "WV Office of Energy \u2014 Home Owner Managing Energy Savings (HOMES)",
        url: "https://energywv.org/programs-initiatives/home-energy-rebate-programs/home-owner-managing-energy-savings/",
      },
      {
        label: "TakeCharge WV \u2014 Appalachian Power Rebates",
        url: "https://takechargewv.com/rebates",
      },
      {
        label: "WVCAD \u2014 Weatherization Assistance Program",
        url: "https://wvcad.org/sustainability/weatherization-assistance-program",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },
  AR: {
    stateCode: "AR",
    stateName: "Arkansas",
    status: "limited",
    lastVerified: "2026-06-11",
    lastUpdated: "2027-01-01",
    summary:
      "Arkansas heat pump incentives are limited to utility rebates. SWEPCO paid $250\u2013$600/ton in 2026 and advertised up to $2,500. OG\u0026E\u2019s Arkansas rebates were closed in December 2026, and it said they would return in 2027. Entergy Arkansas has no central HP rebate. Federal 25C/25D expired Dec 2025. The state\u2019s $105M HEAR/HOMES allocation has not launched.",
    sources: [
      {
        label: "Arkansas DEQ \u2014 Home Energy Rebates Program",
        url: "https://www.adeq.state.ar.us/energy/assistance/home-energy-rebates.aspx",
      },
      {
        label: "ENERGY STAR \u2014 Federal HEAR rebate limits",
        url: "https://www.energystar.gov/partner-resources/state-and-tribal-rebate-programs/hear-program",
      },
      {
        label: "SWEPCO \u2014 Residential Energy Improvement Incentives",
        url: "https://swepcosavings.com/residential/residential-improvement-incentives",
      },
      {
        label: "SWEPCO \u2014 2026 REIP Incentive Table (PDF)",
        url: "https://swepcosavings.com/downloads/2026/REIP_Incentive_Table-2026.pdf",
      },
      {
        label: "OG\u0026E \u2014 Arkansas Rebates",
        url: "https://www.oge.com/wps/portal/ord/energy-solutions/efficiency-programs/rebates",
      },
      {
        label: "Entergy Arkansas \u2014 Residential Efficiency Programs",
        url: "https://www.entergyarkansas.com/energyefficiency/residential/point-of-purchase",
      },
      {
        label: "Carroll Electric Cooperative (Arkansas) \u2014 Home Energy Audits",
        url: "https://www.carrollecc.com/energy-audits",
      },
      {
        label: "North Arkansas Electric Cooperative \u2014 Energy Efficiency Loans",
        url: "https://www.naeci.com/loans",
      },
      {
        label: "Arkansas DEQ \u2014 Weatherization Assistance Program",
        url: "https://www.adeq.state.ar.us/energy/assistance/wap.aspx",
      },
      {
        label: "IRS \u2014 25C/25D Termination FAQ",
        url: "https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb",
      },
    ],
  },
};

/**
 * Format a YYYY-MM-DD date string for display.
 * Uses UTC to prevent server/client timezone drift.
 */
export function formatDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Calculate days since verification date.
 * Uses UTC to prevent timezone drift between server/client.
 * Returns 0 if date is in the future (clock skew protection).
 */
export function getDaysSinceVerification(lastVerified: string): number {
  const verified = new Date(`${lastVerified}T00:00:00Z`);
  const now = new Date();
  const todayUTC = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const diffMs = todayUTC.getTime() - verified.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

/**
 * Check if verification is stale (> 90 days old).
 * Exactly 90 days = not stale.
 */
export function isStale(lastVerified: string): boolean {
  return getDaysSinceVerification(lastVerified) > 90;
}

export function getStatusDisplay(status: IncentiveStatus): {
  label: string;
  emoji: string;
  colorClass: string;
  bgClass: string;
} {
  switch (status) {
    case "open":
      return {
        label: "Open",
        emoji: "🟢",
        colorClass: "text-green-700",
        bgClass: "bg-green-100",
      };
    case "limited":
      return {
        label: "Limited / Region-Dependent",
        emoji: "🟡",
        colorClass: "text-yellow-800",
        bgClass: "bg-yellow-100",
      };
    case "paused":
      return {
        label: "Paused / Closed",
        emoji: "🔴",
        colorClass: "text-red-700",
        bgClass: "bg-red-100",
      };
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}
