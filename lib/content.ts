/** Illustrative demonstration prices. Edit here and every page updates. */
export const prices = [
  { id: "small-removal", category: "Removal", service: "Small Tree Removal", from: 250, note: "Typically a tree up to around 5 metres with good access.", href: "/services/tree-removal" },
  { id: "medium-removal", category: "Removal", service: "Medium Tree Removal", from: 450, note: "Roughly 5 to 12 metres, usually dismantled in sections.", href: "/services/tree-removal" },
  { id: "large-removal", category: "Removal", service: "Large Tree Removal", from: 1200, note: "Over about 12 metres, or where lifting equipment is needed.", href: "/services/tree-removal" },
  { id: "crown-reduction", category: "Tree surgery", service: "Crown Reduction", from: 250, note: "Depends on species, spread and how much is being reduced.", href: "/services/crown-reduction" },
  { id: "pruning", category: "Tree surgery", service: "Tree Pruning", from: 180, note: "Formative, fruit and ornamental pruning.", href: "/services/tree-pruning" },
  { id: "stump", category: "Groundwork", service: "Stump Grinding", from: 120, note: "A single small stump. Several on one visit cost less each.", href: "/services/stump-grinding" },
  { id: "hedge", category: "Hedges", service: "Hedge Cutting", from: 85, note: "Based on length, height and how recently it was cut.", href: "/services/hedge-cutting" },
  { id: "emergency", category: "Emergency", service: "Emergency Tree Work", from: 250, note: "Attendance and making safe. Follow-up work is quoted separately.", href: "/services/emergency-tree-services" },
];

export const priceDisclaimer =
  "All prices are indicative starting estimates. Final quotations depend on tree height, species, condition, site access, surrounding structures, equipment requirements and waste disposal. A site assessment may be required before a fixed quotation can be provided.";

export const priceFactors = [
  { title: "Height and spread", text: "A taller, wider tree takes more climbing, more cuts and more time on the ground." },
  { title: "Condition", text: "Decay, storm damage or dead timber can rule out climbing, which changes the equipment we need." },
  { title: "Access", text: "A chipper parked beside the tree is quick. Carrying every branch through a terraced house is not." },
  { title: "What is nearby", text: "Roofs, walls, greenhouses and power lines mean smaller sections and more careful rigging." },
  { title: "Waste and timber", text: "Keeping logs or woodchip on site can reduce the price. Large volumes of timber can add to it." },
  { title: "Additional work", text: "Stump grinding, hedge cutting and other trees are usually better value when combined in one visit." },
];

export const process = [
  { title: "Initial enquiry", text: "Tell us about the tree and send a few photographs. We will ask about access, urgency and anything you are worried about." },
  { title: "Site assessment", text: "We look at the tree, its surroundings and any protections that apply, and talk through your options." },
  { title: "Detailed quotation", text: "You receive a written price that sets out the work, the method and what happens to the waste." },
  { title: "Professional tree work", text: "The team arrives, sets up a safe working area and carries out the agreed specification." },
  { title: "Final inspection", text: "We clear the site and walk it with you. The job is finished when you are happy with what you see." },
];

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  { q: "How much does tree removal cost?", a: "As a guide, small trees start from £250, medium trees from £450 and large trees from £1,200. Height, condition, access and nearby structures all affect the price, so we confirm a figure after seeing the tree or clear photographs of it." },
  { q: "Do you remove the stump as well?", a: "Stump grinding is a separate service, from £120. It is usually better value when it is done on the same visit as the removal. We grind below soil level so the area can be turfed or planted." },
  { q: "What should I do in an emergency?", a: "Keep people and pets well away and call us. If a tree is touching a power line, stay back and call 105. If anyone is hurt or in immediate danger, call 999 first." },
  { q: "Are quotations free?", a: "Yes. Send the details through our quote form with a few photographs if you can. Some trees can be estimated from pictures. Others need a visit before we can give a fixed price." },
  { q: "Are you insured?", a: "Any tree surgeon you hire should carry public liability insurance and, if they have staff, employers' liability insurance. Ask us for current certificates with your quotation, and check the dates before work begins." },
  { q: "Do I need permission to work on my tree?", a: "Possibly. If the tree has a Tree Preservation Order, you need written consent from the council, and a decision can take up to eight weeks. In a conservation area, you must normally give six weeks' notice for trees with a trunk over 75mm across, measured 1.5 metres from the ground. We can check with the council before any work is booked." },
  { q: "Do you work for businesses and landlords?", a: "Yes. We work with property managers, schools, developers and estates, on single jobs or planned programmes. Risk assessments and method statements are prepared for each site." },
];

/** Demonstration content. Replace with genuine, permissioned reviews before launch. */
export const testimonials = [
  { id: "t1", quote: "They explained exactly how the tree would come down, and then did it that way. The lawn looked untouched.", name: "Sample homeowner", detail: "Tree removal, Clifton" },
  { id: "t2", quote: "I expected to lose the tree. They talked me into a reduction instead, and the kitchen is full of light.", name: "Sample homeowner", detail: "Crown reduction, Henleaze" },
  { id: "t3", quote: "Clear paperwork, sensible hours and a site left cleaner than they found it. Easy to work with.", name: "Sample property manager", detail: "Commercial tree care, Bath" },
];
