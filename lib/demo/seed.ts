import { prices, testimonials } from "@/lib/content";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import type { Activity, Lead, LeadStatus, PriceRecord, Priority, ProjectRecord, ServiceRecord, TestimonialRecord } from "./types";

/**
 * Every person here is invented. Phone numbers come from the ranges Ofcom reserves for drama, emails use example.com,
 * and the postcodes contain letters Royal Mail never uses in that position, so none can belong to anyone.
 */
type Row = [days: number, name: string, phone: string, postcode: string, service: string, height: 0 | 1 | 2 | 3, property: string, source: string, status: LeadStatus, priority: Priority, description: string, photos?: string[], note?: string];
const heights = ["Under 5 metres", "5 to 12 metres", "Over 12 metres", "Not sure"];
const rows: Row[] = [
  [0.1, "Eleanor Whitcombe", "07700 900114", "BS8 2KM", "Tree Removal", 2, "House", "Website form", "New", "High", "Large sycamore about four metres from the back of the house. One side has died back since last summer and we are worried about the roof.", ["matureTreeBrickHouse"]],
  [0.3, "Tobias Hartnell", "07700 900127", "BS6 5VC", "Emergency Tree Work", 1, "House", "Phone call", "New", "High", "Limb came down in last night's wind and is resting on the garage. Nobody hurt, no cables nearby.", ["uprootedTreeBuilding"]],
  [0.8, "Priya Ramanathan", "07700 900139", "BS9 3KO", "Crown Reduction", 1, "House", "Google search", "New", "Medium", "Mature lime blocks the afternoon sun from the patio. We would like it smaller, but we do not want to lose it."],
  [1.4, "Gareth Pomeroy", "0117 496 0131", "BS41 9MI", "Hedge Cutting", 0, "House", "Google Business Profile", "New", "Low", "Leylandii hedge, roughly 20 metres long, needs the top taken down by about a metre."],
  [2.2, "Marian Oduya", "07700 900152", "BA1 5CK", "Tree Surgery", 2, "School or public site", "Referral", "Contacted", "High", "Three mature beeches along the playground boundary. We need the deadwood removed during half term.", undefined, "Spoke on the phone. Needs risk assessment and method statement before the governors meet."],
  [2.9, "Callum Reddaway", "07700 900163", "BS3 1VO", "Stump Grinding", 0, "House", "Social media", "Contacted", "Low", "Two stumps left from conifers, side gate is 78cm wide.", ["hingeCutStump"], "Gate is wide enough for the narrow grinder."],
  [4.1, "Harriet Lisle", "07700 900178", "BS20 7MC", "Tree Removal", 1, "House", "Website form", "Quote Requested", "Medium", "Eucalyptus has outgrown the garden and leans towards next door."],
  [5.0, "Oakfield Lettings (sample)", "0117 496 0145", "BS7 8IK", "Commercial Tree Services", 3, "Flat or managed building", "Google search", "Quote Requested", "Medium", "Annual pruning for a block of 24 flats, plus one dead cherry beside the car park.", undefined, "Asked for a price per visit and a price for a two-year programme."],
  [6.3, "Jonah Penhale", "07700 900186", "BS31 1OV", "Crown Lifting", 1, "House", "Google search", "Quote Requested", "Low", "Lower branches catch delivery vans on the drive."],
  [7.7, "Beatrice Fenn", "07700 900191", "BS8 4CO", "Crown Reduction", 2, "House", "Referral", "Quote Sent", "High", "Copper beech in a conservation area. The neighbours have asked about light.", ["crownCutBlueSky"], "Conservation area, so allow six weeks for the notice."],
  [9.2, "Rhys Calloway", "07700 900203", "BS35 2MK", "Tree Felling", 2, "Land or woodland", "Phone call", "Quote Sent", "Medium", "Row of six ash trees with dieback along a field edge, good access by track.", ["cutTimberStack"], "Checked the volume. A felling licence may be needed."],
  [10.6, "Imogen Sayle", "07700 900214", "BS16 6IV", "Tree Pruning", 0, "House", "Website form", "Quote Sent", "Low", "Four old apple trees that have not been pruned for years."],
  [12.4, "Desmond Achterberg", "07700 900225", "BS9 1MV", "Tree Removal", 2, "House", "Google search", "Won", "High", "Poplar close to the house with fungus at the base.", ["arboristFellingCut"], "Accepted. Crane booked, road space agreed."],
  [15.5, "Leila Marchetti", "07700 900236", "BS6 7KC", "Stump Grinding", 0, "House", "Website form", "Won", "Low", "One large stump in the middle of the front lawn.", ["filmStump"]],
  [18.2, "Westbrook Academy (sample)", "0117 496 0158", "BS10 5OI", "Commercial Tree Services", 3, "School or public site", "Referral", "Won", "Medium", "Tree works from our latest survey, 14 items.", undefined, "Work split between two school holidays."],
  [21.0, "Fergus Dunmore", "07700 900247", "BA2 4VM", "Crown Thinning", 1, "House", "Google Business Profile", "Lost", "Low", "Would like more light through a birch.", undefined, "Decided to leave it for another year."],
  [24.6, "Anneliese Corbin", "07700 900258", "BS1 6CI", "Tree Surgery", 1, "Business premises", "Social media", "Contacted", "Medium", "Courtyard maple needs shaping before we reopen in spring."],
  [28.3, "Walter Pritchett-Low", "07700 900269", "BS40 5KV", "Hedge Cutting", 0, "House", "Phone call", "Won", "Low", "Beech hedge on both sides of the drive, twice a year if possible."],
  [33.9, "Nadia Bellweather", "07700 900270", "BS5 6MO", "Tree Removal", 1, "Development site", "Google search", "Lost", "Medium", "Two self-set sycamores inside the footprint of a small extension.", undefined, "Went with the builder's own contractor."],
  [39.7, "Edmund Hollis-Grey", "07700 900281", "BS37 6CV", "Tree Surgery", 2, "House", "Referral", "Won", "Medium", "Veteran oak with deadwood over a public footpath.", ["surgeonInOakChainsaw"]],
  [46.1, "Sabine Trelawney", "07700 900292", "BS21 7IM", "Emergency Tree Work", 2, "House", "Phone call", "Won", "High", "Pine partly uprooted after the storm and leaning on the fence.", ["fallenTreePath"]],
  [54.8, "Marcus Thistlewood", "07700 900305", "BS8 3VK", "Crown Reduction", 2, "Flat or managed building", "Website form", "Won", "Medium", "Horse chestnut touching the windows on the second floor."],
  [63.4, "Greta Lindqvist", "07700 900316", "BS32 4KI", "Tree Pruning", 0, "House", "Social media", "Lost", "Low", "Young ornamental cherries, first prune."],
  [71.0, "Owen Farrant", "07700 900327", "BS48 1CM", "Tree Removal", 1, "House", "Google search", "Won", "Medium", "Dead larch at the bottom of the garden, access through a neighbour's field."],
];

