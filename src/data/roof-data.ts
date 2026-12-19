export interface StateRoofIndex {
  code: string;
  name: string;
  slug: string;
  laborIndex: number;
  avgPermitUsd: number;
  sampleZip: string;
  climateZone: string;
  zipRanges: [number, number][]; // inclusive 3-digit ZIP prefix ranges
  featured?: boolean;
}

export interface RoofMaterialSpec {
  id: 'asphalt' | 'metal' | 'tile' | 'cedar' | 'tpo';
  slug: string;
  name: string;
  shortName: string;
  materialPerSq: number; // USD per roofing square (100 sq ft)
  laborPerSq: number;    // National baseline labor per square (1.00 index)
  lifespanYears: string;
  windRatingMph: string;
  hailRating: string;
  weightPerSqLbs: string;
  roiRecoupPct: string;
  bestFor: string;
  skipWhen: string;
  summary: string;
  highlights: string[];
  maintenanceNotes: string[];
  faqs: { q: string; a: string }[];
  recommendedPartner: string;
}

export interface RoofPitchSpec {
  id: '4' | '6' | '9' | '12';
  label: string;
  angleDeg: number;
  areaMultiplier: number;
  laborMultiplier: number;
  walkability: string;
  peakY: number; // SVG peak Y coordinate (lower = steeper)
}

export interface DeepStateProfile {
  code: string;
  slug: string;
  name: string;
  pageTitle: string;
  metaDesc: string;
  sampleZip: string;
  metroExamples: string;
  codeTag: string;
  codeBenchmark: string;
  buildingCode: string;
  weatherDriver: string;
  insuranceNote: string;
  skipOrEngineer: string;
  localInsights: string[];
  recommendedMaterial: 'asphalt' | 'metal' | 'tile' | 'cedar' | 'tpo';
  faqs: { q: string; a: string }[];
}

export const ROOF_PITCHES: RoofPitchSpec[] = [
  { id: '4', label: '4/12', angleDeg: 18.4, areaMultiplier: 1.054, laborMultiplier: 1.0, walkability: 'Walkable (standard)', peakY: 96 },
  { id: '6', label: '6/12', angleDeg: 26.6, areaMultiplier: 1.118, laborMultiplier: 1.06, walkability: 'Moderate slope', peakY: 74 },
  { id: '9', label: '9/12', angleDeg: 36.9, areaMultiplier: 1.25, laborMultiplier: 1.18, walkability: 'Steep (harness/jacks)', peakY: 46 },
  { id: '12', label: '12/12', angleDeg: 45.0, areaMultiplier: 1.414, laborMultiplier: 1.34, walkability: 'Very steep (scaffolding)', peakY: 22 },
];

