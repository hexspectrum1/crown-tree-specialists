import type { Faq } from "./content";

/** Questions specific to one service. General ones live in content.ts. */
export const serviceFaqs: Record<string, Faq[]> = {
  "tree-removal": [
    { q: "Can a tree be removed if there is no room to fell it?", a: "Yes. Most garden trees are taken down in sections. Each piece is roped and lowered, or lifted out by crane, so nothing has to fall freely." },
    { q: "How long does a removal take?", a: "A small tree can take a morning. A large one beside a house may need one to three days. Your quotation will say how long we expect to be on site." },
    { q: "Do you take everything away?", a: "Unless you would like to keep it. Logs and woodchip can stay on site, which sometimes lowers the price." },
  ],
  "tree-felling": [
    { q: "How much space does felling need?", a: "As a rule, clear ground of at least one and a half times the height of the tree, in the direction it will fall, with nothing of value inside it." },
    { q: "Do I need a felling licence?", a: "Trees in gardens are normally exempt. Elsewhere in England, a licence is usually needed above five cubic metres in a calendar quarter. We check before booking." },
  ],
  "tree-surgery": [
    { q: "What is the difference between tree surgery and removal?", a: "Tree surgery keeps the tree. It covers pruning, reductions, deadwood and repairs after storm damage. Removal takes the tree out altogether." },
    { q: "How often should a mature tree be looked at?", a: "Many owners have large trees near houses or roads checked every few years, and after severe storms. The right interval depends on the tree and what it could reach." },
    { q: "When is the best time of year?", a: "Much of the work can be done all year. Some species have better seasons, and nesting birds often decide the timing from March to August." },
  ],
  "crown-reduction": [
    { q: "How much can be taken off?", a: "Often between one and three metres from the branch ends, depending on species, age and health. We agree the finished height and spread with you in metres." },
    { q: "Is a reduction the same as topping?", a: "No. Topping cuts straight across main stems and leaves large wounds. A reduction shortens branches back to healthy side growth, so the tree keeps its shape." },
    { q: "Will it grow back?", a: "Yes, that is what healthy trees do. Many reductions are repeated every few years, with less to remove each time." },
  ],
  "crown-thinning": [
    { q: "Will thinning make the tree smaller?", a: "No. The outline stays the same. If size is the problem, a crown reduction is the better choice." },
    { q: "How much light will I gain?", a: "Expect softer, dappled shade instead of deep shade. If you need open sun, we will say so and suggest an alternative." },
  ],
  "crown-lifting": [
    { q: "How high can a crown be lifted?", a: "Common targets are about 2.5 metres over a footpath and a little over 5 metres over a road. In gardens it depends on the tree and the view you want." },
    { q: "Can it be done in one visit?", a: "Usually. On mature trees we may spread the work over two visits, so that too many large limbs are not removed at once." },
  ],
  "tree-pruning": [
    { q: "When should fruit trees be pruned?", a: "Apples and pears in winter, while dormant. Cherries, plums and other stone fruit in summer, to lower the risk of silver leaf disease." },
    { q: "Can you prune a neighbour's overhanging branches?", a: "You may normally cut back to your boundary, but not beyond it, and the cuttings still belong to your neighbour. Talk to them first, and check whether the tree is protected." },
  ],
  "stump-grinding": [
    { q: "How deep do you grind?", a: "Around 200 to 300mm is typical for turf. New planting or paving may need more, so tell us what comes next." },
    { q: "Will the machine fit through my gate?", a: "Narrow-access grinders pass through many garden gates. Measure the tightest point and send us the width." },
    { q: "Can I replant in the same place?", a: "It is better to plant a metre or two away, in fresh soil. The old roots take years to break down." },
  ],
  "emergency-tree-services": [
    { q: "What counts as an emergency?", a: "A tree or limb that has fallen on a building, blocks access, or looks likely to fall where people could be hurt." },
    { q: "Will my insurance pay?", a: "Many home policies cover damage caused by a fallen tree, but not always its removal. Call your insurer early and photograph everything from a safe distance." },
    { q: "Do you need permission for a dangerous protected tree?", a: "Work that is urgently needed to remove an immediate danger can usually go ahead. Keep evidence, and tell the council as soon as you can." },
  ],
  "commercial-tree-services": [
    { q: "Can you work from our existing tree survey?", a: "Yes. Send us the survey and we will price its recommendations item by item." },
    { q: "Do you work outside normal hours?", a: "By arrangement. Early starts, weekends and school holidays are often the simplest way to keep people clear of the work." },
  ],
  "hedge-cutting": [
    { q: "How often should a hedge be cut?", a: "Formal hedges look best with one or two trims a year. Fast growers such as leylandii may need more." },
    { q: "Can you cut hedges in spring and summer?", a: "We avoid heavy work from March to August, when birds are nesting. Light trims may be possible once we have checked the hedge." },
    { q: "Can you make a tall hedge shorter?", a: "Often, although conifers such as leylandii will not regrow from bare brown wood. We will tell you what it will look like afterwards." },
  ],
};
