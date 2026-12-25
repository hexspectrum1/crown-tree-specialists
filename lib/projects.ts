import type { PhotoKey } from "./photos";

export const projectCategories = ["Tree Removal", "Tree Surgery", "Crown Reduction", "Stump Grinding", "Commercial Tree Work"] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type Project = {
  slug: string; title: string; category: ProjectCategory; service: string; location: string; text: string; photo: PhotoKey; shape: "wide" | "tall" | "standard";
  brief: string; method: string; result: string; facts: [string, string][]; gallery: PhotoKey[]; compare?: { before: PhotoKey; after: PhotoKey };
};

/** Sample portfolio. These describe typical jobs, not completed work for real clients. */
export const projects: Project[] = [
  {
    slug: "crane-lift-over-the-roofline", title: "A crane lift over the roofline", category: "Tree Removal", service: "tree-removal", location: "Stoke Bishop, Bristol", photo: "filmCrane", shape: "wide",
    text: "A mature tree too close to the house to fell. The trunk is lifted out in sections and set down on the lawn.",
    brief: "A mature tree stood a few metres from the front of the house, with limbs reaching over the roof. There was no direction in which it could safely fall.",
    method: "A climber removed the crown from the top down, with each limb lowered on ropes. A crane parked on the drive then took the weight of every trunk section before it was cut, and swung it clear of the tiles. Branches were chipped as they came down, and the stump was ground out last.",
    result: "The roof, planting and path were left as we found them. What remained was a level circle of soil, ready for turf.",
    facts: [["Access", "Crane on driveway"], ["Main challenge", "Limbs over the roof"], ["Also included", "Chipping, stump grinding"]],
    gallery: ["filmCut", "filmRigging", "filmLowering"], compare: { before: "filmBefore", after: "filmAfter" },
  },
  {
    slug: "deadwood-in-a-veteran-crown", title: "Deadwood in a veteran crown", category: "Tree Surgery", service: "tree-surgery", location: "Leigh Woods", photo: "surgeonInOakChainsaw", shape: "tall",
    text: "Hazardous deadwood taken out by a climber, with sound growth and useful habitat left in place.",
    brief: "Dead limbs had begun to drop from an old tree above a path. The owner wanted the risk gone, and the tree kept.",
    method: "We climbed the tree, tested each dead limb and removed the ones that could reach the path. Smaller deadwood away from the path stayed where it was, because insects and birds depend on it.",
    result: "A safer path, a tree that looks almost untouched, and a log pile left nearby for wildlife.",
    facts: [["Access", "Climbing"], ["Main challenge", "Brittle timber at height"], ["Also included", "Habitat log pile"]],
    gallery: ["arboristClimberRope", "climberPortraitHelmet"],
  },
  {
    slug: "winter-pollards-on-a-terrace", title: "Winter pollards on a terrace", category: "Commercial Tree Work", service: "commercial-tree-services", location: "Redland, Bristol", photo: "streetPollardBrickTerrace", shape: "standard",
    text: "Street-side trees brought back to their pollard points in the dormant season, clear of windows and wires.",
    brief: "A managed terrace needed its street-side trees brought back into proportion before spring, with residents still coming and going.",
    method: "We returned each tree to its existing pollard points while it was dormant. The pavement was closed in short lengths, with someone on the ground guiding pedestrians past.",
    result: "Light returned to the front rooms, branches stayed clear of the windows, and the trees are set for the next cycle.",
    facts: [["Access", "Climbing, pavement managed"], ["Main challenge", "Working beside the public"], ["Best season", "Winter"]],
    gallery: ["cherryPickerRedBrick", "climberHiVisRigging"],
  },
  {
    slug: "two-metres-off-shape-kept", title: "Two metres off, shape kept", category: "Crown Reduction", service: "crown-reduction", location: "Henleaze, Bristol", photo: "crownCutBlueSky", shape: "tall",
    text: "Height and spread reduced to suitable growth points, bringing afternoon sun back to the garden.",
    brief: "A handsome tree had outgrown its garden and put the patio in shade by early afternoon.",
    method: "We agreed the finished height and spread in metres first. Branches were then shortened to side growth strong enough to take over, working evenly around the crown.",
    result: "The tree kept its natural outline, and the patio has the sun again.",
    facts: [["Access", "Climbing"], ["Specification", "2m from height and spread"], ["Main challenge", "Keeping a natural outline"]],
    gallery: ["arboristOrangeHelmetPruning", "oakCanopyLookingUp"],
  },
  {
    slug: "from-stump-to-lawn", title: "From stump to lawn", category: "Stump Grinding", service: "stump-grinding", location: "Westbury-on-Trym", photo: "filmStump", shape: "wide",
    text: "A broad stump ground below soil level and backfilled, ready for turf the following week.",
    brief: "The tree had gone, but a broad stump and its root plate still filled the middle of the lawn.",
    method: "We checked for buried services, screened the windows and ground the stump in shallow passes to below soil level. The chippings were used to backfill, then raked level.",
    result: "A flat, clean circle of ground that could be turfed within the week.",
    facts: [["Access", "Across the front lawn"], ["Main challenge", "A wide root plate"], ["Finish", "Backfilled and raked"]],
    gallery: ["hingeCutStump", "filmRestored"], compare: { before: "filmBefore", after: "filmAfter" },
  },
  {
    slug: "roped-down-between-two-gardens", title: "Roped down between two gardens", category: "Tree Removal", service: "tree-removal", location: "Southville, Bristol", photo: "filmRigging", shape: "standard",
    text: "No drop zone and a shared boundary. Every limb is slung, lowered and guided out by hand.",
    brief: "The tree stood on a shared boundary, with planting on both sides and nowhere for timber to land.",
    method: "Each limb was tied, cut and lowered under control, while a second rope kept it away from the house. Both neighbours knew the plan and the timings before we started.",
    result: "Two gardens left intact, and one quotation shared between them.",
    facts: [["Access", "Side path only"], ["Main challenge", "No drop zone"], ["Method", "Rope and pulley lowering"]],
    gallery: ["filmCut", "filmChipper"],
  },
  {
    slug: "canopy-over-the-tiles", title: "Canopy over the tiles", category: "Tree Surgery", service: "tree-surgery", location: "Long Ashton", photo: "canopyWorkAboveRoof", shape: "wide",
    text: "Long limbs cleared from a roof and gutters while the shade over the garden is kept.",
    brief: "Branches were brushing the tiles in wind and filling the gutters every autumn. The family liked the shade and did not want to lose it.",
    method: "We shortened only the limbs that reached the roof, back to suitable side branches, and left the rest of the crown alone.",
    result: "Clear tiles, clear gutters and the same green shade over the garden.",
    facts: [["Access", "Climbing"], ["Main challenge", "Cutting above a tiled roof"], ["Clearance", "Agreed on site"]],
    gallery: ["matureTreeBrickHouse", "surgeonInOakChainsaw"],
  },
  {
    slug: "platform-reduction-by-the-road", title: "Platform reduction by the road", category: "Crown Reduction", service: "crown-reduction", location: "Keynsham", photo: "platformTreeReduction", shape: "tall",
    text: "A tree unsuitable for climbing, reduced from an access platform with the footpath managed below.",
    brief: "Decay in the main fork made this roadside tree unsafe to climb, but it did not need to be felled.",
    method: "The work was done from an access platform, which kept all weight off the tree. The footpath was closed and signed for the day.",
    result: "Less load on the weak fork, and a plan to inspect it again.",
    facts: [["Access", "Mobile platform"], ["Main challenge", "Decay in the main fork"], ["Follow-up", "Re-inspection advised"]],
    gallery: ["cherryPickerRedBrick", "openGrownOakMeadow"],
  },
  {
    slug: "along-the-fence-line", title: "Along the fence line", category: "Stump Grinding", service: "stump-grinding", location: "Portishead", photo: "stumpGrinderOperator", shape: "standard",
    text: "Old boundary stumps ground out through a side gate to make room for new planting.",
    brief: "A row of old conifer stumps along a fence had to go before a new hedge could be planted.",
    method: "A narrow-access grinder came in through the side gate. We worked along the row, keeping clear of the fence posts and a marked cable.",
    result: "A clear strip of ground, with the chippings taken away so that new soil could go in.",
    facts: [["Access", "Side gate"], ["Main challenge", "Fence and buried cable"], ["Finish", "Chippings removed"]],
    gallery: ["hingeCutStump", "formalHedgeTrimming"],
  },
  {
    slug: "avenue-maintenance-one-visit", title: "Avenue maintenance, one visit", category: "Commercial Tree Work", service: "commercial-tree-services", location: "Bath", photo: "cherryPickerRedBrick", shape: "standard",
    text: "A row of street trees pruned from a platform in a single managed closure.",
    brief: "Several trees along one frontage needed clearance from windows, signs and street lights, with as little disruption as possible.",
    method: "The work was combined into one closure. A platform moved from tree to tree while a second team chipped behind it.",
    result: "One visit in place of several, and a short report with photographs for the site file.",
    facts: [["Access", "Platform, managed closure"], ["Main challenge", "Keeping the frontage open"], ["Paperwork", "Method statement, photo report"]],
    gallery: ["streetPollardBrickTerrace", "platformTreeReduction"],
  },
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