export const ROOF_MATERIALS: RoofMaterialSpec[] = [
  {
    id: 'asphalt',
    slug: 'architectural-shingles',
    name: 'Architectural Asphalt Shingles',
    shortName: 'Architectural Asphalt',
    materialPerSq: 235,
    laborPerSq: 255,
    lifespanYears: '25–30 yrs',
    windRatingMph: '130 mph (Class F/H)',
    hailRating: 'Class 2–4 (SBS)',
    weightPerSqLbs: '240–320 lbs',
    roiRecoupPct: '61%–68%',
    bestFor: 'Standard residential homes targeting lowest upfront cost and fast 2-day turnaround.',
    skipWhen: 'Skip standard architectural shingles on roof pitches below 2/12, homes in coastal salt-spray zones within 1 mile of the ocean, or properties where you plan to stay 40+ years and want zero mid-cycle replacement.',
    summary: 'Laminated fiberglass-mat dimensional shingles account for roughly 75% of US residential roof replacements due to predictable crew availability and balanced 25-to-30-year service life.',
    highlights: [
      'Typical 2,000 sq ft home (24.6 squares at 6/12 pitch) lands between $9,800 and $15,200 nationally.',
      'Upgrading to UL 2218 Class 4 impact-resistant SBS modified shingles adds $65–$95 per square but unlocks 10%–28% homeowners insurance discounts in hail states.',
      'Fastest crew installation: 1–2 working days including single-layer tear-off and synthetic underlayment.',
      'Requires balanced ridge-and-soffit attic ventilation (1:150 or 1:300 NFA) to keep manufacturer warranties valid.',
    ],
    maintenanceNotes: [
      'Inspect pipe boots and step flashing every 3 years; neoprene collars crack around year 10–12.',
      'Check gutters after windstorms for excessive mineral granule shedding that exposes black asphalt mat.',
      'Trim overhanging tree limbs at least 6 feet back to prevent moss retention and abrasion.',
    ],
    faqs: [
      {
        q: 'How much do architectural shingles cost per square installed in 2026?',
        a: 'Installed architectural asphalt shingles average $490 to $640 per square (100 sq ft) nationwide in 2026, including synthetic underlayment, starter strips, ridge cap, and standard single-layer tear-off.',
      },
      {
        q: 'Are architectural shingles worth the upgrade over 3-tab shingles?',
        a: 'Yes. Architectural shingles cost only $40–$60 more per square than 3-tab shingles, resist winds up to 130 mph versus 60–70 mph for 3-tab, and last 8–12 years longer.',
      },
      {
        q: 'How many bundles of architectural shingles equal one roofing square?',
        a: 'Standard architectural shingles require 3 bundles per roofing square (100 sq ft), plus 10%–15% waste factor for hips, valleys, and starter courses.',
      },
    ],
    recommendedPartner: 'modernize-roof',
  },
  {
    id: 'metal',
    slug: 'standing-seam-metal',
    name: 'Standing Seam Metal Roof',
    shortName: 'Standing Seam Metal',
    materialPerSq: 540,
    laborPerSq: 485,
    lifespanYears: '45–60 yrs',
    windRatingMph: '140–160 mph',
    hailRating: 'Class 4 (24-gauge)',
    weightPerSqLbs: '100–150 lbs',
    roiRecoupPct: '54%–62%',
    bestFor: 'Long-term homeowners in hurricane, wildfire, or heavy-snow zones seeking 50-year durability.',
    skipWhen: 'Skip standing seam metal if you plan to sell within 5 years (resale rarely recovers the full $12,000+ upfront premium over asphalt), or if an HOA explicitly bans visible metal ribs.',
    summary: 'Concealed-fastener 24-gauge steel or aluminum standing seam panels lock together above the drainage plane, eliminating exposed screw washers that leak on cheaper agricultural ribbed panels.',
    highlights: [
      'Typical 2,000 sq ft home (24.6 squares at 6/12 pitch) runs $22,400 to $34,800 depending on regional sheet-metal labor.',
      '24-gauge Galvalume steel with Kynar 500 / PVDF finish resists chalking and fading for 35–40 years.',
      'Reflective cool-roof coatings cut summer attic heat gain by 15%–25% in Sun Belt climates.',
      'Lightweight 100–150 lbs per square requires zero structural truss reinforcement on existing shingle homes.',
    ],
    maintenanceNotes: [
      'Never let bare copper, treated lumber, or carbon steel fasteners contact Galvalume panels to prevent galvanic corrosion.',
      'Inspect snow guards and silicone-booted pipe flashings every 5 years in freeze-thaw climates.',
      'Use coastal-grade 0.032-inch aluminum panels instead of steel if the home sits within 1,500 feet of saltwater.',
    ],
    faqs: [
      {
        q: 'Why does standing seam metal cost twice as much as exposed-fastener metal?',
        a: 'Standing seam uses thicker 24-gauge concealed-clip panels that expand and contract thermally without wallowing out screw holes. Exposed-fastener panels require replacing hundreds of rubber washers every 10–12 years.',
      },
      {
        q: 'Is a metal roof louder during heavy rain?',
        a: 'Over solid plywood decking, high-temp ice-and-water underlayment, and attic insulation, a standing seam roof measures roughly 52 dB in rain—virtually identical to asphalt shingles at 46–50 dB.',
      },
      {
        q: 'What metal gauge should homeowners specify on a bid?',
        a: 'Specify 24-gauge steel (or 0.032-inch aluminum near the coast) with Kynar 500 PVDF paint and high-temperature self-adhering underlayment rated to 250°F.',
      },
    ],
    recommendedPartner: 'angi-roofing',
  },
  {
    id: 'tile',
    slug: 'clay-tile',
    name: 'Clay & Concrete Barrel Tile',
    shortName: 'Clay / Concrete Tile',
    materialPerSq: 640,
    laborPerSq: 560,
    lifespanYears: '50–75 yrs',
    windRatingMph: '150+ mph (foam/screw)',
    hailRating: 'Class 3–4 (concrete)',
    weightPerSqLbs: '850–1,100 lbs',
    roiRecoupPct: '52%–60%',
    bestFor: 'Southwest, Florida, and California homes engineered for heavy Class A fireproof tile roofs.',
    skipWhen: 'Walk away from clay or concrete tile unless a licensed structural engineer verifies your roof trusses can carry 900–1,100 lbs per square; retrofitting standard asphalt framing adds $6,000–$14,000 in structural work.',
    summary: 'Fired clay and extruded concrete tiles deliver unmatched thermal mass, Class A non-combustible fire resistance, and 50+ year tile longevity—though the waterproof underlayment underneath still needs renewal every 25–30 years.',
    highlights: [
      'Typical 2,000 sq ft home costs $26,800 to $41,500 installed with double-layer 40-lb or synthetic SBS underlayment.',
      'Lift-and-relay (re-felting existing unbroken tiles) saves 30%–40% compared to brand-new tile procurement.',
      'Air channel beneath curved S-tiles acts as a natural thermal break in Arizona, Florida, and Southern California.',
      'High-wind zones require foam adhesive or stainless steel hurricane clips on perimeter and field tiles.',
    ],
    maintenanceNotes: [
      'Budget $300–$600 every 5 years to replace cracked tiles caused by HVAC technicians or falling palm fronds.',
      'Never pressure-wash clay tiles at high PSI; use low-pressure soft-wash biocide to avoid stripping glaze.',
      'Plan a tile lift-and-relay underlayment replacement around year 25–30 before leaks hit the decking.',
    ],
    faqs: [
      {
        q: 'How much heavier is clay or concrete tile than asphalt shingles?',
        a: 'Clay and concrete tile weighs 850 to 1,100 lbs per square—roughly 3 to 4 times heavier than architectural asphalt shingles (240–320 lbs per square).',
      },
      {
        q: 'If tiles last 60 years, why do tile roofs leak at year 25?',
        a: 'The tiles shed bulk water, but the felt or modified-bitumen underlayment beneath them is the true waterproof barrier. Extreme attic heat degrades underlayment in 20–30 years.',
      },
      {
        q: 'Is concrete tile cheaper than fired terracotta clay tile?',
        a: 'Yes. Concrete tile typically costs $120–$220 less per square for material than imported fired clay tile, though installation labor is nearly identical due to weight.',
      },
    ],
    recommendedPartner: 'modernize-roof',
  },
  {
    id: 'cedar',
    slug: 'cedar-shake',
    name: 'Western Red Cedar Shake',
    shortName: 'Cedar Shake',
    materialPerSq: 590,
    laborPerSq: 495,
    lifespanYears: '30–40 yrs',
    windRatingMph: '130–145 mph',
    hailRating: 'Class 3–4 (heavy split)',
    weightPerSqLbs: '350–450 lbs',
    roiRecoupPct: '50%–58%',
    bestFor: 'Historic, craftsman, and mountain homes requiring authentic hand-split wood curb appeal.',
    skipWhen: 'Skip real cedar shake in California, Colorado, or any Wildland-Urban Interface (WUI) fire zone where insurers either refuse coverage or charge $1,500+/year surcharges for combustible wood roofs.',
    summary: 'Certi-Split #1 Blue Label Western Red Cedar shakes offer natural R-value insulation and crisp architectural shadow lines, provided they are installed over spaced skip-sheathing or a ventilated cedar breather mat.',
    highlights: [
      'Typical 2,000 sq ft home lands between $24,200 and $36,900 using #1 Blue Label 100% vertical-grain heartwood.',
      'Must specify 316 stainless steel ring-shank nails; standard galvanized nails stain cedar black and corrode.',
      'Installing a 3/8-inch entangled-mesh cedar breather mat prevents underside rot on solid plywood decks.',
      'Class A or Class B fire-retardant pressure-treated shakes add $110–$160 per square where code allows.',
    ],
    maintenanceNotes: [
      'Clear pine needles and leaves from valleys every autumn; trapped moisture accelerates fungal rot.',
      'Apply a breathable wood preservative and UV oil treatment every 5–7 years in humid climates.',
      'Confirm homeowner insurance eligibility in writing before ordering cedar materials.',
    ],
    faqs: [
      {
        q: 'What is the difference between cedar shingles and cedar shakes?',
        a: 'Cedar shingles are sawn smooth on both faces for a uniform tailored look. Cedar shakes are hand-split on at least one face, creating thicker, deeper shadow lines and higher impact resistance.',
      },
      {
        q: 'Will my home insurance drop me for installing a cedar shake roof?',
        a: 'Many insurers in Western wildfire states and parts of Texas surcharge or decline non-Class-A wood roofs. Always get written underwriting approval or consider Class 4 synthetic composite shakes.',
      },
      {
        q: 'Why does cedar require a breather mat over solid plywood?',
        a: 'Cedar must dry from both the top and bottom after rain. Laying wood directly on flat felt traps moisture against the underside, causing cupping and premature rot within 12–15 years.',
      },
    ],
    recommendedPartner: 'angi-roofing',
  },
  {
    id: 'tpo',
    slug: 'tpo-flat-roof',
    name: 'TPO Single-Ply Flat Membrane',
    shortName: 'TPO Flat Roof',
    materialPerSq: 365,
    laborPerSq: 390,
    lifespanYears: '20–30 yrs',
    windRatingMph: '120–145 mph (welded)',
    hailRating: 'Class 3–4 (60–80 mil)',
    weightPerSqLbs: '45–75 lbs',
    roiRecoupPct: '56%–64%',
    bestFor: 'Low-slope modern homes, rowhouses, and residential additions with pitches under 2/12.',
    skipWhen: 'Skip TPO on pitched gable roofs above 3/12 where visible white membrane hurts curb appeal, and never accept 45-mil builder-grade TPO when 60-mil or 80-mil membrane adds only $35–$60 per square.',
    summary: 'Thermoplastic polyolefin (TPO) is a bright white, heat-welded single-ply membrane that reflects up to 80% of solar radiation and fuses seams together hotter and stronger than glued EPDM rubber.',
    highlights: [
      'Typical 1,800–2,000 sq ft flat roof runs $14,600 to $22,800 including tapered polyiso insulation board and 60-mil membrane.',
      'Hot-air robotic seam welds create a monolithic bond that resists ponding water better than adhesive tape seams.',
      'Energy Star reflective white surface cuts top-floor cooling loads by 12%–20% in urban rowhouses and Sun Belt cities.',
      'Always include tapered polyiso cricket boards to eliminate standing water around parapet walls and scuppers.',
    ],
    maintenanceNotes: [
      'Walk the roof twice a year to clear scuppers, internal drains, and parapet flashing of debris.',
      'Inspect heat-welded T-joints and HVAC curb flashings after heavy freeze-thaw cycles.',
      'Install sacrificial TPO walk pads around rooftop AC condensers so service techs do not puncture the membrane.',
    ],
    faqs: [
      {
        q: 'Should I choose 60-mil or 80-mil TPO membrane?',
        a: 'Choose 60-mil TPO as the residential minimum and upgrade to 80-mil if your roof hosts HVAC equipment, sees foot traffic, or sits in a hail corridor.',
      },
      {
        q: 'How does TPO compare to EPDM rubber on a flat roof?',
        a: 'TPO is white (reflecting heat) and uses heat-welded seams that outlast EPDM adhesive seams. Black EPDM absorbs heat in winter, which can help melt snow in northern states, but degrades faster in southern UV.',
      },
      {
        q: 'Can you install TPO over an existing flat roof?',
        a: 'Only if a moisture scan confirms the underlying insulation is 100% dry and local code permits a second layer. Wet insulation trapped under new TPO causes blistering and decking rot.',
      },
    ],
    recommendedPartner: 'modernize-roof',
  },
];