const ago = (days: number) => new Date(Date.now() - days * 864e5).toISOString();

export function seedLeads(): Lead[] {
  return rows.map(([days, name, phone, postcode, service, height, property, source, status, priority, description, photos, note], i) => ({
    id: `DEMO-${String(1024 - i)}`, name, phone, postcode, service, property, source, status, priority, description, height: heights[height],
    email: `${name.replace(/\(.*\)/, "").trim().toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`, trees: "1", contact: i % 3 ? "Phone" : "Email",
    photos: (photos ?? []).map((k) => ({ name: `${k}.jpg`, src: k })), createdAt: ago(days), notes: note ? [{ id: `n${i}`, at: ago(Math.max(0.05, days - 0.6)), text: note }] : [], origin: "seed",
  }));
}
export const seedServices = (): ServiceRecord[] => services.map((s) => ({ id: s.slug, name: s.name, short: s.short, intro: s.intro, from: s.from ?? null }));
export const seedPrices = (): PriceRecord[] => prices.map(({ id, service, category, from, note }) => ({ id, service, category, from, note }));
export const seedProjects = (): ProjectRecord[] => projects.map((p) => ({ id: p.slug, title: p.title, category: p.category, location: p.location, text: p.text, photo: p.photo, before: p.compare?.before ?? "", after: p.compare?.after ?? "" }));
export const seedTestimonials = (): TestimonialRecord[] => testimonials.map((t) => ({ ...t }));
export const seedActivity = (leads: Lead[]): Activity[] =>
  leads.slice(0, 14).map((l) => ({ id: `a-${l.id}`, at: l.notes[0]?.at ?? l.createdAt, lead: l.id, text: l.status === "New" ? `${l.name} asked about ${l.service.toLowerCase()}` : `${l.name} moved to ${l.status}` })).sort((a, b) => b.at.localeCompare(a.at));
