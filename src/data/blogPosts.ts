import inspection from "@/assets/service-inspection.jpg";
import maintenance from "@/assets/service-maintenance.jpg";
import metal from "@/assets/service-metal.jpg";
import replacement from "@/assets/service-replacement.jpg";
import emergency from "@/assets/service-emergency.jpg";
import cool from "@/assets/service-cool.jpg";
import eco from "@/assets/service-eco.jpg";
import tile from "@/assets/service-tile.jpg";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  content: { heading?: string; body: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "10-signs-roof-needs-inspection",
    title: "10 Signs Your Roof Needs an Inspection — Right Now",
    excerpt: "Learn the warning signs that mean it's time to call a professional roofer before small problems become major repairs.",
    image: inspection,
    date: "Apr 15, 2026",
    author: "Premier Team",
    category: "Inspections",
    readTime: "6 min read",
    content: [
      { body: "Your roof is your home's first line of defense — and it works hard, every single day. Most homeowners only think about their roof when something goes wrong, but the truth is that small problems caught early can save you thousands of dollars in repairs down the road." },
      { heading: "1. Missing or Curling Shingles", body: "Walk around your home and look up. If you see shingles that are cracked, curled at the edges, or missing entirely, your roof is telling you it needs help. This is one of the most visible signs that your shingles have reached the end of their life cycle." },
      { heading: "2. Granules in the Gutters", body: "Asphalt shingles shed granules as they age. If you're cleaning your gutters and notice piles of black sand-like material, your shingles are deteriorating and may need replacement soon." },
      { heading: "3. Sagging Rooflines", body: "A roof should be straight and level. If you notice any sagging, dipping, or wave patterns in the roofline, this typically points to structural damage from prolonged moisture exposure." },
      { heading: "4. Water Stains on Ceilings", body: "Yellow, brown, or copper-colored stains on interior ceilings or walls are a clear warning sign of a leak. Even if the stain is small, the underlying damage could be substantial." },
      { heading: "5. Daylight in the Attic", body: "Head into your attic during the day. If you can see sunlight peeking through the roof boards, water and pests can get in too." },
      { heading: "6. Roof Age Over 20 Years", body: "Most asphalt shingle roofs last 20–25 years. If yours is approaching that age, schedule an inspection — even if everything looks fine from the ground." },
      { heading: "7. Damaged Flashing", body: "Flashing seals the joints around chimneys, vents, and skylights. When it cracks or rusts, water finds its way in fast." },
      { heading: "8. Moss or Algae Growth", body: "While moss may look charming, it traps moisture against your shingles and accelerates deterioration. Black streaks usually indicate algae." },
      { heading: "9. Higher Energy Bills", body: "A failing roof loses insulation efficiency. If your heating and cooling bills are climbing without explanation, your roof may be the culprit." },
      { heading: "10. After Major Storms", body: "Even if your roof looks intact after high winds or hail, hidden damage is common. Always book a free inspection after significant weather events." },
      { heading: "Schedule a Free Inspection Today", body: "Premier Roofing Solutions offers free, no-obligation roof inspections across Southern California. Our certified inspectors will give you an honest assessment and a clear plan — no pressure, no upsells." },
    ],
  },
  {
    slug: "roof-replacement-cost-guide-2026",
    title: "Roof Replacement Cost Guide: What Homeowners Should Expect in 2026",
    excerpt: "A complete breakdown of roof replacement costs in Southern California by material, square footage, and labor.",
    image: replacement,
    date: "Apr 8, 2026",
    author: "Premier Team",
    category: "Replacement",
    readTime: "8 min read",
    content: [
      { body: "Roof replacement is one of the largest home investments you'll ever make. In 2026, costs in Southern California vary widely based on materials, home size, and roof complexity." },
      { heading: "Average Costs by Material", body: "Asphalt shingles run $4–$7 per square foot installed. Tile roofing ranges from $10–$18. Metal roofing typically costs $9–$16, and premium materials like slate can exceed $20 per square foot." },
      { heading: "What Drives the Price", body: "The major cost factors are roof size, pitch, accessibility, tear-off requirements, decking condition, and the material you choose. Multi-story homes and steep roofs cost more due to safety equipment and labor time." },
      { heading: "Hidden Costs to Watch", body: "Underlayment, ice and water shield, drip edge, ventilation upgrades, and permit fees can add 10–20% to base estimates. Always ask for a fully itemized quote." },
      { heading: "Financing Options", body: "Premier Roofing Solutions offers 0% APR financing for qualified homeowners, making it possible to upgrade your roof without draining savings." },
    ],
  },
  {
    slug: "metal-vs-asphalt-roofing",
    title: "Metal vs. Asphalt: Which Roof is Right for Your California Home?",
    excerpt: "Compare cost, lifespan, energy efficiency, and curb appeal to choose the perfect roofing material.",
    image: metal,
    date: "Mar 28, 2026",
    author: "Premier Team",
    category: "Materials",
    readTime: "7 min read",
    content: [
      { body: "Choosing between metal and asphalt is one of the biggest decisions in any roof replacement. Each has distinct advantages for California's unique climate." },
      { heading: "Lifespan", body: "Metal roofs last 50–70 years. Asphalt shingles average 20–25 years. Over a 50-year period, metal pays for itself many times over." },
      { heading: "Energy Efficiency", body: "Metal reflects solar heat and can reduce cooling costs by up to 25%. Many systems qualify for Title 24 cool-roof rebates in California." },
      { heading: "Initial Cost", body: "Asphalt is cheaper upfront — usually half the price of metal. But factor in replacement cycles and metal often wins long-term." },
      { heading: "Aesthetics", body: "Modern metal comes in standing seam, stone-coated, and shingle-look styles. There's a metal option for every architectural style." },
    ],
  },
  {
    slug: "storm-roof-leak-emergency",
    title: "What to Do When Your Roof Starts Leaking in a Storm",
    excerpt: "A step-by-step emergency guide to minimize damage and get help fast when severe weather strikes.",
    image: emergency,
    date: "Mar 20, 2026",
    author: "Premier Team",
    category: "Emergency",
    readTime: "5 min read",
    content: [
      { body: "When water starts coming through your ceiling during a storm, every minute counts. Here's exactly what to do." },
      { heading: "Step 1 — Contain the Water", body: "Place buckets, towels, and tarps under the leak. If water is pooling on the ceiling, poke a small hole at the lowest point with a screwdriver to drain it into a bucket. This prevents widespread ceiling collapse." },
      { heading: "Step 2 — Move Valuables", body: "Relocate furniture, electronics, and important documents away from the affected area." },
      { heading: "Step 3 — Document Everything", body: "Photograph and video the damage for your insurance claim." },
      { heading: "Step 4 — Call a 24/7 Roofer", body: "Premier Roofing Solutions offers around-the-clock emergency response. We'll tarp your roof and stop further damage immediately." },
    ],
  },
  {
    slug: "cool-roofs-energy-savings",
    title: "How Cool Roofs Can Slash Your Energy Bills by 40%",
    excerpt: "Discover how reflective roofing systems and Title 24 compliance save you money every summer.",
    image: cool,
    date: "Mar 12, 2026",
    author: "Premier Team",
    category: "Energy",
    readTime: "6 min read",
    content: [
      { body: "California summers are brutal — and your roof absorbs most of that heat. Cool roofing changes the equation completely." },
      { heading: "How Cool Roofs Work", body: "Cool roofs use highly reflective coatings, light colors, and special materials to bounce sunlight back into the atmosphere instead of absorbing it. The result: roof surface temperatures up to 50°F cooler." },
      { heading: "Real Savings", body: "Most homeowners see 20–40% reductions in summer cooling costs. Over 10 years, those savings add up to thousands of dollars." },
      { heading: "Title 24 Compliance", body: "California's Title 24 energy code requires cool roof products on most new and re-roofed homes. We handle compliance paperwork for every project." },
    ],
  },
  {
    slug: "roof-maintenance-checklist",
    title: "The Complete Roof Maintenance Checklist Every Homeowner Needs",
    excerpt: "Seasonal maintenance tasks that extend your roof's life and protect your warranty.",
    image: maintenance,
    date: "Mar 4, 2026",
    author: "Premier Team",
    category: "Maintenance",
    readTime: "5 min read",
    content: [
      { body: "A few hours of maintenance each year can add a decade to your roof's life. Here's the complete homeowner checklist." },
      { heading: "Twice a Year", body: "Inspect shingles, flashing, and sealant. Clean gutters and downspouts thoroughly. Trim overhanging branches." },
      { heading: "After Every Storm", body: "Walk the perimeter looking for fallen shingles, debris, and any visible damage." },
      { heading: "Annually", body: "Schedule a professional inspection. Even the best DIY check misses things only experienced roofers spot." },
    ],
  },
  {
    slug: "eco-friendly-roofing-options",
    title: "Going Green: Eco-Friendly Roofing Options for 2026",
    excerpt: "From living roofs to recycled shingles — sustainable choices that make a real difference.",
    image: eco,
    date: "Feb 22, 2026",
    author: "Premier Team",
    category: "Eco",
    readTime: "6 min read",
    content: [
      { body: "Sustainable roofing isn't a niche anymore — it's mainstream. Here are the top eco-friendly options for Southern California homes." },
      { heading: "Recycled Shingles", body: "Made from post-consumer plastics, rubber, and wood fiber. They look like premium slate but are 100% recyclable at end of life." },
      { heading: "Solar Roofing", body: "Integrated solar shingles produce clean energy and look like a normal roof. Federal tax credits cover 30% of installation costs." },
      { heading: "Living Roofs", body: "Vegetation-covered roofs improve insulation, reduce stormwater runoff, and create habitat. Best for flat or low-slope commercial roofs." },
    ],
  },
  {
    slug: "spanish-tile-roof-care",
    title: "Spanish Tile Roofs: Maintenance and Repair Tips",
    excerpt: "How to keep your beautiful tile roof looking great and performing flawlessly for decades.",
    image: tile,
    date: "Feb 14, 2026",
    author: "Premier Team",
    category: "Materials",
    readTime: "5 min read",
    content: [
      { body: "Spanish tile roofs are iconic throughout Southern California — and with proper care, they can last 75+ years." },
      { heading: "Inspect Annually", body: "Look for cracked, broken, or slipped tiles. Replace immediately to prevent water intrusion into the underlayment." },
      { heading: "Underlayment Matters", body: "The tile is only the visible layer — the underlayment beneath is what actually waterproofs your roof. It typically needs replacement every 25–30 years." },
      { heading: "Walk Carefully", body: "Tiles crack easily under foot. Always hire a professional for inspections and repairs." },
    ],
  },
];

export const getPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const getRelatedPosts = (slug: string, limit = 3) =>
  blogPosts.filter((p) => p.slug !== slug).slice(0, limit);