export const US_STATE_INDEX: StateRoofIndex[] = [
  { code: 'AL', name: 'Alabama', slug: 'alabama', laborIndex: 0.87, avgPermitUsd: 260, sampleZip: '35203', climateZone: 'Humid Subtropical / Wind', zipRanges: [[350, 369]] },
  { code: 'AK', name: 'Alaska', slug: 'alaska', laborIndex: 1.34, avgPermitUsd: 490, sampleZip: '99501', climateZone: 'Subarctic / Heavy Snow', zipRanges: [[995, 999]] },
  { code: 'AZ', name: 'Arizona', slug: 'arizona-roof-replacement-cost', laborIndex: 0.98, avgPermitUsd: 380, sampleZip: '85004', climateZone: 'Arid UV / Monsoon', zipRanges: [[850, 865]], featured: true },
  { code: 'AR', name: 'Arkansas', slug: 'arkansas', laborIndex: 0.86, avgPermitUsd: 240, sampleZip: '72201', climateZone: 'Hail / Humid Subtropical', zipRanges: [[716, 729]] },
  { code: 'CA', name: 'California', slug: 'california-roof-replacement-cost', laborIndex: 1.28, avgPermitUsd: 780, sampleZip: '90210', climateZone: 'Title 24 Cool Roof / WUI Fire', zipRanges: [[900, 961]], featured: true },
  { code: 'CO', name: 'Colorado', slug: 'colorado', laborIndex: 1.08, avgPermitUsd: 460, sampleZip: '80202', climateZone: 'Severe Hail / High Altitude', zipRanges: [[800, 816]] },
  { code: 'CT', name: 'Connecticut', slug: 'connecticut', laborIndex: 1.22, avgPermitUsd: 520, sampleZip: '06103', climateZone: 'Ice Dam / Coastal Wind', zipRanges: [[60, 69]] },
  { code: 'DE', name: 'Delaware', slug: 'delaware', laborIndex: 1.07, avgPermitUsd: 360, sampleZip: '19801', climateZone: 'Coastal Wind / Mixed', zipRanges: [[197, 199]] },
  { code: 'DC', name: 'District of Columbia', slug: 'district-of-columbia', laborIndex: 1.19, avgPermitUsd: 540, sampleZip: '20001', climateZone: 'Urban Rowhouse / Mixed', zipRanges: [[200, 205]] },
  { code: 'FL', name: 'Florida', slug: 'florida-roof-replacement-cost', laborIndex: 1.06, avgPermitUsd: 590, sampleZip: '33101', climateZone: 'HVHZ Hurricane / High UV', zipRanges: [[320, 349]], featured: true },
  { code: 'GA', name: 'Georgia', slug: 'georgia-roof-replacement-cost', laborIndex: 0.93, avgPermitUsd: 310, sampleZip: '30303', climateZone: 'Humid Heat / Severe Storm', zipRanges: [[300, 319], [398, 399]], featured: true },
  { code: 'HI', name: 'Hawaii', slug: 'hawaii', laborIndex: 1.38, avgPermitUsd: 680, sampleZip: '96813', climateZone: 'Tropical Salt Spray / Trade Wind', zipRanges: [[967, 968]] },
  { code: 'ID', name: 'Idaho', slug: 'idaho', laborIndex: 0.96, avgPermitUsd: 340, sampleZip: '83702', climateZone: 'Mountain Snow / Dry Summer', zipRanges: [[832, 838]] },
  { code: 'IL', name: 'Illinois', slug: 'illinois-roof-replacement-cost', laborIndex: 1.14, avgPermitUsd: 470, sampleZip: '60601', climateZone: 'Freeze-Thaw / Lake Wind', zipRanges: [[600, 629]], featured: true },
  { code: 'IN', name: 'Indiana', slug: 'indiana', laborIndex: 0.95, avgPermitUsd: 310, sampleZip: '46204', climateZone: 'Midwest Hail / Freeze-Thaw', zipRanges: [[460, 479]] },
  { code: 'IA', name: 'Iowa', slug: 'iowa', laborIndex: 0.94, avgPermitUsd: 290, sampleZip: '50309', climateZone: 'Derecho Wind / Snow Load', zipRanges: [[500, 528]] },
  { code: 'KS', name: 'Kansas', slug: 'kansas', laborIndex: 0.91, avgPermitUsd: 280, sampleZip: '66101', climateZone: 'Plains Hail / High Wind', zipRanges: [[660, 679]] },
  { code: 'KY', name: 'Kentucky', slug: 'kentucky', laborIndex: 0.92, avgPermitUsd: 275, sampleZip: '40202', climateZone: 'Mixed Humid / Storm', zipRanges: [[400, 427]] },
  { code: 'LA', name: 'Louisiana', slug: 'louisiana', laborIndex: 0.91, avgPermitUsd: 350, sampleZip: '70112', climateZone: 'Gulf Hurricane / High Humidity', zipRanges: [[700, 714]] },
  { code: 'ME', name: 'Maine', slug: 'maine', laborIndex: 1.04, avgPermitUsd: 340, sampleZip: '04101', climateZone: 'Heavy Snow / Ice Barrier', zipRanges: [[39, 49]] },
  { code: 'MD', name: 'Maryland', slug: 'maryland', laborIndex: 1.09, avgPermitUsd: 420, sampleZip: '21201', climateZone: 'Coastal Mixed / Ice Dam', zipRanges: [[206, 219]] },
  { code: 'MA', name: 'Massachusetts', slug: 'massachusetts', laborIndex: 1.24, avgPermitUsd: 560, sampleZip: '02108', climateZone: 'Nor-Easter / Snow Load', zipRanges: [[10, 27]] },
  { code: 'MI', name: 'Michigan', slug: 'michigan', laborIndex: 1.03, avgPermitUsd: 390, sampleZip: '48201', climateZone: 'Lake-Effect Snow / Ice Dam', zipRanges: [[480, 499]] },
  { code: 'MN', name: 'Minnesota', slug: 'minnesota', laborIndex: 1.12, avgPermitUsd: 440, sampleZip: '55401', climateZone: 'Extreme Cold / Hail', zipRanges: [[550, 567]] },
  { code: 'MS', name: 'Mississippi', slug: 'mississippi', laborIndex: 0.84, avgPermitUsd: 230, sampleZip: '39201', climateZone: 'Gulf Wind / Humid', zipRanges: [[386, 397]] },
  { code: 'MO', name: 'Missouri', slug: 'missouri', laborIndex: 0.97, avgPermitUsd: 320, sampleZip: '63101', climateZone: 'Hail Corridor / Mixed', zipRanges: [[630, 658]] },
  { code: 'MT', name: 'Montana', slug: 'montana', laborIndex: 0.99, avgPermitUsd: 330, sampleZip: '59601', climateZone: 'Heavy Snow / Wind', zipRanges: [[590, 599]] },
  { code: 'NE', name: 'Nebraska', slug: 'nebraska', laborIndex: 0.92, avgPermitUsd: 295, sampleZip: '68102', climateZone: 'Severe Hail / Wind', zipRanges: [[680, 693]] },
  { code: 'NV', name: 'Nevada', slug: 'nevada', laborIndex: 1.08, avgPermitUsd: 430, sampleZip: '89101', climateZone: 'Desert UV / High Wind', zipRanges: [[889, 898]] },
  { code: 'NH', name: 'New Hampshire', slug: 'new-hampshire', laborIndex: 1.09, avgPermitUsd: 380, sampleZip: '03101', climateZone: 'Snow Load / Ice Dam', zipRanges: [[30, 38]] },
  { code: 'NJ', name: 'New Jersey', slug: 'new-jersey', laborIndex: 1.25, avgPermitUsd: 580, sampleZip: '07102', climateZone: 'Coastal Wind / Freeze-Thaw', zipRanges: [[70, 89]] },
  { code: 'NM', name: 'New Mexico', slug: 'new-mexico', laborIndex: 0.93, avgPermitUsd: 310, sampleZip: '87102', climateZone: 'High-Desert UV / Flat TPO', zipRanges: [[870, 884]] },
  { code: 'NY', name: 'New York', slug: 'new-york-roof-replacement-cost', laborIndex: 1.32, avgPermitUsd: 690, sampleZip: '10001', climateZone: 'Ice Barrier / High-Cost Labor', zipRanges: [[100, 149]], featured: true },
  { code: 'NC', name: 'North Carolina', slug: 'north-carolina-roof-replacement-cost', laborIndex: 0.92, avgPermitUsd: 320, sampleZip: '28202', climateZone: 'Atlantic Wind / Humid Algae', zipRanges: [[270, 289]], featured: true },
  { code: 'ND', name: 'North Dakota', slug: 'north-dakota', laborIndex: 0.96, avgPermitUsd: 290, sampleZip: '58102', climateZone: 'Blizzard Wind / Extreme Cold', zipRanges: [[580, 588]] },
  { code: 'OH', name: 'Ohio', slug: 'ohio-roof-replacement-cost', laborIndex: 0.94, avgPermitUsd: 340, sampleZip: '43215', climateZone: 'Freeze-Thaw / Midwest Wind', zipRanges: [[430, 459]], featured: true },
  { code: 'OK', name: 'Oklahoma', slug: 'oklahoma', laborIndex: 0.88, avgPermitUsd: 265, sampleZip: '73102', climateZone: 'Tornado Alley / Class 4 Hail', zipRanges: [[730, 749]] },
  { code: 'OR', name: 'Oregon', slug: 'oregon', laborIndex: 1.15, avgPermitUsd: 490, sampleZip: '97204', climateZone: 'Marine Rain / Moss Control', zipRanges: [[970, 979]] },
  { code: 'PA', name: 'Pennsylvania', slug: 'pennsylvania-roof-replacement-cost', laborIndex: 1.04, avgPermitUsd: 410, sampleZip: '19102', climateZone: 'Ice Dam / Steep Colonial', zipRanges: [[150, 196]], featured: true },
  { code: 'RI', name: 'Rhode Island', slug: 'rhode-island', laborIndex: 1.18, avgPermitUsd: 470, sampleZip: '02903', climateZone: 'Coastal Wind / Snow', zipRanges: [[28, 29]] },
  { code: 'SC', name: 'South Carolina', slug: 'south-carolina', laborIndex: 0.9, avgPermitUsd: 295, sampleZip: '29401', climateZone: 'Coastal Hurricane / Heat', zipRanges: [[290, 299]] },
  { code: 'SD', name: 'South Dakota', slug: 'south-dakota', laborIndex: 0.91, avgPermitUsd: 270, sampleZip: '57104', climateZone: 'Plains Hail / Snow', zipRanges: [[570, 577]] },
  { code: 'TN', name: 'Tennessee', slug: 'tennessee', laborIndex: 0.9, avgPermitUsd: 290, sampleZip: '37201', climateZone: 'Storm Wind / Humid', zipRanges: [[370, 385]] },
  { code: 'TX', name: 'Texas', slug: 'texas-roof-replacement-cost', laborIndex: 0.91, avgPermitUsd: 340, sampleZip: '75201', climateZone: 'Severe Hail / Gulf Windstorm', zipRanges: [[750, 799], [885, 885]], featured: true },
  { code: 'UT', name: 'Utah', slug: 'utah', laborIndex: 0.99, avgPermitUsd: 360, sampleZip: '84101', climateZone: 'Mountain Snow / High UV', zipRanges: [[840, 847]] },
  { code: 'VT', name: 'Vermont', slug: 'vermont', laborIndex: 1.05, avgPermitUsd: 350, sampleZip: '05401', climateZone: 'Heavy Snow / Standing Seam', zipRanges: [[50, 59]] },
  { code: 'VA', name: 'Virginia', slug: 'virginia', laborIndex: 1.02, avgPermitUsd: 390, sampleZip: '23219', climateZone: 'Mixed Humid / Coastal Wind', zipRanges: [[220, 246]] },
  { code: 'WA', name: 'Washington', slug: 'washington', laborIndex: 1.18, avgPermitUsd: 520, sampleZip: '98101', climateZone: 'Pacific Rain / Moss Prevention', zipRanges: [[980, 994]] },
  { code: 'WV', name: 'West Virginia', slug: 'west-virginia', laborIndex: 0.91, avgPermitUsd: 260, sampleZip: '25301', climateZone: 'Appalachian Snow / Steep Slope', zipRanges: [[247, 268]] },
  { code: 'WI', name: 'Wisconsin', slug: 'wisconsin', laborIndex: 1.06, avgPermitUsd: 380, sampleZip: '53202', climateZone: 'Heavy Snow / Ice Dam', zipRanges: [[530, 549]] },
  { code: 'WY', name: 'Wyoming', slug: 'wyoming', laborIndex: 0.97, avgPermitUsd: 310, sampleZip: '82001', climateZone: 'Extreme Wind / Snow', zipRanges: [[820, 831]] },
];

