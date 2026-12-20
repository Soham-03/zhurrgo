// Central content for the Zhurrgo site.
// NOTE: prices, stats and reviews below are demo placeholders for a fictional brand.
// Replace them with real figures and genuine customer feedback before going live.

export type PestSlug =
  | "cockroach-control"
  | "general-pest-control"
  | "termite-control"
  | "bedbug-control"
  | "mosquito-control"
  | "rodent-control"
  | "bird-control"
  | "wood-borer-control";

export type Service = {
  slug: PestSlug;
  name: string;
  short: string;
  tagline: string;
  description: string;
  ratePerSqft: number; // ₹ per sq ft, one-time
  minPrice: number; // ₹ floor
  duration: string;
  warranty: string;
  signs: string[];
  treatment: { title: string; body: string }[];
};

export const services: Service[] = [
  {
    slug: "cockroach-control",
    name: "Cockroach Control",
    short: "Cockroach",
    tagline: "Gel baiting that clears kitchens without the smell.",
    description:
      "Odourless gel bait placed in hinges, drawer runners and appliance gaps where roaches nest. They carry it back, and the colony collapses from the inside within a couple of weeks.",
    ratePerSqft: 1.2,
    minPrice: 1199,
    duration: "45–90 min",
    warranty: "90-day re-treat guarantee",
    signs: [
      "Pepper-like droppings in drawers and cabinets",
      "Brown egg cases behind appliances",
      "Sightings during the day — a sign of a crowded colony",
      "A musty, oily smell in the kitchen",
    ],
    treatment: [
      { title: "Harbourage mapping", body: "We torch-inspect sinks, hinges, fridge motors and electrical points to find where they breed." },
      { title: "Precision gel baiting", body: "Pea-sized bait dots go into cracks — no spraying, no need to empty the kitchen." },
      { title: "Growth regulator", body: "An IGR stops nymphs from maturing so the next generation never arrives." },
      { title: "Follow-up check", body: "A free revisit in two weeks if you still spot activity." },
    ],
  },
  {
    slug: "general-pest-control",
    name: "General Pest Control",
    short: "Pest",
    tagline: "One visit for ants, spiders, silverfish and the usual suspects.",
    description:
      "A whole-home treatment for crawling insects. Low-odour residual sprays along skirting and entry points, plus gel where it's needed, so the house stays clear for months.",
    ratePerSqft: 1.5,
    minPrice: 1499,
    duration: "1–2 hrs",
    warranty: "90-day service warranty",
    signs: [
      "Ant trails along walls or counters",
      "Silverfish in cupboards and books",
      "Spider webs returning soon after cleaning",
      "Small insects near drains and bathrooms",
    ],
    treatment: [
      { title: "Room-by-room inspection", body: "We note entry points, moisture and food sources across every room." },
      { title: "Perimeter barrier", body: "A residual spray along skirting, windows and door frames." },
      { title: "Targeted gel & dust", body: "For voids and switchboards where sprays can't reach." },
      { title: "Prevention notes", body: "A short checklist to keep pests from coming back." },
    ],
  },
  {
    slug: "termite-control",
    name: "Termite Control",
    short: "Termite",
    tagline: "Drill-fill-seal protection for walls, floors and furniture.",
    description:
      "Termites eat silently. We drill along wall-floor junctions, inject a long-lasting termiticide into the soil barrier and seal the holes — so your woodwork stays yours.",
    ratePerSqft: 4.5,
    minPrice: 3999,
    duration: "4–6 hrs",
    warranty: "Up to 5-year warranty",
    signs: [
      "Mud tubes on walls or door frames",
      "Hollow-sounding wood when tapped",
      "Discarded wings near windows",
      "Bubbling paint or warped skirting",
    ],
    treatment: [
      { title: "Moisture & damage survey", body: "Using a moisture meter to trace active galleries." },
      { title: "Drill & inject", body: "Holes every 30 cm along junctions, filled with termiticide." },
      { title: "Wood treatment", body: "Infested furniture and frames treated directly." },
      { title: "Seal & finish", body: "Holes plugged with white cement so nothing looks out of place." },
    ],
  },
  {
    slug: "bedbug-control",
    name: "Bedbug Control",
    short: "Bedbug",
    tagline: "Two-visit treatment that breaks the hatch cycle.",
    description:
      "Bedbug eggs survive most sprays, so we treat twice: once to kill adults and again 14 days later to catch the hatchlings before they can lay eggs.",
    ratePerSqft: 2.2,
    minPrice: 1999,
    duration: "1.5–3 hrs per visit",
    warranty: "60-day guarantee",
    signs: [
      "Itchy bites in a line or cluster",
      "Rusty spots on sheets and mattress seams",
      "Tiny white eggs in furniture joints",
      "A sweet, musty odour near the bed",
    ],
    treatment: [
      { title: "Seam-by-seam inspection", body: "Mattresses, headboards, sofas and curtains." },
      { title: "Contact + residual spray", body: "Applied to every crevice where bugs hide." },
      { title: "Second visit", body: "Day 14 treatment to catch newly hatched nymphs." },
      { title: "Laundry guidance", body: "What to wash hot and what to seal away." },
    ],
  },
  {
    slug: "mosquito-control",
    name: "Mosquito Control",
    short: "Mosquito",
    tagline: "Larvicide plus fogging for calmer evenings.",
    description:
      "We stop mosquitoes where they start — stagnant water — and knock down adults with a low-toxicity mist around balconies, gardens and shaded corners.",
    ratePerSqft: 1.0,
    minPrice: 999,
    duration: "45–60 min",
    warranty: "30-day guarantee",
    signs: [
      "Bites around dusk and dawn",
      "Standing water in pots, trays or drains",
      "Larvae wriggling in water tanks",
      "Swarms near plants and balconies",
    ],
    treatment: [
      { title: "Breeding-site hunt", body: "Pots, AC trays, gutters and overhead tanks." },
      { title: "Larviciding", body: "Safe treatment for water that can't be drained." },
      { title: "Residual mist", body: "Applied to resting spots outdoors and in balconies." },
      { title: "Screens & habits", body: "Quick fixes that cut breeding by half." },
    ],
  },
  {
    slug: "rodent-control",
    name: "Rodent Control",
    short: "Rodent",
    tagline: "Bait stations, traps and proofing that keep rats out.",
    description:
      "Tamper-proof bait stations and traps placed along runways, combined with sealing gaps as small as a coin — because a rat can squeeze through one.",
    ratePerSqft: 1.8,
    minPrice: 1799,
    duration: "1–2 hrs",
    warranty: "90-day guarantee",
    signs: [
      "Gnaw marks on wires, food packets or doors",
      "Droppings near walls and storage",
      "Scratching sounds at night",
      "Grease marks along skirting",
    ],
    treatment: [
      { title: "Runway tracking", body: "Finding the paths rats use to enter and move." },
      { title: "Bait stations", body: "Locked stations, safe around children and pets." },
      { title: "Trapping", body: "Glue boards and snap traps where baits aren't suitable." },
      { title: "Proofing", body: "Mesh and sealant for drains, vents and pipe gaps." },
    ],
  },
  {
    slug: "bird-control",
    name: "Bird Control",
    short: "Bird",
    tagline: "Humane netting and spikes for balconies and ducts.",
    description:
      "Pigeons bring droppings, mites and noise. Our UV-stable nets and spikes keep them off balconies, AC ledges and ducts without harming them.",
    ratePerSqft: 25,
    minPrice: 2499,
    duration: "2–4 hrs",
    warranty: "1-year installation warranty",
    signs: [
      "Droppings on ledges and AC units",
      "Nesting material in ducts",
      "Pigeons roosting on window grills",
      "Feathers and mites near windows",
    ],
    treatment: [
      { title: "Site survey", body: "We measure openings and roosting spots." },
      { title: "Clean-up", body: "Droppings and nests safely removed and sanitised." },
      { title: "Netting & spikes", body: "Near-invisible nets and polycarbonate spikes." },
      { title: "Final check", body: "Every edge tensioned and secured." },
    ],
  },
  {
    slug: "wood-borer-control",
    name: "Wood Borer Control",
    short: "Wood Borer",
    tagline: "Injection treatment that saves heirloom furniture.",
    description:
      "Wood borer larvae tunnel for years before you see the powder. We inject each exit hole and coat the surface so new beetles can't lay eggs.",
    ratePerSqft: 3.0,
    minPrice: 1999,
    duration: "1–3 hrs",
    warranty: "1-year warranty",
    signs: [
      "Fine powder (frass) beneath furniture",
      "Small round holes in wood",
      "Crumbly edges on frames",
      "Clicking sounds in old furniture",
    ],
    treatment: [
      { title: "Piece-by-piece check", body: "Every item of wooden furniture inspected." },
      { title: "Hole injection", body: "Borer solution injected into each exit hole." },
      { title: "Surface coat", body: "A protective brush-on layer to stop re-infestation." },
      { title: "Fill & polish", body: "Holes filled with wax to match the finish." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const processSteps = [
  { title: "Inspect & detect", body: "A trained technician walks every room with a torch and moisture meter to find where pests live, not just where you see them." },
  { title: "Tailored plan", body: "Chemicals, method and dosage are chosen for your pest, your floor area, and whether kids or pets live with you." },
  { title: "Eliminate", body: "Gel, spray, injection or bait — applied precisely to hiding spots, with minimal disruption to your day." },
  { title: "Seal & prevent", body: "Cracks, gaps and entry points get sealed so new pests have no easy way back in." },
  { title: "Clean & sign-off", body: "We tidy up, walk you through what was done, and leave you with a warranty card." },
];

export const included = [
  { title: "Deep inspection", body: "Torch, moisture meter and a trained eye in every room." },
  { title: "Child & pet-safe", body: "Low-odour, government-approved formulations." },
  { title: "Every pest, covered", body: "Roaches, termites, bedbugs, rodents and more." },
  { title: "Crack sealing", body: "Entry points closed off after treatment." },
  { title: "Post-service clean-up", body: "We leave your home as we found it — minus the pests." },
  { title: "Warranty-backed", body: "Free re-treatment if pests return within warranty." },
];

// Demo placeholders — replace with real figures.
export const stats = [
  { value: "1,20,000+", label: "Homes treated" },
  { value: "4.8/5", label: "Average rating" },
  { value: "2,500+", label: "Verified reviews" },
  { value: "18", label: "Cities served" },
];

// Sample reviews for layout only — replace with genuine customer feedback.
export const testimonials = [
  { name: "Customer name", city: "Mumbai", service: "Cockroach Control", text: "Sample review text. Replace with a real quote from a customer about their experience with the cockroach treatment." },
  { name: "Customer name", city: "Pune", service: "Termite Control", text: "Sample review text. Replace with a real quote about the termite treatment, the technician, and the result." },
  { name: "Customer name", city: "Bengaluru", service: "Bedbug Control", text: "Sample review text. Replace with a real quote about the two-visit bedbug treatment." },
];

export const faqs = [
  { q: "Is the treatment safe for children and pets?", a: "Yes. We use low-odour, government-approved formulations and apply them only in cracks and hiding spots. For sprays, we ask that kids and pets stay out of treated rooms for 2–3 hours." },
  { q: "Do I need to leave my home during the service?", a: "For gel treatments, no — you can carry on as usual. For spray, termite or bedbug treatments we recommend stepping out of the treated area for a few hours." },
  { q: "How soon will I see results?", a: "Most pests die off within 3–7 days. Cockroach colonies take up to two weeks to collapse as the bait spreads through the nest." },
  { q: "What if pests come back?", a: "Every service carries a warranty. If you see activity during that period, we'll re-treat at no extra cost." },
  { q: "How is the price calculated?", a: "By pest type, floor area and frequency. Enter your square footage in the booking form for an instant estimate — no hidden charges." },
  { q: "Do I have to empty my kitchen?", a: "Not for gel baiting. For spray treatments, cover open food and move utensils off counters — the technician will tell you exactly what's needed." },
];

export const cities = ["Mumbai", "Pune", "Bengaluru", "Hyderabad", "Chennai", "Delhi", "Gurugram", "Noida", "Kolkata", "Ahmedabad", "Thane", "Navi Mumbai", "Nashik", "Jaipur", "Lucknow", "Indore", "Chandigarh", "Goa"];

export const quiz = [
  "Have you noticed droppings or egg cases in your kitchen?",
  "Do you see pests during the day, not just at night?",
  "Have they spread beyond the kitchen to other rooms?",
];

export const offers = [
  { code: "ZHURR30", title: "30% off your first service", body: "New customers save 30% on any one-time residential treatment.", tag: "Festive" },
  { code: "SHIELD4", title: "Annual Shield plan — 4 visits", body: "Quarterly general pest control at the price of three visits.", tag: "Best value" },
  { code: "PAIR15", title: "Pair & save 15%", body: "Book any two pest treatments together and take 15% off the total.", tag: "Combo" },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "why-cockroaches-keep-coming-back",
    title: "Why cockroaches keep coming back after you spray",
    excerpt: "Supermarket sprays kill what you see. Here's why the colony survives — and what actually ends it.",
    date: "12 Dec 2026",
    readTime: "4 min read",
    category: "Cockroaches",
    body: [
      "If you've ever sprayed a cockroach only to see three more a week later, you're not imagining it. Most aerosol sprays are contact killers: they work on the insect they touch, and only for a short while.",
      "The real problem is the nest. German cockroaches live in tight cracks near warmth and moisture — behind the fridge motor, inside hinges, under the sink. A single egg case can hold up to 40 nymphs, and sprays rarely reach them.",
      "Gel baiting flips the approach. Instead of chasing roaches, you give them food laced with a slow-acting active ingredient. They eat it, return to the nest, and share it. Within one to two weeks, the colony collapses.",
      "Pair baiting with an insect growth regulator and basic hygiene — sealed food, dry sinks overnight, no open bins — and you break the cycle instead of resetting it.",
    ],
  },
  {
    slug: "five-signs-of-termites",
    title: "Five early signs of termites most people miss",
    excerpt: "By the time you see damage, termites have usually been at work for months. Catch them sooner.",
    date: "28 Nov 2026",
    readTime: "5 min read",
    category: "Termites",
    body: [
      "Termites rarely show themselves. They tunnel inside wood and walls, avoiding light and open air. That's why the signs are subtle.",
      "Look for pencil-thin mud tubes on walls, especially near the floor. These are termite highways from soil to food.",
      "Tap door frames and skirting. A hollow, papery sound often means the inside has been eaten away while the paint stays intact.",
      "Piles of tiny translucent wings near windows after rain are left behind by swarmers starting new colonies. Bubbling paint, sticky doors and warped floorboards round out the list.",
      "If you spot any of these, book an inspection before treating anything yourself — disturbing the tubes can push the colony elsewhere in your home.",
    ],
  },
  {
    slug: "monsoon-pest-checklist",
    title: "A monsoon checklist to keep pests outside",
    excerpt: "Rain drives insects indoors. Ten minutes a week keeps most of them out.",
    date: "02 Nov 2026",
    readTime: "3 min read",
    category: "Prevention",
    body: [
      "Wet weather floods outdoor nests and sends ants, roaches and rodents looking for dry shelter — usually your kitchen.",
      "Empty plant saucers, AC drip trays and buckets twice a week to stop mosquitoes breeding.",
      "Seal gaps around pipes and under doors. A rat can fit through a hole the size of a coin.",
      "Keep dry rations in airtight jars, wipe counters before bed, and take out wet waste daily.",
      "If you notice activity despite all this, a quarterly plan keeps a protective barrier in place through the season.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const contact = {
  phone: "1800-000-0000",
  phoneHref: "tel:18000000000",
  email: "hello@zhurrgo.example",
  businessEmail: "business@zhurrgo.example",
};
