import type { PhotoKey } from "./photos";

export type Service = {
  slug: string;
  name: string;
  /** One line, used in lists. */
  short: string;
  /** Page headline. Lines are split on "\n". */
  headline: string;
  intro: string;
  detail: string[];
  photo: PhotoKey;
  secondary: PhotoKey;
  /** Optional clip cut from the hero film. */
  clip?: string;
  benefits: { title: string; text: string }[];
  included: string[];
  safety: string[];
  related: string[];
  from?: number;
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "tree-removal",
    name: "Tree Removal",
    short: "Whole trees taken down in controlled sections, even close to buildings.",
    headline: "Taken down\nwith care.",
    intro:
      "When a tree has to go, the work is mostly planning. We assess how it is weighted, what stands beneath it and how each section will leave the garden before anyone starts a saw.",
    detail: [
      "Most trees we remove stand near something that matters: a roof, a boundary wall, a greenhouse, a neighbour's car. In those gardens a tree cannot simply be felled. It is dismantled from the top down, with each limb and trunk section roped, lowered and guided to the ground.",
      "For larger trees, or where there is no safe drop zone, a crane or access platform may be the better answer. It keeps weight off the tree and off your lawn, and it often shortens the job. We will explain the method we recommend and why before you accept a quotation.",
      "Once the tree is down we chip the branches, cut or remove the timber, and rake through. If you would like the stump taken out as well, we can grind it on the same visit.",
    ],
    photo: "filmCrane",
    secondary: "filmLowering",
    clip: "crane",
    benefits: [
      { title: "Control near buildings", text: "Sections are roped or lifted, not dropped, so roofs, walls and planting stay protected." },
      { title: "One visit, one team", text: "Dismantling, chipping, timber and stump grinding can be arranged together." },
      { title: "A method you understand", text: "We describe how the tree will come down before you commit to anything." },
    ],
    included: ["Site assessment and written quotation", "Check for a Tree Preservation Order or conservation area", "Sectional dismantling with lowering equipment", "Branch chipping and waste removal", "Timber cut to length or taken away", "Raking and a final walk-round with you"],
    safety: [
      "We look for decay, cavities and tension in the timber first, because they change how a tree can safely be climbed or cut.",
      "A clear exclusion zone is kept beneath the tree. Please keep children and pets indoors while we work.",
      "Overhead power lines may need the network operator involved before work can begin.",
    ],
    related: ["tree-felling", "stump-grinding", "emergency-tree-services"],
    from: 250,
    seoTitle: "Tree Removal Bristol",
    seoDescription: "Controlled tree removal in Bristol and nearby areas, including sectional dismantling close to buildings. Waste cleared, stump grinding available. Free quotations.",
  },
  {
    slug: "tree-felling",
    name: "Tree Felling",
    short: "Straight felling where there is open ground to do it safely.",
    headline: "The right tree,\nthe right direction.",
    intro:
      "Where there is clear space around a tree, felling it in one piece is quicker and more economical than dismantling. The skill is in choosing the direction and keeping to it.",
    detail: [
      "Straight felling suits paddocks, larger gardens, woodland edges and open sites. We study the lean, the weight of the crown and the condition of the stem, then set a directional cut that brings the tree down where we intend.",
      "If there is any doubt about the space available, we will recommend dismantling in sections instead. It takes longer, and it is the right choice whenever something valuable is within reach.",
    ],
    photo: "arboristFellingCut",
    secondary: "cutTimberStack",
    benefits: [
      { title: "Efficient on open sites", text: "Less climbing and rigging usually means less time and a lower price." },
      { title: "Timber put to use", text: "Ask for logs, lengths or habitat piles to be left on site if you would like to keep them." },
      { title: "Suited to groups of trees", text: "Several trees can often be felled and cleared in one planned operation." },
    ],
    included: ["Assessment of lean, condition and drop zone", "Permission and felling licence check", "Directional felling", "Snedding and cross-cutting", "Chipping and clearance as agreed"],
    safety: [
      "The area within reach of the falling tree is cleared and watched throughout.",
      "Outside gardens, a felling licence can be needed for larger volumes of timber. We check this before booking work.",
      "Wind can stop work. We would rather reschedule than fell in the wrong conditions.",
    ],
    related: ["tree-removal", "stump-grinding", "commercial-tree-services"],
    from: 250,
    seoTitle: "Tree Felling Bristol and Bath",
    seoDescription: "Directional tree felling for gardens, paddocks and open sites around Bristol and Bath. Permission checks, clearance and timber processing included.",
  },
  {
    slug: "tree-surgery",
    name: "Tree Surgery",
    short: "Considered work that keeps mature trees safe, balanced and standing.",
    headline: "Work that lets\na tree stay.",
    intro:
      "Good tree surgery is often about how little to take. We work out what the tree needs, what you need from it, and the smallest amount of cutting that achieves both.",
    detail: [
      "People usually call us with a problem: too much shade, a limb over the roof, deadwood on the path, a tree that worries them in high wind. Removal is one answer. Very often there is a better one.",
      "Tree surgery covers deadwood removal, crown reduction, thinning and lifting, formative pruning, and work to storm-damaged limbs. We plan it with reference to BS 3998:2010, the British Standard that sets out recommendations for tree work, so cuts are placed where the tree has the best chance of sealing them.",
      "If we think a tree is best left alone, we will tell you that too.",
    ],
    photo: "surgeonInOakChainsaw",
    secondary: "canopyWorkAboveRoof",
    clip: "cut",
    benefits: [
      { title: "Lower risk, same tree", text: "Dead, damaged or overloaded limbs are dealt with while the tree itself stays." },
      { title: "Better light and clearance", text: "Bring sun back to the house and keep branches off the roof and gutters." },
      { title: "Longer-term health", text: "Correctly placed cuts reduce the chance of decay and weak regrowth." },
    ],
    included: ["Inspection of crown, stem and root area", "A clear specification of the work", "Climbing or platform access as suitable", "Removal of all cut material", "Aftercare and re-inspection advice"],
    safety: [
      "We check for cavities, fungal brackets and included bark before climbing.",
      "Bats and nesting birds are protected by law. If we find signs of either, work pauses while we establish what is allowed.",
      "Where decay is suspected, we may suggest an independent tree survey before major work.",
    ],
    related: ["crown-reduction", "crown-thinning", "tree-pruning"],
    from: 180,
    seoTitle: "Tree Surgery Bristol",
    seoDescription: "Careful tree surgery in Bristol: deadwood removal, crown work and pruning planned with reference to BS 3998 recommendations. Free quotations.",
  },
  {
    slug: "crown-reduction",
    name: "Crown Reduction",
    short: "A smaller, balanced crown that keeps the tree's natural shape.",
    headline: "Smaller, still\nitself.",
    intro:
      "A crown reduction makes a tree shorter and narrower while keeping its natural outline. Done well, people notice the light before they notice the pruning.",
    detail: [
      "We shorten branches back to a healthy side growth that can take over as the new tip. This is different from topping, which cuts across main stems, leaves large wounds and encourages dense, weakly attached regrowth. We do not recommend topping.",
      "How much can come off depends on species, age and vigour. A healthy lime will tolerate more than a mature beech. We express the work in metres rather than vague percentages, so you know what the finished tree will look like, and so does the council if permission is needed.",
    ],
    photo: "crownCutBlueSky",
    secondary: "platformTreeReduction",
    benefits: [
      { title: "Less weight and sail", text: "A smaller crown puts less load on limbs and roots in strong wind." },
      { title: "More light", text: "Open up rooms, patios and lawns without losing the tree." },
      { title: "Room to grow", text: "Keep a well-loved tree in proportion with the garden around it." },
    ],
    included: ["Agreed finished height and spread, in metres", "Permission check and help with the application details", "Reduction to suitable growth points", "Removal of deadwood found on the way", "Full clearance"],
    safety: [
      "Heavy reduction can stress an old tree. We may recommend spreading work over several seasons.",
      "Some species are best pruned at particular times of year, for example cherries in summer.",
      "Climbers remain roped to the tree at all times, with a second person on the ground.",
    ],
    related: ["crown-thinning", "crown-lifting", "tree-surgery"],
    from: 250,
    seoTitle: "Crown Reduction Bristol",
    seoDescription: "Crown reduction that keeps a tree's natural shape. More light and less wind load, specified in metres. Serving Bristol, Bath and nearby villages.",
  },
  {
    slug: "crown-thinning",
    name: "Crown Thinning",
    short: "Selective pruning that lets light and wind pass through.",
    headline: "Let the light\nthrough.",
    intro:
      "Thinning removes selected smaller branches from inside the crown. The tree stays the same size and shape, but light and wind move through it more easily.",
    detail: [
      "It suits broadleaved trees that cast heavy shade over a lawn, border or window. We work evenly through the crown, taking crossing, crowded and weak growth first, and leave the outline alone.",
      "Thinning is not right for every tree. If the crown is already open, or the real issue is size, we will suggest a reduction or a lift instead.",
    ],
    photo: "oakCanopyLookingUp",
    secondary: "arboristOrangeHelmetPruning",
    benefits: [
      { title: "Dappled light", text: "Softer shade that gives lawns and planting a better chance." },
      { title: "Unchanged silhouette", text: "The view of the tree from the house stays as it was." },
      { title: "Less movement in wind", text: "An even crown allows more air to pass through." },
    ],
    included: ["Even removal of selected inner growth", "Crossing and rubbing branches dealt with", "Deadwood removed", "Chipping and clearance"],
    safety: [
      "Taking out too much growth can trigger dense regrowth, so we keep to a modest amount.",
      "We check for active nests before starting, particularly from March to August.",
    ],
    related: ["crown-reduction", "crown-lifting", "tree-pruning"],
    from: 180,
    seoTitle: "Crown Thinning in Bristol",
    seoDescription: "Selective crown thinning in Bristol to bring light through heavy canopies without changing a tree's size or shape. Request a free quotation.",
  },
  {
    slug: "crown-lifting",
    name: "Crown Lifting",
    short: "Lower branches raised for access, views and headroom.",
    headline: "Headroom,\nand a view.",
    intro:
      "Crown lifting removes or shortens the lowest branches. It opens up paths, drives and sightlines while the rest of the tree stays as it is.",
    detail: [
      "We are often asked to lift trees over driveways, pavements and lawns, or to reopen a view from the house. The target is a clear height above ground, agreed with you before we begin.",
      "Where we can, we shorten secondary branches rather than cut large limbs from the trunk. That leaves smaller wounds and keeps the tree looking balanced.",
    ],
    photo: "openGrownOakMeadow",
    secondary: "streetPollardBrickTerrace",
    benefits: [
      { title: "Clear access", text: "Cars, deliveries and mowers pass underneath without damage." },
      { title: "Safer pavements", text: "Growth is kept clear of footpaths, signs and street lights." },
      { title: "Light at ground level", text: "Grass and borders beneath the tree receive more sun." },
    ],
    included: ["Agreed clearance height", "Removal or shortening of lower growth", "Tidy, correctly placed cuts", "All arisings cleared"],
    safety: [
      "We avoid removing too many large lower limbs from mature trees at once.",
      "Work beside roads or footpaths may need signs, barriers or permission from the highway authority.",
    ],
    related: ["crown-thinning", "tree-pruning", "commercial-tree-services"],
    from: 180,
    seoTitle: "Crown Lifting in Bristol",
    seoDescription: "Crown lifting for driveways, footpaths and gardens across Bristol. Agreed clearance heights, tidy cuts and full clearance. Free quotations.",
  },
  {
    slug: "tree-pruning",
    name: "Tree Pruning",
    short: "Seasonal and formative pruning for healthy, well-shaped trees.",
    headline: "Small cuts.\nLong lives.",
    intro:
      "Regular pruning prevents most of the problems that lead to bigger, costlier work. It is the quiet side of tree care, and the most useful.",
    detail: [
      "Young trees benefit from formative pruning, which guides a strong framework while the cuts are still small. Fruit trees need regular attention to stay open and productive. Mature ornamentals usually want no more than a light, careful tidy.",
      "Timing matters. Many trees are best pruned when dormant. Cherries, plums and other stone fruit are usually pruned in summer to lower the risk of silver leaf disease. We will book the visit for the season that suits the tree.",
    ],
    photo: "arboristOrangeHelmetPruning",
    secondary: "brickCottageLawn",
    benefits: [
      { title: "Fewer surprises", text: "Weak forks and rubbing branches are dealt with while they are small." },
      { title: "Better fruit and flower", text: "Light and air reach the parts of the tree that need them." },
      { title: "A shape that lasts", text: "Good early structure reduces the need for heavy work later." },
    ],
    included: ["Advice on timing by species", "Formative, fruit and ornamental pruning", "Removal of dead, diseased and crossing growth", "Green waste cleared"],
    safety: [
      "Tools are cleaned between trees where disease is present.",
      "Hedges and trees are checked for active nests before we begin.",
    ],
    related: ["crown-thinning", "hedge-cutting", "tree-surgery"],
    from: 180,
    seoTitle: "Tree Pruning in Bristol",
    seoDescription: "Formative, fruit and ornamental tree pruning in Bristol, booked for the right season. Prices from £180, with green waste cleared.",
  },
  {
    slug: "stump-grinding",
    name: "Stump Grinding",
    short: "Stumps ground below soil level, ready for turf or planting.",
    headline: "Below the soil.\nOut of the way.",
    intro:
      "A stump is a trip hazard, a mower hazard and a stubborn piece of furniture. Grinding turns it into chippings and gives you the ground back.",
    detail: [
      "The grinder's cutting wheel works across the stump, taking it down in shallow passes to below ground level. How deep we go depends on what comes next: turf needs less depth than a new tree or a path.",
      "The main roots stay in the ground and break down naturally. That causes far less disturbance than digging, and it is usually the sensible choice near lawns, walls and paving.",
      "Chippings can be left to backfill the hole, spread as mulch, or taken away.",
    ],
    photo: "filmStump",
    secondary: "stumpGrinderOperator",
    clip: "stump",
    benefits: [
      { title: "Usable ground", text: "Ready for turf, planting or paving once the area is backfilled." },
      { title: "Less disturbance", text: "No excavator, and no crater in the lawn." },
      { title: "Fits tight spaces", text: "Narrow-access machines can pass through many garden gates. Send us the width." },
    ],
    included: ["Check for visible services and obstructions", "Grinding to the agreed depth", "Screens to contain flying debris", "Backfilling with chippings, or removal if preferred", "Site raked and left tidy"],
    safety: [
      "Tell us about any buried cables, pipes or irrigation. We will ask again on the day.",
      "Grinding throws debris, so windows, cars and people are kept clear or screened.",
      "Honey fungus or similar disease may mean removing the chippings from site.",
    ],
    related: ["tree-removal", "tree-felling", "hedge-cutting"],
    from: 120,
    seoTitle: "Stump Grinding Bristol",
    seoDescription: "Stump grinding in Bristol from £120. Stumps ground below soil level with narrow-access options, ready for turf, planting or paving.",
  },
  {
    slug: "emergency-tree-services",
    name: "Emergency Tree Work",
    short: "Storm damage, fallen trees and dangerous limbs made safe.",
    headline: "First, make it safe.",
    intro:
      "If a tree has come down or a limb is hanging, keep everyone well away and call us. We will talk you through the next few minutes, then plan the rest.",
    detail: [
      "Storm-damaged trees behave unpredictably. Timber can be under enormous tension, and a branch that looks settled may not be. Please do not try to cut or move it yourself.",
      "Our first job is to make the site safe: clear access, relieve weight from a building, secure what is loose. The full clean-up can follow in daylight, once you have spoken to your insurer.",
      "Take photographs if you can do so from a safe distance. They help us bring the right equipment, and your insurer will probably ask for them.",
    ],
    photo: "uprootedTreeBuilding",
    secondary: "fallenTreePath",
    benefits: [
      { title: "Advice by phone", text: "Immediate guidance on what to keep clear of and who else to call." },
      { title: "Make safe, then tidy", text: "Urgent hazards are dealt with first. Nothing is rushed that can wait for daylight." },
      { title: "Records for insurers", text: "Photographs and a written description of the work can be provided." },
    ],
    included: ["Telephone triage", "Assessment on arrival", "Making safe of hanging or fallen timber", "Access cleared", "Quotation for any follow-up work"],
    safety: [
      "If a tree is touching a power line, stay well back and call 105, the free power cut and network emergency number.",
      "If anyone is hurt or in immediate danger, call 999 first.",
      "Protected trees that are an immediate danger can usually be made safe without prior consent, but evidence should be kept and the council told.",
    ],
    related: ["tree-removal", "tree-surgery", "commercial-tree-services"],
    from: 250,
    seoTitle: "Emergency Tree Removal Bristol",
    seoDescription: "Fallen tree or dangerous limb in Bristol? Call for emergency tree work. We make the site safe first, then plan the clean-up. From £250.",
  },
  {
    slug: "commercial-tree-services",
    name: "Commercial Tree Services",
    short: "Planned tree care for estates, schools, developers and managed sites.",
    headline: "Trees managed\nlike the asset they are.",
    intro:
      "If you are responsible for a site, you are responsible for its trees. We help property managers, schools, developers and estates plan the work, document it and keep people moving while it happens.",
    detail: [
      "Commercial work is as much about coordination as cutting. We agree access, hours, segregation and communication before we arrive, and provide site-specific risk assessments and method statements for the work.",
      "One-off jobs are welcome. For larger sites, a planned programme usually costs less over time: urgent items first, then routine pruning spread sensibly across the year.",
      "Where you already have a tree survey, we can price directly from its recommendations.",
    ],
    photo: "cherryPickerRedBrick",
    secondary: "manorHouseGoldenLight",
    benefits: [
      { title: "Planned around your site", text: "Term dates, trading hours and residents are considered from the start." },
      { title: "Clear paperwork", text: "Itemised quotations, risk assessments and method statements." },
      { title: "A single programme", text: "Pruning, removals, hedges and stumps brought into one schedule." },
    ],
    included: ["Site visit and itemised quotation", "Risk assessment and method statement", "Traffic and pedestrian management as needed", "Out-of-hours work by arrangement", "Completion notes and photographs"],
    safety: [
      "Public areas are segregated with barriers, signs and a watchful member of the team.",
      "Work near highways may need permits, which should be allowed for in the timetable.",
      "On development sites, root protection areas need to be respected before, during and after construction.",
    ],
    related: ["tree-surgery", "crown-lifting", "hedge-cutting"],
    seoTitle: "Commercial Tree Services in Bristol",
    seoDescription: "Commercial tree care in Bristol for schools, estates, developers and property managers. Itemised quotations, risk assessments and planned programmes.",
  },
  {
    slug: "hedge-cutting",
    name: "Hedge Cutting",
    short: "Crisp lines on formal hedges, sensible heights on tall ones.",
    headline: "A clean line,\nkept.",
    intro:
      "A well-kept hedge does more for a garden than almost anything else. We trim, reduce and restore hedges of most sizes, and take every clipping away.",
    detail: [
      "Formal hedges such as yew, box and beech reward regular light trims. Fast growers like leylandii need firmer attention, and will not usually regrow if cut back into old brown wood, so timing and restraint matter.",
      "Overgrown hedges can often be brought back over two or three seasons. We will tell you what is realistic for the species you have.",
    ],
    photo: "formalHedgeTrimming",
    secondary: "stoneHouseTallHedge",
    benefits: [
      { title: "Sharper boundaries", text: "Level tops and straight faces that hold their line." },
      { title: "Good neighbours", text: "Sensible heights keep light and goodwill on both sides." },
      { title: "Nothing left behind", text: "Clippings are swept, raked and removed." },
    ],
    included: ["Trimming of agreed faces and tops", "Height reduction where suitable", "Nest check before cutting", "Clippings removed"],
    safety: [
      "It is an offence to intentionally damage an active nest. We avoid heavy hedge work from March to August where we can, and always check first.",
      "Tall hedges are cut from platforms or suitable ladders, never by overreaching.",
    ],
    related: ["tree-pruning", "crown-lifting", "commercial-tree-services"],
    from: 85,
    seoTitle: "Hedge Cutting Bristol",
    seoDescription: "Hedge cutting, trimming and height reduction in Bristol from £85. Nest checks before every cut and all clippings removed.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