export const DEEP_STATE_PROFILES: DeepStateProfile[] = [
  {
    code: 'FL',
    slug: 'florida-roof-replacement-cost',
    name: 'Florida',
    pageTitle: 'Florida Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Florida roof replacement costs by ZIP code: HVHZ windstorm codes, 1.06x labor index, shingle vs metal vs tile bids, and permit fees.',
    sampleZip: '33101',
    metroExamples: 'Miami (33101), Orlando (32801), Tampa (33602), Jacksonville (32202)',
    codeTag: 'FBC 8th Ed. HVHZ · 175 mph Uplift',
    codeBenchmark: 'Miami-Dade & Broward HVHZ require 175 mph NOA-approved roof assemblies, 8d ring-shank decking re-nailing at 6-inch O.C. (FL Stat. 553.844), and ASTM D1970 peel-and-stick secondary water barriers.',
    buildingCode: 'Florida Building Code (FBC 8th Edition) + Miami-Dade/Broward High-Velocity Hurricane Zone (HVHZ) 175 mph NOA product approvals and secondary water barrier (peel-and-stick) requirement.',
    weatherDriver: 'Category 3–5 hurricane uplift, salt-air corrosion within 3,000 feet of the coast, and year-round intense UV degradation.',
    insuranceNote: 'Florida insurers routinely require a passing Wind Mitigation Inspection (Form OIR-B1-1802) and often non-renew shingle roofs older than 15 years. Re-nailing decking to 8d ring-shank at 6-inch spacing unlocks $400–$1,400/yr in insurance credits.',
    skipOrEngineer: 'Skip exposed-fastener metal roofs and standard felt underlayment in coastal Florida. Call a licensed structural engineer before switching from asphalt shingles to clay or concrete barrel tile, as older truss systems built pre-1994 often lack the 1,000 lb/sq dead-load margin.',
    localInsights: [
      'Miami-Dade and Broward HVHZ permits and engineering inspections add $650–$1,200 compared to inland Central Florida counties.',
      'Full peel-and-stick secondary water barrier (ASTM D1970) is mandatory for maximum Wind Mitigation insurance discounts.',
      'Architectural shingles average $11,900–$16,450 for a 2,000 sq ft home; standing seam aluminum runs $26,500–$38,000.',
      'Under Florida Statute 553.844, re-nailing existing roof sheathing during tear-off is required for wind-borne debris regions.',
    ],
    recommendedMaterial: 'metal',
    faqs: [
      {
        q: 'How much does a new roof cost in Florida in 2026?',
        a: 'A 2,000 sq ft Florida home (24.6 squares at 6/12 pitch) averages $13,840 for architectural shingles, $27,400 for standing seam metal, and $32,200 for concrete or clay barrel tile including HVHZ underlayment and permits.',
      },
      {
        q: 'Does a new roof lower Florida homeowners insurance?',
        a: 'Yes. Pairing a new roof with a Wind Mitigation inspection documenting FBC-compliant decking nails, secondary water barrier, and hurricane straps typically saves $600 to $1,600 per year on Florida premiums.',
      },
      {
        q: 'How long does a shingle roof last in Florida heat?',
        a: 'Expect 15 to 20 years of insurable life for architectural asphalt shingles in South and Central Florida due to UV intensity and carrier age rules, versus 45+ years for aluminum standing seam.',
      },
    ],
  },
  {
    code: 'TX',
    slug: 'texas-roof-replacement-cost',
    name: 'Texas',
    pageTitle: 'Texas Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Texas roof replacement cost by ZIP: 0.91x labor index, DFW/Austin hail Class 4 shingle pricing, and TDI coastal WPI-8 windstorm rules.',
    sampleZip: '75201',
    metroExamples: 'Dallas (75201), Houston (77002), Austin (78701), San Antonio (78205)',
    codeTag: 'TDI Windstorm WPI-8 · UL 2218 Class 4',
    codeBenchmark: '14 Gulf Coast counties require Texas Department of Insurance (TDI) Windstorm WPI-8 engineer certification (130–150 mph uplift), while DFW & Austin hail zones incentivize UL 2218 Class 4 impact-rated shingles.',
    buildingCode: 'Texas Department of Insurance (TDI) Windstorm WPI-8 certification in 14 coastal counties (Galveston, Corpus Christi, Brazoria) and IRC Class 4 impact-resistant standards across DFW hail zones.',
    weatherDriver: 'Spring supercell hailstorms across North/Central Texas (DFW, Waco, San Antonio) and Gulf Coast hurricane winds in Houston/Galveston.',
    insuranceNote: 'Texas law (HB 2102) prohibits contractors from waiving or rebating your homeowners insurance deductible. Upgrading to UL 2218 Class 4 impact-resistant shingles cuts Texas premiums by 15%–28% with most carriers.',
    skipOrEngineer: 'Skip 3-tab shingles entirely in Texas—hail voids their value within 5–8 years. Walk away from storm-chasing out-of-state door knockers offering to "eat your deductible" (a Class B misdemeanor in Texas).',
    localInsights: [
      'Texas carries a competitive 0.91× RSMeans labor index, keeping a 2,000 sq ft architectural shingle replacement around $11,900–$14,200.',
      'Upgrading to Class 4 SBS impact-resistant shingles adds roughly $1,800–$2,400 on a 25-square roof and often pays back in 3–5 years of insurance credits.',
      'Coastal Gulf ZIPs (775xx, 784xx) require a TDI-appointed engineer inspection for WPI-8 certification before closing the permit.',
      'Attic radiant barriers and ridge vents cut Texas summer attic temperatures from 155°F down to ~125°F, extending shingle mat life.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'What is the average roof replacement cost in Texas in 2026?',
        a: 'With a 0.91× regional labor multiplier, a typical 2,000 sq ft Texas roof costs $12,350 for architectural shingles, $14,400 for Class 4 hail-rated shingles, and $24,900 for standing seam metal.',
      },
      {
        q: 'Can a Texas roofer legally waive my insurance deductible?',
        a: 'No. Under Texas House Bill 2102, paying or waiving a policyholder deductible is illegal. Insurers can request proof of deductible payment before releasing recoverable depreciation.',
      },
      {
        q: 'Is Class 4 impact-resistant roofing worth it in DFW and Austin?',
        a: 'Yes. North and Central Texas lead the US in hail claims; Class 4 shingles resist 2-inch hail impact tests and qualify for substantial annual policy discounts.',
      },
    ],
  },
  {
    code: 'CA',
    slug: 'california-roof-replacement-cost',
    name: 'California',
    pageTitle: 'California Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 California roof cost by ZIP: 1.28x labor index, Title 24 Cool Roof rules, WUI Class A wildfire ratings, and permit costs.',
    sampleZip: '90210',
    metroExamples: 'Los Angeles (90210), San Francisco (94105), San Diego (92101), Sacramento (95814)',
    codeTag: 'Title 24 Cool Roof · CBC Ch. 7A WUI',
    codeBenchmark: 'California Title 24 Part 6 mandates CRRC-rated Cool Roof solar reflectance (>=0.20 aged) in Climate Zones 10–15, paired with CBC Chapter 7A Class A non-combustible WUI wildfire assemblies.',
    buildingCode: 'California Title 24 Energy Code (Cool Roof Solar Reflectance Index requirements in Climate Zones 10–15) and Chapter 7A Wildland-Urban Interface (WUI) Class A fire-rated assemblies.',
    weatherDriver: 'Wildfire ember intrusion (WUI zones), seismic dead-load limits, and high solar cooling loads across Southern and Inland California.',
    insuranceNote: 'California FAIR Plan and private carriers strictly inspect Class A fire assemblies, ember-resistant 1/8-inch mesh vents, and enclosed eaves. Non-compliant wood roofs face immediate non-renewal.',
    skipOrEngineer: 'Skip cedar shake everywhere in California due to WUI fire codes and insurance bans. Hire a structural engineer before installing heavy clay tile in seismic zones if your home currently has asphalt shingles.',
    localInsights: [
      'California labor (1.28× RSMeans index), workers-comp rates, and $700–$1,100 municipal permits push a 2,000 sq ft shingle roof to $15,600–$19,800.',
      'Title 24 Cool Roof shingles (CRRC-rated) are mandatory in Los Angeles, Riverside, San Diego inland, and Sacramento Valley ZIPs.',
      'Solar panel detach-and-reset (D&R) is common in CA—budget an extra $2,500 to $4,500 ($150–$220 per panel) if panels sit on the roof.',
      'Clay and concrete tile lift-and-relay (re-felting existing tiles) costs $16,000–$24,000 versus $36,000+ for brand-new tile.',
    ],
    recommendedMaterial: 'tile',
    faqs: [
      {
        q: 'Why is roof replacement more expensive in California?',
        a: 'California carries a 1.28× regional labor multiplier, strict CSLB licensing and workers-comp insurance costs, Title 24 Cool Roof material mandates, and higher landfill dump fees ($650–$950 per tear-off).',
      },
      {
        q: 'How much does solar panel removal and reinstallation add in California?',
        a: 'Plan on $150 to $220 per solar panel—typically $2,800 to $4,500 for a 16-to-20-panel residential array—using a licensed solar technician so your inverter warranty stays intact.',
      },
      {
        q: 'Do I need a Title 24 Cool Roof in California?',
        a: 'Yes, if you replace more than 50% of the roof area in California Climate Zones 10 through 15, your roofing product must meet CRRC aged solar reflectance and thermal emittance thresholds.',
      },
    ],
  },
  {
    code: 'NY',
    slug: 'new-york-roof-replacement-cost',
    name: 'New York',
    pageTitle: 'New York Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 New York roof cost by ZIP: 1.32x labor index, ice-dam membrane code, NYC flat TPO vs Upstate steep shingle pricing.',
    sampleZip: '10001',
    metroExamples: 'New York City (10001), Long Island (11747), Buffalo (14202), Albany (12207)',
    codeTag: 'NYS R905.1.2 Ice Barrier · NYC Cool Roof',
    codeBenchmark: 'NYS Residential Code R905.1.2 enforces 24-inch interior-wall ice-barrier membranes (two 36-inch courses) plus NYC Local Law 92/94 reflective Cool Roof coatings on flat low-slope assemblies.',
    buildingCode: 'New York State Residential Code (R905.1.2) requiring ice-barrier membrane at least 24 inches inside the exterior wall line, plus NYC DOB Cool Roof white coating mandates on flat roofs.',
    weatherDriver: 'Heavy snow loads in Upstate NY, freeze-thaw ice dams in Hudson Valley/Long Island, and tight urban staging/dumpster logistics in NYC boroughs.',
    insuranceNote: 'New York policies distinguish windstorm deductibles in coastal Long Island and Staten Island (often 2%–5% of dwelling value) from standard all-peril deductibles inland.',
    skipOrEngineer: 'Skip 2-layer roof-overs in Upstate snow belts—double shingle layers trap condensation and void most ice-dam warranties. On steep historic Victorian roofs (9/12–12/12), budget 20%–34% higher labor for roof jacks and harness rigging.',
    localInsights: [
      'New York leads the Northeast with a 1.32× labor index; NYC metro and Westchester bids run 18%–25% higher than Upstate Syracuse or Rochester.',
      'NYC brownstones and Queens/Brooklyn rowhouses typically use 60-mil heat-welded TPO or SBS torch-down flat systems ($16,500–$25,000).',
      'Code requires 6 feet (two courses) of self-adhering ice-and-water shield along eaves and valleys across snow-belt counties.',
      'Dumpster permits and street-staging fees in NYC boroughs add $450–$900 per job.',
    ],
    recommendedMaterial: 'tpo',
    faqs: [
      {
        q: 'How much does a roof replacement cost in New York in 2026?',
        a: 'A 2,000 sq ft pitched architectural shingle roof averages $16,100 statewide (ranging $13,800 Upstate to $19,500+ in Long Island/Westchester). Flat TPO roofs average $19,800.',
      },
      {
        q: 'Is ice-and-water shield required by code in New York?',
        a: 'Yes. New York Residential Code requires an ice barrier extending from the lowest eave edge to at least 24 inches inside the heated exterior wall line—typically 2 full courses (6 feet).',
      },
      {
        q: 'Do I need a DOB permit to replace a roof in New York City?',
        a: 'Simple in-kind shingle or membrane replacements without structural decking or parapet changes often qualify for a Minor Alteration (ALT-2/LAA) or permit exemption, but always confirm with a NYC-licensed roofer.',
      },
    ],
  },
  {
    code: 'OH',
    slug: 'ohio-roof-replacement-cost',
    name: 'Ohio',
    pageTitle: 'Ohio Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Ohio roof replacement cost by ZIP: 0.94x labor index, Columbus/Cleveland/Cincinnati shingle & metal pricing, and ice-dam code.',
    sampleZip: '43215',
    metroExamples: 'Columbus (43215), Cleveland (44114), Cincinnati (45202), Toledo (43604)',
    codeTag: 'Ohio R905 Ice Shield · OAC 3901-1-54',
    codeBenchmark: 'Ohio Residential Code R905 enforces ice-and-water shield along Northern/Central eaves and caps roofs at 2 layers before mandatory full tear-off; OAC 3901-1-54 protects shingle matching on storm claims.',
    buildingCode: 'Ohio Residential Code (R905) enforcing ice-barrier underlayment in all Northern/Central counties and strict 2-layer maximum roof-covering limit before mandatory full tear-off.',
    weatherDriver: 'Lake-effect snow and ice dams along Lake Erie (Cleveland/Akron), plus spring straight-line wind and hail storms in Central and Southern Ohio.',
    insuranceNote: 'Ohio matching law (OAC 3901-1-54) requires insurers to pay for a "reasonably comparable appearance" when storm-damaged shingles are discontinued, often turning partial repairs into full-slope or full-roof approvals.',
    skipOrEngineer: 'Skip laying new shingles over an existing curling layer in Northern Ohio—trapped ice-dam moisture rots OSB decking within 5 winters. Call a structural carpenter if older 1920s plank sheathing shows gaps wider than 1/4 inch.',
    localInsights: [
      'Ohio offers high homeowner value at a 0.94× RSMeans labor index: a 2,000 sq ft architectural shingle replacement averages $12,650.',
      'Pre-1970 Cleveland and Cincinnati colonials often have 1×6 board decking requiring $1,800–$3,200 in 7/16-inch OSB re-sheathing.',
      'Standing seam metal runs $25,400–$31,500 in Ohio and eliminates ice-dam shingle lift on steep pitches.',
      'Spring and autumn are peak booking windows; scheduling in late November or March can shave 6%–10% off contractor labor.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'How much does a new roof cost in Ohio in 2026?',
        a: 'Most 2,000 sq ft Ohio homes fall between $10,800 and $14,900 for architectural asphalt shingles, or $23,500 to $31,000 for 24-gauge standing seam metal.',
      },
      {
        q: 'Does Ohio have an insurance shingle matching law?',
        a: 'Yes. Ohio Administrative Code 3901-1-54 requires carriers to provide a reasonably comparable appearance when damaged shingles cannot be matched, which frequently supports full replacement claims.',
      },
      {
        q: 'How much does OSB decking replacement add in Ohio?',
        a: 'Replacing rotted or gapped decking runs $75 to $110 per 4×8 sheet installed in Ohio; most contractors include the first 2–3 sheets free and bill additional sheets per unit.',
      },
    ],
  },
  {
    code: 'PA',
    slug: 'pennsylvania-roof-replacement-cost',
    name: 'Pennsylvania',
    pageTitle: 'Pennsylvania Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Pennsylvania roof cost by ZIP: 1.04x labor index, Philadelphia & Pittsburgh steep-pitch bids, rowhouse flat TPO, and snow codes.',
    sampleZip: '19102',
    metroExamples: 'Philadelphia (19102), Pittsburgh (15222), Allentown (18101), Harrisburg (17101)',
    codeTag: 'PA UCC / IRC R905 · HICPA 33% Cap',
    codeBenchmark: 'Pennsylvania UCC adopts IRC Chapter 9 ice-dam barrier and metal drip-edge rules for Appalachian snow loads, while HICPA enforces HIC contractor registration and caps upfront deposits at 33%.',
    buildingCode: 'Pennsylvania Uniform Construction Code (PA UCC / IRC) mandating ice-and-water barrier at eaves/valleys, drip edge flashing, and municipal zoning sign-off in historic districts.',
    weatherDriver: 'Heavy wet Appalachian snows in Western/Central PA, freeze-thaw cycles, and steep 9/12–12/12 colonial and Tudor rooflines.',
    insuranceNote: 'PA homeowners should verify HIC (Home Improvement Contractor) registration numbers via the PA Attorney General database before paying any deposit—PA law caps deposits at one-third of contract price.',
    skipOrEngineer: 'Skip unlicensed Craigslist crews lacking a PA HIC number. On Philadelphia 100-year-old rowhouses, inspect parapet wall mortar and coping stones before laying new TPO so masonry leaks do not bypass the new roof.',
    localInsights: [
      'Pennsylvania sits near the national median at 1.04× labor index, averaging $13,620 for a 2,000 sq ft architectural shingle roof.',
      'Steep Pittsburgh and Main Line colonials (9/12 pitch) add 18%–25% to labor compared to walkable 4/12 ranch homes.',
      'Philadelphia flat-roof rowhouses average $8,500–$14,500 for 60-mil TPO due to smaller 800–1,200 sq ft footprints.',
      'PA Home Improvement Consumer Protection Act requires written contracts with exact start/end dates and 3-day right of rescission.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'What is the average roof replacement cost in Pennsylvania?',
        a: 'A standard 2,000 sq ft Pennsylvania home averages $13,620 for architectural shingles and $27,100 for standing seam metal, with Philadelphia and Pittsburgh suburbs trending 8%–12% above rural counties.',
      },
      {
        q: 'How much deposit can a Pennsylvania roofer legally ask for?',
        a: 'Under the PA Home Improvement Consumer Protection Act (HICPA), contractors cannot demand more than one-third of the total contract price upfront (plus actual cost of special-order materials).',
      },
      {
        q: 'How do I verify a Pennsylvania roofing contractor license?',
        a: 'Search the contractor PA HIC registration number (format PA0XXXXX) on the Pennsylvania Office of Attorney General website and request a certificate of general liability and workers-comp insurance.',
      },
    ],
  },
  {
    code: 'GA',
    slug: 'georgia-roof-replacement-cost',
    name: 'Georgia',
    pageTitle: 'Georgia Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Georgia roof cost by ZIP: 0.93x labor index, Atlanta & Savannah algae-resistant shingle pricing, wind clips, and permit fees.',
    sampleZip: '30303',
    metroExamples: 'Atlanta (30303), Savannah (31401), Augusta (30901), Macon (31201)',
    codeTag: 'GA IRC Wind Zone · 130+ mph 6-Nail',
    codeBenchmark: 'Georgia State Minimum Standard Residential Code enforces 6-nail 130+ mph wind uplift fastening in coastal Chatham and Glynn counties and balanced 1:150/1:300 attic ventilation for humid heat.',
    buildingCode: 'Georgia State Minimum Standard Residential Code (IRC with GA Amendments), including high-wind 6-nail fastening patterns in coastal Chatham/Glynn counties.',
    weatherDriver: 'High summer humidity triggering black Gloeocapsa magma roof algae streaks, convective hail/wind storms across Metro Atlanta, and tropical storms along the coast.',
    insuranceNote: 'Georgia insurers scrutinize roofs over 15 years old for granule loss and overhanging pine-tree damage. Specifying copper-infused algae-resistant (AR) architectural shingles prevents premature dark streaking.',
    skipOrEngineer: 'Skip non-algae-resistant budget shingles in Georgia—north-facing slopes develop black streaks within 3–5 years. Call a certified arborist before roof day if loblolly pines overhang the ridge.',
    localInsights: [
      'Georgia 0.93× labor index keeps a 2,000 sq ft architectural shingle roof competitively priced at $12,500 (typical range $10,800–$14,800).',
      'Metro Atlanta two-story brick colonials with complex hips and valleys add 12%–15% material waste over simple gable ranches.',
      'Savannah and Brunswick coastal ZIPs require 130+ mph 6-nail fastening and upgraded synthetic underlayment.',
      'Ridge vent + perforated soffit upgrades ($650–$950) dramatically cut Georgia July attic heat and extend shingle warranties.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'How much does a new roof cost in Atlanta and Georgia in 2026?',
        a: 'A 2,000 sq ft Georgia home averages $12,500 for algae-resistant architectural shingles and $25,200 for standing seam metal, including tear-off, synthetic underlayment, and county permits.',
      },
      {
        q: 'Why do Georgia roofs get black streaks so quickly?',
        a: 'Warm humid nights feed Gloeocapsa magma blue-green algae on limestone-filled shingles. Choosing shingles with 10-to-25-year copper-granule algae warranties prevents streaking.',
      },
      {
        q: 'Do I need a building permit for a roof replacement in Georgia?',
        a: 'Permit rules vary by county and municipality: City of Atlanta and Fulton County require permits when replacing decking or structural components, while many suburban counties require a standard re-roof permit ($150–$350).',
      },
    ],
  },
  {
    code: 'NC',
    slug: 'north-carolina-roof-replacement-cost',
    name: 'North Carolina',
    pageTitle: 'North Carolina Roof Cost (2026 ZIP Index)',
    metaDesc: '2026 North Carolina roof replacement cost by ZIP: 0.92x labor index, Charlotte/Raleigh/OBX wind zones, and shingle vs metal pricing.',
    sampleZip: '28202',
    metroExamples: 'Charlotte (28202), Raleigh (27601), Durham (27701), Wilmington (28401)',
    codeTag: 'NC 130–140 mph Wind · IBHS FORTIFIED',
    codeBenchmark: 'North Carolina Residential Code mandates 130–140 mph Wind-Borne Debris fastening along coastal counties and Outer Banks, with Beach Plan grants available for IBHS FORTIFIED sealed roof decks.',
    buildingCode: 'North Carolina State Building Code (Residential) with Wind-Borne Debris Region 130–140 mph fastening zones along Outer Banks, Wilmington, and coastal counties.',
    weatherDriver: 'Atlantic hurricane gusts along the coast, Piedmont spring hail/windstorms in Charlotte/Raleigh, and mountain snow loads in Asheville.',
    insuranceNote: 'Coastal NC homeowners using the NC Insurance Underwriting Association (Beach Plan) can qualify for fortified roof grants (Strengthen Your Roof / IBHS FORTIFIED) worth $6,000–$10,000 when upgrading to sealed roof decks.',
    skipOrEngineer: 'Skip standard 4-nail installation anywhere east of I-95—coastal uplift requires 6-nail patterns and ring-shank decking nails. On Outer Banks pilings homes, skip steel metal in favor of 0.032-inch aluminum to prevent salt rust.',
    localInsights: [
      'North Carolina 0.92× labor index keeps a 2,000 sq ft architectural shingle roof near $12,420 ($10,600–$14,600 typical).',
      'IBHS FORTIFIED Roof upgrades (sealed deck seams, thicker drip edge, ring-shank nails) add $1,200–$2,200 and unlock major coastal insurance discounts.',
      'Charlotte and Raleigh suburbs see heavy pine-needle accumulation in valleys—specify W-profile aluminum valley metal over woven shingles.',
      'Standing seam metal averages $25,000–$30,800 across NC and is popular in Blue Ridge mountain towns.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'What is the average cost of a new roof in North Carolina in 2026?',
        a: 'A 2,000 sq ft North Carolina home averages $12,420 for architectural shingles and $25,050 for standing seam metal, with coastal Wilmington and Outer Banks running 10%–15% higher for windstorm specs.',
      },
      {
        q: 'What is an IBHS FORTIFIED roof in North Carolina?',
        a: 'A FORTIFIED roof seals plywood deck seams with tape or peel-and-stick membrane, uses ring-shank nails, and reinforces roof edges to keep water out even if shingles blow off in a hurricane.',
      },
      {
        q: 'Do North Carolina roofers need a state license?',
        a: 'North Carolina requires a General Contractor license for residential projects totaling $40,000 or more. For smaller roof jobs, verify local county registration, general liability, and workers-comp coverage.',
      },
    ],
  },
  {
    code: 'IL',
    slug: 'illinois-roof-replacement-cost',
    name: 'Illinois',
    pageTitle: 'Illinois Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Illinois roof cost by ZIP: 1.14x labor index, Chicago & suburban ice-barrier code, flat TPO two-flats, and shingle vs metal bids.',
    sampleZip: '60601',
    metroExamples: 'Chicago (60601), Naperville (60540), Aurora (60505), Peoria (61602)',
    codeTag: 'IDFPR 104 License · 6-ft Ice Shield',
    codeBenchmark: 'Illinois Roofing Industry Licensing Act mandates an active IDFPR 104-series roofing license on every contract, paired with Chicagoland dual-course 6-foot ice-and-water shield codes.',
    buildingCode: 'Illinois Roofing Industry Licensing Act (strict state IDFPR roofing license required for every roofer) plus municipal ice-and-water barrier codes across Chicagoland.',
    weatherDriver: 'Extreme Lake Michigan wind gusts, sub-zero freeze-thaw ice dams, and severe Midwest spring hail.',
    insuranceNote: 'Illinois requires every roofing contractor to hold an active IDFPR Roofing License (104.xxxxxx) and display it on contracts and vehicles. Hiring an unlicensed roofer can void homeowner insurance coverage.',
    skipOrEngineer: 'Skip any contractor who cannot show an active Illinois IDFPR 104-series license number. On Chicago brick bungalows and two-flats, inspect masonry chimney flashing and parapet coping simultaneously.',
    localInsights: [
      'Illinois 1.14× RSMeans labor index puts a 2,000 sq ft architectural shingle roof at $14,550 ($12,500–$17,200 typical), with Chicagoland 12% higher than Downstate.',
      'Chicago flat-roof two-flats and greystones commonly use 60-mil TPO or modified bitumen ($15,500–$23,000 with tapered insulation).',
      'Double-course (6-foot) ice-and-water shield along eaves is essential to stop January ice-dam backups.',
      'Suburban municipalities (Naperville, Evanston, Schaumburg) require mid-roof ice-shield inspection photos before shingling completes.',
    ],
    recommendedMaterial: 'asphalt',
    faqs: [
      {
        q: 'How much does a roof replacement cost in Illinois and Chicago in 2026?',
        a: 'A 2,000 sq ft Illinois pitched roof averages $14,550 for architectural shingles and $28,800 for standing seam metal. Downstate Peoria and Springfield average 10%–14% less than Cook and DuPage counties.',
      },
      {
        q: 'Does Illinois require roofing contractors to be state-licensed?',
        a: 'Yes. Illinois has one of the strictest roofing license laws in the Midwest—every contractor must hold an active IDFPR Residential or Unlimited Roofing License (prefix 104.) and carry statutory bond and insurance.',
      },
      {
        q: 'Can roofs be replaced during Illinois winter?',
        a: 'Shingles can be installed above 40°F, but below freezing asphalt adhesive strips will not thermally seal until spring, risking wind blow-off. Reserve winter work for emergency tarping or mechanically fastened metal.',
      },
    ],
  },
  {
    code: 'AZ',
    slug: 'arizona-roof-replacement-cost',
    name: 'Arizona',
    pageTitle: 'Arizona Roof Replacement Cost (2026 ZIP Index)',
    metaDesc: '2026 Arizona roof cost by ZIP: 0.98x labor index, Phoenix/Tucson tile underlayment lift-and-relay, flat foam/TPO, and UV ratings.',
    sampleZip: '85004',
    metroExamples: 'Phoenix (85004), Tucson (85701), Scottsdale (85251), Flagstaff (86001)',
    codeTag: 'AZ ROC CR-42 · High-Temp Underlayment',
    codeBenchmark: 'Arizona ROC CR-42 licensing governs residential roofers (Recovery Fund up to $30,000), while Maricopa/Pima counties enforce heat-rated tile underlayment and Flagstaff enforces high-elevation snow loads.',
    buildingCode: 'Arizona Registrar of Contractors (ROC CR-42 Roofing License) + Maricopa/Pima County IRC thermal-rated underlayment standards and Flagstaff snow-load rules.',
    weatherDriver: '115°F+ desert heat baking standard felt underlayment brittle within 18–22 years, monsoon microburst winds, and intense UV exposure.',
    insuranceNote: 'Always verify an active Arizona ROC CR-42 license; using a licensed ROC contractor protects homeowners through the Arizona Residential Contractors Recovery Fund (up to $30,000 per claim).',
    skipOrEngineer: 'Skip thin 30-lb organic asphalt felt under Arizona tile roofs—summer attic temperatures exceeding 160°F turn it to dust in 12–15 years. Specify 40-lb double-layer or high-temp synthetic/SBS underlayment.',
    localInsights: [
      'Arizona 0.98× labor index keeps architectural shingle replacements near $13,050 for 2,000 sq ft, while new concrete/clay tile averages $31,200.',
      'Phoenix and Tucson tile "lift-and-relay" (reusing intact tiles over brand-new 40-lb or SBS underlayment) costs $12,500–$18,500—saving $12,000+ over new tile.',
      'Flat Southwestern territorial roofs use spray polyurethane foam (SPF) with elastomeric silicone coating or 60-mil white TPO ($14,800–$21,000).',
      'Flagstaff and Prescott (7,000 ft elevation) require full ice-and-water shield and snow-load engineering unlike Phoenix.',
    ],
    recommendedMaterial: 'tile',
    faqs: [
      {
        q: 'How much does a tile roof underlayment replacement cost in Phoenix?',
        a: 'A tile lift-and-relay (removing existing tiles, replacing rotted decking, installing new 40-lb or SBS underlayment, and resetting tiles) costs $12,500 to $18,500 for a typical 2,000 sq ft Phoenix home.',
      },
      {
        q: 'How long does an asphalt shingle roof last in Arizona heat?',
        a: 'Intense desert UV limits architectural asphalt shingles to 15–20 years in Phoenix and Tucson compared to 25–30 years in cooler northern states.',
      },
      {
        q: 'How do I check an Arizona roofing contractor license?',
        a: 'Look up the contractor ROC CR-42 license number at roc.az.gov to confirm active bond status, complaint history, and eligibility for the Arizona Recovery Fund.',
      },
    ],
  },
];

