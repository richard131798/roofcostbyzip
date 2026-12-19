export interface RoofGuide {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readTime: string;
  updated: string;
  quickAnswer: string;
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  skipOrWarningTitle: string;
  skipOrWarningBody: string;
  copyBoxTitle: string;
  copyBoxText: string;
  ctaZip: string;
  ctaMaterial: 'asphalt' | 'metal' | 'tile' | 'cedar' | 'tpo';
  ctaLabel: string;
  faqs: { q: string; a: string }[];
}

export const ROOF_GUIDES: RoofGuide[] = [
  {
    slug: 'roof-cost-per-square-2026',
    title: 'Roof Cost Per Square in 2026',
    seoTitle: 'Roof Cost Per Square 2026 (Material & Labor)',
    description: '2026 US roof replacement cost per square (100 sq ft) broken down by architectural shingles, metal, clay tile, cedar, and regional labor.',
    category: 'Pricing Benchmark',
    readTime: '6 min read',
    updated: '2026-04-01',
    quickAnswer: 'In 2026, installed roof replacement costs average $490–$640 per square for architectural asphalt shingles, $980–$1,280 per square for 24-gauge standing seam metal, and $1,150–$1,550 per square for clay or concrete tile. One roofing square equals 100 square feet of roof surface area, not floor area.',
    tableTitle: '2026 Installed Cost Per Roofing Square (100 sq ft)',
    tableHeaders: ['Roofing Material', 'Material / Sq', 'Base Labor / Sq', 'Tear-Off & Felt', 'Installed Total / Sq'],
    tableRows: [
      ['Architectural Asphalt', '$235', '$255', '$100', '$590 (Range $490–$690)'],
      ['Class 4 Impact Asphalt', '$315', '$265', '$100', '$680 (Range $570–$790)'],
      ['TPO 60-Mil Flat Membrane', '$365', '$390', '$105', '$860 (Range $720–$1,020)'],
      ['Standing Seam Metal (24ga)', '$540', '$485', '$105', '$1,130 (Range $980–$1,380)'],
      ['Western Red Cedar Shake', '$590', '$495', '$110', '$1,195 (Range $1,020–$1,450)'],
      ['Clay / Concrete Barrel Tile', '$640', '$560', '$120', '$1,320 (Range $1,150–$1,620)'],
    ],
    sections: [
      {
        heading: 'How Contractors Convert Home Square Footage Into Roofing Squares',
        paragraphs: [
          'Homeowners frequently multiply their interior living area by $5 per square foot and end up 25% to 40% below real contractor quotes. Roofers price by surface area in 100-square-foot units called squares, starting from the ground-level roofed footprint (including garage, eaves, and overhangs) rather than heated interior floor space.',
          'Next, roof slope multiplies the footprint. A walkable 4/12 pitch adds 5.4% surface area (1.054×), a standard 6/12 pitch adds 11.8% (1.118×), and a steep 12/12 roof adds 41.4% (1.414×). Contractors then add 10% waste for simple gables or 15% waste for cut-up hip-and-valley roofs. A 2,000 sq ft single-story ranch at 6/12 pitch with 10% waste measures 24.6 squares—meaning you buy 25 full squares.',
        ],
        bullets: [
          '1 Roofing Square = 100 sq ft of roof surface (3 bundles of standard architectural shingles).',
          'Pitch multiplier: 4/12 = 1.054×, 6/12 = 1.118×, 9/12 = 1.250×, 12/12 = 1.414×.',
          'Waste allowance: 10% on straight gables, 12%–15% on hips, dormers, and intersecting valleys.',
          'Steep-slope labor surcharge: 9/12 pitches add 18% labor; 12/12 pitches add 34% labor for jacks and harnesses.',
        ],
      },
      {
        heading: 'Why Regional Labor Indexes Shift Identical Roofs by $4,500+',
        paragraphs: [
          'Material wholesale prices from GAF, Owens Corning, and CertainTeed vary by less than 8% across the lower 48 states. The real price swing comes from regional labor rates, workers-compensation insurance, landfill tipping fees, and municipal building permits.',
          'Using RSMeans-calibrated multipliers, a 25-square architectural shingle roof in Dallas, Texas (0.91× labor index, ~$340 permit) averages $12,350, whereas the exact same 25-square roof in Los Angeles, California (1.28× index, ~$780 permit) or Westchester, New York (1.32× index, ~$690 permit) lands between $15,800 and $17,400.',
        ],
      },
      {
        heading: 'Hidden Line Items That Inflate Per-Square Bids',
        paragraphs: [
          'A low per-square headline price often hides high unit-rate change orders once the old roof is stripped off. Before signing any proposal, lock in written per-unit pricing for rotted 7/16-inch OSB decking sheets ($75–$115/sheet), chimney step-and-counter flashing ($450–$850), and double-layer tear-off removal ($45–$60/sq extra).',
        ],
      },
    ],
    skipOrWarningTitle: 'When to Reject a Per-Square Quote Immediately',
    skipOrWarningBody: 'Walk away from any contractor who quotes a single lump sum without listing total squares ordered, shingle brand/line, underlayment type, and per-sheet plywood replacement cost. Vague lump-sum bids are the #1 source of surprise $2,500 decking bills on installation day.',
    copyBoxTitle: 'Copyable Per-Square Bid Verification Checklist',
    copyBoxText: 'Roof Cost Verification Questions:\n1. Total measured roof squares (including waste %): ____ sq\n2. Exact shingle/panel brand, model & wind rating: ____\n3. Underlayment & ice-and-water shield linear feet: ____\n4. Tear-off layers included & dumpster disposal fee: $____\n5. Unit price per extra 4x8 OSB decking sheet: $____ / sheet',
    ctaZip: '43215',
    ctaMaterial: 'asphalt',
    ctaLabel: 'Calculate Your Exact Squares by ZIP →',
    faqs: [
      {
        q: 'How many roofing squares is a 2,000 square foot house?',
        a: 'A single-story 2,000 sq ft footprint with a 6/12 roof pitch and 10% waste equals 24.6 squares (billed as 25 squares). A two-story 2,000 sq ft home has a smaller footprint (~1,150–1,300 sq ft) and typically needs 15 to 17 squares.',
      },
      {
        q: 'What is included in a standard cost-per-square estimate?',
        a: 'A complete turnkey per-square quote includes tear-off of 1 existing layer, synthetic underlayment, ice-and-water shield in valleys/eaves, drip edge, starter strips, main shingles or panels, ridge cap, pipe boots, dumpster, and building permit.',
      },
      {
        q: 'Why do two roofers measure different square counts for the same house?',
        a: 'Differences usually come from waste factor (10% vs 15%) or whether the estimator measured by satellite (EagleView/Hover) versus rough ladder taping. Ask to see the satellite measurement report.',
      },
    ],
  },
  {
    slug: 'insurance-roof-claim-checklist',
    title: 'Insurance Roof Claim Checklist',
    seoTitle: 'Insurance Roof Claim Checklist (2026 Guide)',
    description: 'Step-by-step 2026 homeowner roof insurance claim checklist: RCV vs ACV payouts, hail documentation, adjuster meeting rules, and deductible laws.',
    category: 'Insurance Claims',
    readTime: '7 min read',
    updated: '2026-04-01',
    quickAnswer: 'To maximize a legitimate storm or hail roof claim in 2026, document collateral ground damage (dented gutters, downspouts, AC fins) within 72 hours, confirm whether your policy pays Replacement Cost Value (RCV) or Actual Cash Value (ACV), and have a licensed local roofer attend the insurance adjuster inspection.',
    tableTitle: 'RCV vs. ACV Roof Insurance Payout Comparison ($15,000 Roof, $2,000 Deductible)',
    tableHeaders: ['Policy Feature', 'Replacement Cost (RCV)', 'Actual Cash Value (ACV)', 'Homeowner Cash Impact'],
    tableRows: [
      ['Approved Replacement Scope', '$15,000', '$15,000', 'Same Xactimate scope'],
      ['Depreciation Withheld (12-yr roof)', '$5,400 (recoverable)', '$5,400 (permanent)', 'ACV deducts age forever'],
      ['Policy Deductible', '$2,000', '$2,000', 'Paid by homeowner'],
      ['Check #1 Released Upfront', '$7,600', '$7,600', 'Starts project deposit'],
      ['Check #2 After Completion Invoice', '$5,400 released', '$0 released', 'RCV saves $5,400 out-of-pocket'],
    ],
    sections: [
      {
        heading: 'Step 1: Verify Storm Date & Collateral Damage Before Calling Your Carrier',
        paragraphs: [
          'Calling your insurance company to "just have someone look at the roof" opens a formal CLUE report claim on your property record—even if the adjuster pays $0. Before filing, pull NOAA storm hail/wind dates for your ZIP code and inspect soft-metal collateral indicators first.',
          'Adjusters look for consistent physical evidence across soft aluminum surfaces: bruised gutters, pitted box vents, dented window screens, and spatter marks on oxidized metal. Take timestamped photos from ground level and attic decking using a pinless moisture meter before any contractor climbs the roof.',
        ],
        bullets: [
          'Photograph hail dents on aluminum downspouts, garage door trim, and AC condenser fins.',
          'Check your policy Declarations Page for wind/hail percentage deductibles (1%–2% of dwelling coverage is common in TX, CO, and FL).',
          'Never sign a Contingency Agreement with a storm-chasing contractor before confirming their local office and state license.',
        ],
      },
      {
        heading: 'Step 2: Understand Xactimate Supplements & Code Upgrade Coverage',
        paragraphs: [
          'Insurance adjusters write scopes using Xactimate regional pricing. Initial adjuster scopes frequently omit mandatory local building-code items such as ice-and-water barrier, drip edge flashing, starter course, or re-decking rotted plank sheathing.',
          'If your policy carries Ordinance & Law coverage (typically 10% of Coverage A), your contractor can submit a photo-backed code supplement citing the exact municipal IRC statute so the carrier funds code-required upgrades.',
        ],
      },
      {
        heading: 'Step 3: Recoverable Depreciation & Deductible Compliance',
        paragraphs: [
          'On an RCV policy, your carrier issues Check #1 for ACV minus your deductible, then holds back Recoverable Depreciation until your roofer submits the final invoice and completion photos. In states like Texas (HB 2102), Florida, and Colorado, waiving or rebating the deductible is illegal and can trigger claim fraud denial.',
        ],
      },
    ],
    skipOrWarningTitle: 'Never File a Claim for Pure Age Wear or Minor Shingle Blow-Off',
    skipOrWarningBody: 'If your roof is 18+ years old with curling granules and no verified hail or wind event—or if repair costs sit within $1,500 of your deductible—pay cash instead of filing. A $0 or small paid claim can trigger a 20%–35% premium surcharge or non-renewal at policy anniversary.',
    copyBoxTitle: 'Copyable Adjuster Meeting & Supplement Request Script',
    copyBoxText: 'Claim Documentation Checklist for Adjuster Inspection:\n- Policy Type Confirmed: [ ] RCV  [ ] ACV  |  Wind/Hail Deductible: $____\n- Ordinance & Law Code Coverage Confirmed: [ ] Yes (___%)  [ ] No\n- Verified NOAA Storm Date for ZIP: ____\n- Missing Xactimate Line Items to Review: Drip edge, starter strip, ice & water shield, ridge vent, steep/2-story charges, permit fee.',
    ctaZip: '75201',
    ctaMaterial: 'asphalt',
    ctaLabel: 'Benchmark Your Insurance Scope by ZIP →',
    faqs: [
      {
        q: 'Will filing a roof claim raise my homeowners insurance rate?',
        a: 'A single weather/Act-of-God claim usually raises rates less than a negligence claim, but multiple claims within 3–5 years frequently trigger surcharges or non-renewal. Only file when verified storm damage clearly exceeds your deductible by $3,000+.',
      },
      {
        q: 'What is a roof surface payment schedule endorsement?',
        a: 'Many 2026 policies automatically downgrade roofs older than 10–15 years from RCV to a depreciated percentage payout table. Check your endorsements page before assuming full replacement coverage.',
      },
      {
        q: 'Should I show my contractor the insurance adjuster estimate?',
        a: 'Yes, once you vet the contractor. Sharing the line-item Xactimate scope (you can redact personal policy numbers) allows an honest roofer to spot omitted code items like drip edge or ice shield.',
      },
    ],
  },
  {
    slug: 'how-to-compare-roofer-quotes',
    title: 'How to Compare 3 Roofer Quotes',
    seoTitle: 'How to Compare 3 Roofer Quotes (2026 Red Flags)',
    description: 'Learn how to compare 3 roofing contractor bids side-by-side in 2026: line-item traps, workmanship warranties, payment schedules, and license checks.',
    category: 'Contractor Vetting',
    readTime: '6 min read',
    updated: '2026-04-01',
    quickAnswer: 'When comparing 3 roof replacement bids, normalize every quote to the exact same square count, underlayment weight, flashing scope, and per-sheet plywood price. Never accept the cheapest bid if it reuses old step flashing, omits ice-and-water barrier, or demands more than 33% upfront.',
    tableTitle: 'Side-by-Side Roofer Bid Audit Matrix (Red Flags vs. Pro Standards)',
    tableHeaders: ['Bid Line Item', 'Pro Contractor Spec', 'Cheap-Bid Red Flag', 'Cost Difference'],
    tableRows: [
      ['Underlayment', 'Synthetic + 6 ft Ice & Water', '15-lb organic felt only', '$650 – $1,100'],
      ['Flashing Scope', 'New aluminum step & chimney', 'Reuse old rusted flashing', '$500 – $950'],
      ['Decking Contingency', 'Written $85/sheet OSB rate', 'Not listed ("extra as needed")', '$800 – $2,400'],
      ['Ventilation', 'Balanced ridge + soffit NFA', 'Mix box vents + ridge vent', '$450 – $850'],
      ['Payment Schedule', '20%–33% deposit, balance on pass', '50%+ cash deposit upfront', 'High default risk'],
    ],
    sections: [
      {
        heading: 'Normalize All 3 Bids to Identical Material & Flashing Specs',
        paragraphs: [
          'Two quotes for "25 squares of architectural shingles" can differ by $3,800 because Bid A includes complete synthetic underlayment, new lead/silicone pipe boots, aluminum W-valley metal, and new chimney counter-flashing, while Bid B installs shingles over old felt and caulks over corroded 25-year-old flashing.',
          'Always require itemized written specifications naming the exact shingle manufacturer and series (for example, Owens Corning Duration, GAF Timberline HDZ, or CertainTeed Landmark), nail count per shingle (4 vs 6 nails), and cleanup magnet-sweep guarantee.',
        ],
        bullets: [
          'Verify active state roofing/GC license and call the insurer on the Certificate of Insurance (COI) directly.',
          'Confirm workers-compensation coverage—if an uninsured crew member falls off your roof, your homeowner policy can be sued.',
          'Require a written 5-to-10-year workmanship warranty separate from the manufacturer material warranty.',
          'Hold back the final 10%–15% payment until the municipal building inspector signs off on the permit.',
        ],
      },
      {
        heading: 'The Manufacturer Warranty Trap Homeowners Miss',
        paragraphs: [
          'Standard "Lifetime Limited" shingle warranties are heavily prorated after year 10 and exclude labor and tear-off unless the contractor installs a full 4-component matching system (starter, underlayment, shingles, ridge cap) and registers the warranty.',
          'Do not overpay $3,500 purely for a "Golden/Platinum" extended warranty if the base contractor is charging 30% above market—compare the actual labor-backed workmanship term and company age in your ZIP code.',
        ],
      },
    ],
    skipOrWarningTitle: 'Walk Away From High-Pressure "Today-Only" Kitchen Table Pricing',
    skipOrWarningBody: 'National franchises that start at $28,000 and magically drop to $19,500 "if you sign before I leave tonight" rely on 50%+ sales commissions. Legitimate local roofers hold written estimates valid for 15 to 30 days.',
    copyBoxTitle: 'Copyable 3-Bid Comparison Email Template',
    copyBoxText: 'Hi [Contractor Name],\nThanks for inspecting our roof. To compare bids apples-to-apples, could you confirm these 5 items in writing on your proposal?\n1. Exact square count & waste factor\n2. Synthetic underlayment + ice-and-water shield coverage\n3. New pipe boots, drip edge & step flashing included (yes/no)\n4. Unit rate per additional 4x8 OSB decking sheet\n5. Active liability + workers-comp COI and municipal permit included.',
    ctaZip: '19102',
    ctaMaterial: 'asphalt',
    ctaLabel: 'Compare Local Bids Against ZIP Index →',
    faqs: [
      {
        q: 'How many roof replacement quotes should I get?',
        a: 'Get exactly 3 written quotes from licensed local roofers with at least 5 years under the same business name. Two quotes rarely expose an outlier; five quotes create analysis paralysis.',
      },
      {
        q: 'What is a fair deposit for a roof replacement?',
        a: 'A fair deposit is 20% to 33% upon material delivery or contract signing (capped at 33% by law in states like PA and CA), with final payment due only after installation, magnet nail sweep, and permit sign-off.',
      },
      {
        q: 'Should I choose the middle quote automatically?',
        a: 'Not automatically. Choose the contractor whose written scope includes full flashing replacement, synthetic underlayment, verified workers-comp insurance, and a price within 10%–15% of your local ZIP benchmark.',
      },
    ],
  },
  {
    slug: 'metal-vs-asphalt-roi',
    title: 'Metal vs. Asphalt Roof ROI (2026)',
    seoTitle: 'Metal vs Asphalt Roof Cost & 30-Year ROI (2026)',
    description: '2026 financial math comparing standing seam metal vs architectural asphalt shingles: upfront spread, 30-year total cost, energy savings, and resale ROI.',
    category: 'Material ROI',
    readTime: '6 min read',
    updated: '2026-04-01',
    quickAnswer: 'Architectural asphalt shingles cost roughly half as much upfront ($12,800 vs. $26,400 on a 2,000 sq ft home) and deliver higher short-term resale recoup (61%–68%). Standing seam metal wins financially only if you stay in the home 20+ years, live in a hurricane/hail discount state, or avoid a second mid-life asphalt replacement.',
    tableTitle: '30-Year Total Cost of Ownership: 2,000 sq ft Home (24.6 Squares)',
    tableHeaders: ['Financial Metric', 'Architectural Asphalt', 'Standing Seam Metal (24ga)', 'Financial Winner'],
    tableRows: [
      ['Year 0 Installed Cost', '$13,200', '$26,800', 'Asphalt saves $13,600 upfront'],
      ['Year 22 Second Replacement (3% infl.)', '$25,300 (est.)', '$0 (lasts 45–60 yrs)', 'Metal avoids 2nd install'],
      ['30-Year Maintenance & Pipe Boots', '$1,400', '$750', 'Metal (-$650)'],
      ['Annual Cooling Energy Savings', 'Baseline', '$180–$320 / yr (Sun Belt)', 'Metal (~$6,000 over 25 yrs)'],
      ['Home Resale Recoup (Within 5 Yrs)', '61%–68%', '54%–62%', 'Asphalt on short holds'],
    ],
    sections: [
      {
        heading: 'The 18-Year Break-Even Rule',
        paragraphs: [
          'If you plan to sell your home within 3 to 10 years, architectural asphalt shingles win every time. Appraisers rarely add more than $7,000 to $10,000 in market value for a $27,000 standing seam metal roof over a crisp new architectural shingle roof.',
          'Once your holding period crosses 18 to 22 years—especially in Florida, Texas, or Arizona where UV and insurance age limits force asphalt replacement at year 15 to 18—standing seam metal overtakes asphalt in total lifecycle cost because you skip a second inflation-adjusted tear-off.',
        ],
        bullets: [
          'Staying < 10 years: Install architectural asphalt (or Class 4 impact asphalt in hail zones) and invest the $13,000 difference.',
          'Staying 20+ years in FL/TX/CO/Mountain Snow: Install 24-gauge concealed-fastener standing seam metal.',
          'Never compare architectural shingles to cheap exposed-fastener agricultural metal panels—exposed rubber screw washers leak by year 12.',
        ],
      },
      {
        heading: 'Insurance & Energy Credits That Narrow the Spread',
        paragraphs: [
          'In Texas, Colorado, Florida, and coastal North Carolina, UL 2218 Class 4 metal roofs frequently qualify for 15%–30% annual homeowners insurance discounts ($350–$900/year). Combined with Energy Star cool-roof pigments cutting attic heat gain by 15%–25%, the effective break-even shrinks from 22 years to roughly 13–15 years in Sun Belt ZIP codes.',
        ],
      },
    ],
    skipOrWarningTitle: 'Do Not Buy Exposed-Fastener Metal Thinking It Is a 50-Year Roof',
    skipOrWarningBody: 'Barn-style R-panel or corrugated metal with exposed neoprene-washer screws costs $16,000–$19,000, but thermal expansion loosens thousands of screws every 10–12 years. If you want true 50-year metal longevity, specify concealed-clip standing seam—otherwise stick with Class 4 architectural shingles.',
    copyBoxTitle: 'Copyable Metal vs. Asphalt Bid Comparison Spec',
    copyBoxText: 'Dual-Option Contractor Request:\nPlease quote BOTH options for our roof:\nOption A: Architectural Asphalt Shingles (30-yr / Class 4 SBS upgrade optional) + synthetic underlayment.\nOption B: 24-Gauge Concealed-Fastener Standing Seam Metal (Kynar 500 PVDF finish) + high-temp 250°F peel-and-stick underlayment.\nInclude itemized tear-off, flashing, and permit fees for each.',
    ctaZip: '33101',
    ctaMaterial: 'metal',
    ctaLabel: 'Compare Metal vs Asphalt in Your ZIP →',
    faqs: [
      {
        q: 'Does a metal roof increase home resale value enough to pay for itself?',
        a: 'No. National remodeling cost-vs-value studies show standing seam metal recoups 54%–62% at resale, compared to 61%–68% for architectural asphalt shingles. Metal pays off through longevity and insurance/energy savings, not instant flip profit.',
      },
      {
        q: 'Can you install a metal roof over existing asphalt shingles?',
        a: 'Some local codes permit installing metal over 1 flat layer of shingles using 1×4 furring strips, saving ~$1,500 in tear-off. However, skipping tear-off hides rotted decking and can void high-wind warranties—full tear-off is the stronger choice.',
      },
      {
        q: 'Does a standing seam metal roof block cell phone or Wi-Fi signals?',
        a: 'In practice, residential cell signal enters primarily through windows and walls, so homeowners rarely notice indoor signal degradation from a residential metal roof.',
      },
    ],
  },
  {
    slug: 'signs-you-need-new-roof',
    title: '7 Signs You Need a New Roof',
    seoTitle: '7 Signs You Need a New Roof vs Repair (2026)',
    description: 'Decisive 2026 diagnostic guide: 7 physical roof failure signs, the 30% repair-vs-replace rule, attic decking checks, and remaining lifespan math.',
    category: 'Home Inspection',
    readTime: '5 min read',
    updated: '2026-04-01',
    quickAnswer: 'Replace rather than repair your roof when shingles are past 75% of their rated lifespan (18+ years for asphalt), damage covers more than 30% of any slope, granules fill your downspouts exposing black fiberglass mat, or attic plywood shows widespread dark water staining and soft delamination.',
    tableTitle: 'Repair vs. Full Roof Replacement Decision Matrix',
    tableHeaders: ['Observed Symptom', 'Typical Repair Cost', 'Verdict', 'Reasoning'],
    tableRows: [
      ['1–2 cracked neoprene pipe boots', '$350 – $650', 'REPAIR', 'Localized rubber failure; shingles intact'],
      ['Single missing shingle tab (roof < 10 yrs)', '$300 – $550', 'REPAIR', 'Spot match possible if tabs remain pliable'],
      ['Granules piling in gutters + bald spots', 'N/A (systemic)', 'REPLACE', 'UV mat exposure triggers rapid leaks'],
      ['Curling/cupping across south/west slope', 'N/A (systemic)', 'REPLACE', 'Asphalt oils evaporated; wind uplift imminent'],
      ['Spongy decking or daylight in attic', '$12,000+ full scope', 'REPLACE', 'Structural sheathing rot compromises safety'],
    ],
    sections: [
      {
        heading: 'The 5 Exterior Signs You Can Spot From the Ground With Binoculars',
        paragraphs: [
          'You do not need to climb a steep ladder to diagnose an end-of-life roof. Walk the perimeter on a clear morning with binoculars and check south- and west-facing slopes first, as they absorb the heaviest UV radiation.',
        ],
        bullets: [
          'Heavy mineral granule piles at gutter downspouts (looks like coarse black sand)—signals UV breakdown.',
          'Clawing, cupping, or lifted shingle edges that catch wind gusts.',
          'Horizontal wind-crease lines across shingle tabs just below the sealant strip.',
          'Rusted or separated step flashing along chimneys, dormers, and sidewalls.',
          'Sagging ridge lines or wavy rafters indicating moisture-weakened decking or structural deflection.',
        ],
      },
      {
        heading: 'The 2 Attic Checks Most Homeowners Skip',
        paragraphs: [
          'Climb into the attic with a bright flashlight and a $45 pinless moisture meter right after a steady rain. Look along the underside of roof nails (frost or rust indicates poor attic ventilation and condensation) and test dark stains near chimney chases and valleys. Moisture readings above 18%–20% in plywood sheathing confirm an active leak.',
        ],
      },
      {
        heading: 'The 30% Repair-vs-Replace Threshold',
        paragraphs: [
          'Building codes in Florida, California, and many IRC municipalities enforce a 25%–30% rule: if more than 25% to 30% of a roof section requires repair within 12 months, the entire section must be brought up to current code. Even where code does not force it, spending $3,500 patching an 18-year-old roof is sunk money that delivers zero warranty protection.',
        ],
      },
    ],
    skipOrWarningTitle: 'Do Not Replace a 9-Year-Old Roof Because of Black Algae Streaks Alone',
    skipOrWarningBody: 'Dark vertical streaks on north-facing slopes are usually harmless Gloeocapsa magma algae, not structural rot. If shingles lie flat with intact granules and zero attic leaks, a $400–$600 professional low-pressure soft wash restores curb appeal without a $14,000 replacement.',
    copyBoxTitle: 'Copyable 10-Minute Homeowner Roof Self-Audit',
    copyBoxText: 'Homeowner Roof Self-Audit:\n[ ] Roof age confirmed (permit/disclosure): ____ years\n[ ] Gutter downspout granule buildup: Low / Moderate / Heavy\n[ ] South & West slope curling/cracking: Yes / No\n[ ] Attic flashlight check (daylight or wet rafters): Clear / Leak Found\n[ ] Pinless moisture meter reading on stained decking: ____% (>18% = active)',
    ctaZip: '30303',
    ctaMaterial: 'asphalt',
    ctaLabel: 'Estimate Your Replacement Budget by ZIP →',
    faqs: [
      {
        q: 'How do I find out how old my roof is if I bought the house recently?',
        a: 'Search your city or county online building-permit portal by street address for the most recent re-roof permit date, or check the seller disclosure packet from closing.',
      },
      {
        q: 'Can I repair a leaking roof myself with roof cement?',
        a: 'Roofing tar or caulk is strictly a 30-day emergency patch. Sun bakes roof cement brittle within one season; permanent repairs require lifting shingles to replace cracked pipe boots or rusted flashing.',
      },
      {
        q: 'When is the cheapest time of year to replace a roof?',
        a: 'Late winter (February–March) and late autumn (November) typically yield 5%–10% lower contractor pricing and faster scheduling than peak summer and post-storm spring backlogs.',
      },
    ],
  },
];