export interface RoofEstimateInput {
  zip: string;
  sqft: number;
  stories: 1 | 2 | 3;
  pitchId: '4' | '6' | '9' | '12';
  materialId: 'asphalt' | 'metal' | 'tile' | 'cedar' | 'tpo';
  layers: 1 | 2;
}

export interface RoofEstimateResult {
  state: StateRoofIndex;
  material: RoofMaterialSpec;
  pitch: RoofPitchSpec;
  squares: number;
  materialsCost: number;
  laborCost: number;
  tearOffCost: number;
  permitAndUnderlayment: number;
  typicalTotal: number;
  lowTotal: number;
  highTotal: number;
  costPerSquare: number;
}

export function lookupStateByZip(rawZip: string): StateRoofIndex {
  const digits = String(rawZip || '').replace(/\D/g, '');
  if (digits.length >= 3) {
    const prefix3 = parseInt(digits.slice(0, 3), 10);
    for (const st of US_STATE_INDEX) {
      for (const [lo, hi] of st.zipRanges) {
        if (prefix3 >= lo && prefix3 <= hi) return st;
      }
    }
  }
  return US_STATE_INDEX.find((s) => s.code === 'FL') || US_STATE_INDEX[0];
}

export function calculateRoofEstimate(input: RoofEstimateInput): RoofEstimateResult {
  const state = lookupStateByZip(input.zip);
  const material = ROOF_MATERIALS.find((m) => m.id === input.materialId) || ROOF_MATERIALS[0];
  const pitch = ROOF_PITCHES.find((p) => p.id === input.pitchId) || ROOF_PITCHES[1];
  const sqft = Math.max(1000, Math.min(4500, Number(input.sqft) || 2000));
  const stories = input.stories === 3 ? 3 : input.stories === 2 ? 2 : 1;
  const layers = input.layers === 2 ? 2 : 1;

  // Footprint adjustment: 2-story divides living area by ~1.55 footprint factor; 3-story by ~2.05
  // Note: Input is explicitly Home Footprint (ground-level roofed footprint in sq ft), plus 10% waste/overhangs
  const wasteFactor = material.id === 'tpo' ? 1.06 : 1.10;
  const effectivePitchMult = material.id === 'tpo' ? 1.02 : pitch.areaMultiplier;
  const roofAreaSqFt = sqft * effectivePitchMult * wasteFactor;
  const squares = Math.round((roofAreaSqFt / 100) * 10) / 10;

  const storyLaborMult = stories === 1 ? 1.0 : stories === 2 ? 1.08 : 1.18;
  const materialsCost = Math.round(squares * material.materialPerSq);
  const laborCost = Math.round(squares * material.laborPerSq * state.laborIndex * pitch.laborMultiplier * storyLaborMult);
  const tearOffRate = layers === 2 ? 105 : 62;
  const tearOffCost = Math.round(squares * tearOffRate * (0.65 + 0.35 * state.laborIndex));
  const permitAndUnderlayment = Math.round(state.avgPermitUsd + squares * 38);

  const typicalTotal = materialsCost + laborCost + tearOffCost + permitAndUnderlayment;
  const lowTotal = Math.round((typicalTotal * 0.86) / 10) * 10;
  const highTotal = Math.round((typicalTotal * 1.19) / 10) * 10;
  const costPerSquare = Math.round(typicalTotal / Math.max(1, squares));

  return {
    state,
    material,
    pitch,
    squares,
    materialsCost,
    laborCost,
    tearOffCost,
    permitAndUnderlayment,
    typicalTotal,
    lowTotal,
    highTotal,
    costPerSquare,
  };
}
