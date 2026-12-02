/* ============================================================
   PORTFOLIO CONTENT — edit everything here.
   Text marked with [CHECK] is drafted from your process decks;
   confirm roles, dates and wording before you send it out.
   Gallery sizes: "full" (edge to edge), "half" (two per row),
   "third" (three per row). Add "fit": true for product shots on
   white so they're shown whole instead of cropped.
   ============================================================ */

window.SITE = {
  name: "Katie Williamson",
  title: "Senior Graphic Designer",
  location: "Seattle, WA",
  email: "k8willi@gmail.com",
  linkedin: "https://www.linkedin.com/in/katie-williamson-565b5b132/",
  instagram: "https://www.instagram.com/kmawdesign/",
  resume: "resume.pdf", // replace site/resume.pdf with a newer copy whenever you update it
  headline: ["Packaging, brand", "& illustration", "that p*ps."], // "*" becomes a starburst
  intro:
    "I'm a senior graphic designer with five years of in-house retail experience in signage, packaging and brand systems — partnering across teams to bring campaigns and product launches to life in store.",
  // About copy is from your previous site (katiewdesign.com/about).
  about: [
    "I'm a Seattle-based graphic designer who loves turning ideas into clear, thoughtful visual design.",
    "Graphic design is the ultimate form of visual problem solving, and I love a good puzzle. Strategic brainteasers such as brand systems keep me curious and constantly opening new doors of creativity. I'm passionate about unlocking these systems to create cohesion and consistency while maintaining a strong customer connection and brand narrative. Through design for large brand campaigns, tote bags or product packaging, I solve the puzzle with the strategic system in mind.",
  ],
  facts: [
    ["Current role", "Senior Graphic Designer at Sur la table"],
    ["Education", "BFA in Visual Design, Cornish College of the Arts"],
    ["Currently learning", "Vibe coding, Figma & Procreate"],
    ["Currently loving", "The Eastlake neighborhood in Seattle, watching birds with my cat and linoleum printing"],
  ],
  // "What I do" — wording from your résumé.
  skills: ["Signage design", "Packaging design", "Art direction", "Print production", "Illustration", "Brand systems"],
  tools: ["Illustrator", "Photoshop", "InDesign", "After Effects", "Figma", "Procreate"],
  // From your résumé (Nov 2026).
  experience: [
    ["Senior Graphic Designer", "Sur la table", "Aug 2026 – Present"],
    ["Graphic Designer, Packaging", "Sur la table", "Sep 2022 – Aug 2026"],
    ["Junior Graphic Designer, Signage & Packaging", "Sur la table", "Dec 2021 – Sep 2022"],
    ["Graphic Design Intern", "Yesler B2B Marketing Agency", "May – Aug 2019"],
  ],
  portrait: "img/about-me-b-w-mariana-velasquez-bts-1025-1591e-hires-2.jpg",
  favicon: "img/favicon-k.svg",
};

window.PROJECTS = [
  {
    slug: "mariana-velasquez",
    title: "Mariana Velásquez × Sur la table",
    short: "Mariana Velásquez",
    client: "Sur la table",
    year: "2025–26",
    role: "Lead Designer",
    tags: ["Campaign", "Packaging", "Signage"],
    color: "#2b3fa8",
    cover: "img/mariana-hero-banner-v4.jpg", // flat-lay with the collab lockup, extended so the lockup is centered
    pdfCover: "img/mariana-hero-lockup.jpg", // taller version for the PDF page
    card: "img/mariana-card-lips.jpg", // home-page card: Mariana with the red lip
    cardPosition: "40% 50%",
    coverFull: true,
    summary:
      "For Those Who Set the Table — joyful, creative, confident. A collaboration with chef and cookbook author Mariana Velásquez, from the first concept to launch in stores.",
    challenge:
      "Sur la table partnered with Mariana Velásquez — a Colombian chef, food stylist, cookbook author and lifestyle tastemaker — on a design-forward tabletop collection launching alongside her new cookbook, Revel. The creative objective was to build a mini brand within the Sur la table brand: a distinct point of view, channeling Mariana's worldly, artfully curated style, that still lives seamlessly in our world. It needed to speak to the cooks who see hosting as self-expression — two-thirds of Americans consider hosting at home a form of self-expression and inclusion.",
    approach:
      "The creative platform, For Those Who Set the Table, puts the spotlight on the host: \"To set the table is to open a door. To offer a piece of yourself.\" From there I built a cohesive storytelling ecosystem so every touchpoint felt intentional and unmistakably part of the collaboration — starting with the partnership wordmark, then carrying it across care tags and backstamps, salad plate box packaging, napkin hangtags, stickers and thank-you cards, in-store display and signage, a cookbook mark and the digital media booklet.",
    outcome:
      "A joyful, confident mini brand that brought the collection to life everywhere customers met it — on the shelf, at the table, in the store and in the press.",
    skills: ["Collab Lockup", "Packaging", "Signage", "Digital Media Doc", "Marketing Swag"],
    credits: ["Kerry Franz — Art Direction", "Mariana Velásquez — Collaborator"],
    gallery: [
      { src: "img/mariana-velasquez-mariana-velasquez-bts-1025-1526e-hires.jpg", size: "full" },
      { heading: "Packaging" },
      { src: "img/mariana-box-3d.jpg", size: "half" },
      { src: "img/mariana-napkin.jpg", size: "half" },
      { heading: "Media slick" },
      { src: "img/mariana-velasquez-marianamedia-01.jpg", size: "half", ratio: "2000/1545" },
      { src: "img/mariana-velasquez-marianamedia-03.jpg", size: "half", ratio: "2000/1545" },
      { src: "img/mariana-media-04.jpg", size: "half", ratio: "2000/1545" },
      { src: "img/mariana-media-05.jpg", size: "half", ratio: "2000/1545" },
      { heading: "Marketing assets" },
      { src: "img/mariana-stationery-v3.jpg", size: "full", ratio: "1600/970" }, // stickers + notecards together
      { heading: "Signage" },
      { src: "img/mariana-velasquez-table-2-mariana.jpg", size: "full", fit: true },
      { heading: "Process — unused lockup directions" },
      { src: "img/mariana-velasquez-lockup-exploratoin-4x-asset-1-4x.jpg", size: "third", fit: true, shrink: true },
      { src: "img/mariana-velasquez-lockup-exploratoin-4x-asset-3-4x.jpg", size: "third", fit: true, shrink: true },
      { src: "img/mariana-velasquez-lockup-exploratoin-4x-asset-5-4x.jpg", size: "third", fit: true, shrink: true },
      { heading: "Design team with Mariana" },
      { src: "img/mariana-hero-team.jpg", size: "full", ratio: "2600/1516" }, // design review with Mariana
    ],
  },
  {
    slug: "cocktail-mixers",
    title: "Craft Cocktail Concentrates",
    short: "Cocktail Concentrates",
    client: "Sur la table",
    year: "2024",
    role: "Lead Designer",
    tags: ["Packaging", "Illustration"],
    color: "#1f6b4f",
    cover: "img/cocktail-mixers-8393209-0425-03i-e.jpg",
    summary:
      "Modern Heirloom Elixir — apothecary, premium, natural. A packaging refresh that turned an everyday mixer into something you want to display on your bar cart.",
    challenge:
      "Sur la table's cocktail mixers matched its private-label packaging look but lacked the consumer's perspective on the food category — food products have different design needs than a spatula or a stainless steel pan. So what makes someone want to buy a cocktail mixer, and how do we signal that value while staying true to the Sur la table brand? The goal: align the packaging with Sur la table's sophisticated, intentional, high-quality reputation while meeting what customers look for in a mixer.",
    approach:
      "Customer insights guided the concept: health and wellness are top of mind, mocktails are on the rise, nostalgia drives trends, and people are searching for comfort in daily life. I renamed the line Craft Cocktail Concentrates to reflect its higher concentration and all-natural ingredients. Flavor cues come forward through color and illustration, differentiating each bottle on shelf and creating a sensory experience that lets customers taste the product without opening it. Inspired by luxury liquor labels, gold filigree and a custom die-cut deepen the handcrafted feel.",
    outcome:
      "Each side panel includes instructions for both a perfect cocktail and an equally perfect mocktail — showing that Sur la table values healthier options and the many ways its customers use the product. The system extends to cocktail rimming sugars and salts.",
    skills: ["Concepting", "Presentation Design", "Graphic Design", "Illustration", "Production Design"],
    credits: ["Jin Mi Noren — Art Direction", "Kim Arispe — Creative Direction", "Blanca Martinez — Photography"],
    gallery: [
      { src: "img/cocktail-grapefruit-wide.jpg", size: "full", ratio: "4388/2300" },
      { src: "img/cocktail-mixers-8393209-0425-01i-esq.jpg", size: "half" },
      { src: "img/cocktail-espresso-martini-sq.jpg", size: "half" },
      { heading: "The collection" },
      { src: "img/cocktail-lineup-v2.jpg", size: "full", ratio: "2000/1440" }, // 9 silos, 5 over 4
      { heading: "Cocktail rimmers", sub: true },
      { src: "img/cocktail-mixers-8670697-0624-01i-s-base.jpg", size: "half", fit: true, ratio: "2000/1837", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/cocktail-mixers-8670713-0624-01i-s-base.jpg", size: "half", fit: true, ratio: "2000/1837", style: "--pad: 4%; --pos: 50% 100%;" },
      { heading: "Flat dieline — Blackberry Sage label", sub: true },
      { src: "img/cocktail-dieline-blackberry.jpg", fit: true, ratio: "41/20", col: "1 / span 4", style: "--pad: 2%;" },
      { src: "img/cocktail-blackberry-sage-silo.jpg", fit: true, ratio: "1/1", col: "5 / span 2", style: "--pad: 0;" },
      { heading: "Process — illustration" },
      { src: "img/cocktail-sketch-moscow-mule.jpg", size: "half", center: true, ratio: "1400/1906" },
    ],
  },
  {
    slug: "rubicon-performance",
    title: "Rubicon Performance",
    short: "Rubicon Performance",
    client: "Rubicon Performance (freelance)",
    year: "2026",
    role: "Brand Designer",
    tags: ["Brand Identity"],
    color: "#136b3f",
    cover: "img/rubicon-cover-full.jpg",
    mark: "img/rubicon-mark.png", // spinning brand mark beside the project header
    card: "img/rubicon-card-coach.jpg", // home-page card: coach in the RUBICON tee (apparel page of the style guide)
    cardPosition: "50% 0%", // anchor to the top so the head and chest logo stay in frame
    coverWide: true, // PDF shows the whole panoramic cover instead of cropping it
    // Images used on the PDF page (under the cover photo), in order.
    pdfImages: [
      { src: "img/rubicon-p3.jpg", ratio: "1670/1294" },
      { src: "img/rubicon-p6.jpg", ratio: "1670/1294" },
      // One row: all three shown at their own proportions, same height, nothing cropped.
      { row: [
        { src: "img/rubicon-thumb-consulting.jpg", ratio: 774 / 434 },
        { src: "img/rubicon-insta-pitcher.jpg", ratio: 752 / 918 },
        { src: "img/rubicon-insta-everyrep.jpg", ratio: 752 / 916 },
      ] },
    ],
    coverTone: "dark", // "dark" = white hover star, otherwise black
    summary:
      "Clarity — data-driven and direct. A complete brand identity for a remote, elite training company, from logo system to a style guide that scales across apparel, app, social and web.",
    // Short version — same wording on the website and in the PDF.
    challenge:
      "Rubicon Performance is a fully remote training business for college and professional pitchers, built on training design, motor learning and a computer-vision assessment process. The founders wanted athletes to feel a sense of clarity and direction the first time they saw the brand, and coaches to feel trust and respect for high-level craftsmanship — the way brands like Apple, Stripe Press and Noma do.",
    approach:
      "I led the project end to end through my own six-step process: kickoff, research, three concept directions, three design directions, two rounds of refinement, and final files. Industry research showed that 'data-driven, science-backed, customized, elite' were table stakes every competitor claimed — the opportunity wasn't to be louder, but to be clearer, more human and more thoughtful.",
    outcome:
      "A 21-page brand style guide covering logo rules, color, typography, textures and photography, with applications across app UI, social templates, the website, video title cards and apparel — all anchored by the positioning I developed from the research: world-class training design, rooted in first principles, tailored to the athlete, durable over time.",
    skills: ["Brand Discovery & Research", "Logo Design", "Brand Style Guide", "Art Direction", "Graphic Design"],
    gallery: [
      { src: "img/rubicon-p3.jpg", size: "full", ratio: "1670/1294" },
      { src: "img/rubicon-p6.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-p8.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-p10.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-p12.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-p13.jpg", size: "full", ratio: "1670/1294" },
      { src: "img/rubicon-p15.jpg", size: "full", ratio: "1670/1294" },
      { src: "img/rubicon-p18.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-p19.jpg", size: "half", ratio: "1670/1294" },
      { src: "img/rubicon-usage-v2.jpg", size: "full", ratio: "2400/998" },
      { heading: "Process — logo sketches" },
      { src: "img/rubicon-sketch-1.jpg", size: "half", ratio: "1600/2100" },
      { src: "img/rubicon-sketch-2.jpg", size: "half", ratio: "1600/2100" },
    ],
  },
  {
    slug: "tote-bags",
    title: "Tote Bags",
    short: "Tote Bags",
    client: "Sur la table",
    year: "2025–26",
    role: "Lead Designer",
    tags: ["Illustration", "Brand", "Merch"],
    color: "#1d3f8f",
    cover: "img/tote-cover.jpg",
    card: "img/tote-card-aoc.jpg", // home-page card: Art of Cooking illustration
    coverTone: "light",
    summary:
      "An ongoing series of totes that turn Sur la table fans into walking brand ambassadors — three collectible designs, from a 2025 heritage tote to the 2026 Art of Cooking and Oui, Chef totes.",
    challenge:
      "Totes are one of Sur la table's most visible brand pieces: they're given at events, sold in stores and carried around town long after a purchase. Each one needs to be something people genuinely want to carry — collectible, story-driven and unmistakably Sur la table — while working within a canvas-tote budget and screen-print production.",
    approach:
      "For every tote I start with the story it needs to tell, research the visual references behind it, then explore several illustration or typographic directions before refining one for stakeholder review and print. Each design is built for screen printing on canvas, with a limited palette and bold, graphic shapes that read from across a room.",
    outcome:
      "A growing, collectible series of totes that act as a brand storytelling tool — from a heritage tote carried around the very market it was drawn from, to a seasonal design that reads as art first, to an anniversary gift that speaks cook to cook.",
    gallery: [
      { heading: "2025 — Pike Place Market Heritage", first: true,
        note: "For the Sunset Supper event and the brand's anniversary, capture Sur la table's origin story — founded by a woman in Seattle's Pike Place Market in 1972. I researched archival photos of the original storefront and developed five concepts; the final 70s Storefront illustration pairs a screen-print-style rendering of the shop with 'America's secret ingredient since 1972.'" },
      { src: "img/heritage-tote-bag-9079070-0125-01i-s.jpg", size: "half", fit: true },
      { src: "img/heritage-tote-bag-3x-asset-1-3x.jpg", size: "half" },
      { heading: "Heritage process — unused directions" },
      { src: "img/tote-unused-v2.jpg", size: "full", ratio: "3/1" },
      { heading: "2026 — The Art of Cooking",
        note: "A fresh seasonal tote that feels collectible while staying recognizably Sur la table. I explored loose, hand-inked figures of cooks mid-motion before landing on a bold abstract pattern built from kitchen tools and bowls, in a restrained black, cream and taupe palette, paired with the Sur la table wordmark on the reverse." },
      { src: "img/spring-tote-bag-9960238-0126-s01-edit-sq.jpg", size: "half", fit: true },
      { src: "img/aoc-artwork.jpg", size: "half" },
      { heading: "Art of Cooking process — unused directions" },
      { src: "img/spring-tote-bag-3x-asset-1-3x.jpg", size: "half" },
      { src: "img/spring-tote-bag-3x-asset-3-3x.jpg", size: "half" },
      { heading: "2026 — Oui, Chef",
        note: "An anniversary gift-with-purchase tote that elevates the standard giveaway into a small, knowing gift from one cook to another — practical, chef-forward culinary wisdom delivered in bold, confident typography with a layer of warmth and celebration. It's designed as the start of a collectible series tied to seasonal campaigns." },
      { src: "img/ouichef-product.jpg", size: "half" },
      { src: "img/ouichef-artwork.jpg", size: "half" },
      { src: "img/ouichef-lifestyle.jpg", size: "full", ratio: "2600/1996" },
      { heading: "Oui, Chef process — unused directions" },
      { src: "img/ouichef-unused-16.jpg", size: "third" },
      { src: "img/ouichef-unused-14.jpg", size: "third" },
      { src: "img/ouichef-unused-20.jpg", size: "third" },
    ],
    // PDF page: heritage photo on top, then the Art of Cooking artwork and the Oui, Chef tote.
    pdfImages: [
      { src: "img/aoc-artwork.jpg" },
      { src: "img/ouichef-product.jpg" },
    ],
  },
  {
    slug: "seasonal-packaging",
    title: "Seasonal Packaging",
    short: "Seasonal Packaging",
    client: "Sur la table",
    year: "2025",
    role: "Lead Designer",
    tags: ["Packaging", "Illustration"],
    color: "#a51f2d",
    cover: "img/q3-cover-oak-v3.png", // Q3 Fall Baking oak-leaf pattern
    noCover: true, // cover kept for the PDF only
    card: "img/seasonal-card-medallion.jpg", // home-page card: Q4 medallion close-up (from vector art)
    coverTone: "dark",
    summary:
      "Two seasonal packaging systems for 2025 — Q4's Home for the Holidays and Q3's Season of Abundance — each built on an illustration library I created to cover every private-label product in the season.",
    challenge:
      "Seasonal packaging had been designed one collection at a time — 24 a year, each with its own exploration and partner alignment. Sur la table consolidated that work into four seasonal systems a year: one cohesive, brand-centric look per quarter that scales across every category, from baking mixes and confections to tabletop and entertaining, and speaks to both our traditional, heritage-loving customer and our modern, restrained one.",
    approach:
      "Each season ran through the same four phases: present distinct concepts, refine the winner to prove it scales, apply it to each collection, then hand off templates for production. For every season I started with a look back at the prior year, trend research and tablescape palettes, built a concept, then drew a library of patterns and motifs designed to flex across boxes, jars, hangtags and labels.",
    outcome:
      "Two complete seasonal collections, each with its own illustration library and templates — turning dozens of one-off designs into a repeatable system the team can execute in real time.",
    credits: ["Blake Bakanoff — Creative Direction", "Kerry Franz — Art Direction"],
    gallery: [
      { heading: "Q4 2025 — Home for the Holidays", first: true,
        note: "A holiday system that evokes comfort and togetherness through familiar patterns made for gathering and creating. I explored three directions, from foliage folk art to hand-painted kitchen-tile graphics, then drew the final library: poinsettias, holly sprigs, medallions and border patterns in evergreen and cranberry colorways that work at any scale." },
      { heading: "Q4 illustrations", sub: true },
      { src: "img/q4-illo-garland-v2.jpg", size: "full", ratio: "3000/1400" },
      { src: "img/q4-illo-poinsettia.jpg", size: "half", ratio: "4/3" },
      { src: "img/q4-illo-medallion.jpg", size: "half", ratio: "4/3" },
      { heading: "Q4 packaging", sub: true },
      { src: "img/q4-silo-pancake-mix-base.jpg", size: "third", fit: true, ratio: "1500/1375", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-mug-toppers-base.jpg", size: "third", fit: true, ratio: "1500/1375", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-cocoa-sticks-base.jpg", size: "third", fit: true, ratio: "1500/1375", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-stirrers-base.jpg", size: "half", fit: true, ratio: "1500/1327", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-reindeer-base.jpg", size: "half", fit: true, ratio: "1500/1327", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-cocoa-bombs-base.jpg", size: "half", fit: true, ratio: "1500/974", style: "--pad: 4%; --pos: 50% 100%;" },
      { src: "img/q4-silo-crackers-base.jpg", size: "half", fit: true, ratio: "1500/974", style: "--pad: 4%; --pos: 50% 100%;" },
      { heading: "Q4 process — unused directions" },
      { src: "img/q4-dir-2-v5.jpg", size: "third", ratio: "1450/2580", col: "2 / span 2", style: "translate: -2.5rem 0;" },
      { src: "img/q4-dir-3-v5.jpg", size: "third", ratio: "1450/2580", col: "4 / span 2", style: "translate: 2.5rem 0;" },
      { heading: "Q3 2025 — The Season of Abundance",
        note: "A fall system celebrating the shift to harvest flavors, rich palettes and coziness — covering Halloween, fall entertaining, baking, Thanksgiving foods and the pumpkin-patch cash wrap. I presented five design directions; the third was chosen as the proof of concept and evolved into the final system. I then drew a botanical pattern for each collection, all in one family of reds, oranges, russets and plums, so every product reads as part of the same season." },
      { heading: "Q3 illustrations — one pattern per collection", sub: true },
      { src: "img/q3-pattern-entertaining.jpg", size: "third" },
      { src: "img/q3-pattern-baking.jpg", size: "third" },
      { src: "img/q3-pattern-thanksgiving.jpg", size: "third" },
      { src: "img/q3-pattern-halloween.jpg", size: "half" },
      { src: "img/q3-pattern-pumpkin.jpg", size: "half" },
      { heading: "Q3 packaging", sub: true },
      { src: "img/q3-product-cinnamon-base.jpg", size: "third", fit: true, ratio: "1500/1357", style: "--pad: 0; --pos: 50% 100%;" },
      { src: "img/q3-product-loaf-base.jpg", size: "third", fit: true, ratio: "1500/1357", style: "--pad: 0; --pos: 50% 100%;" },
      { src: "img/q3-product-gravy-base.jpg", size: "third", fit: true, ratio: "1500/1357", style: "--pad: 0; --pos: 50% 100%;" },
      { src: "img/q3-product-turkey-crackers-base.jpg", size: "half", fit: true, ratio: "1500/1354", style: "--pad: 0; --pos: 50% 100%;" },
      { src: "img/q3-product-halloween-cocoa-base.jpg", size: "half", fit: true, ratio: "1500/1354", style: "--pad: 0; --pos: 50% 100%;" },
      { heading: "Q3 process — unused directions" },
      { src: "img/q3-unused-directions-v2.jpg", size: "full", ratio: "1800/820" },
    ],
    // PDF page: Q3 pattern on top, then a finished product from each season.
    pdfImages: [
      { src: "img/q4-silo-reindeer.jpg", fit: true },
      { src: "img/q3-product-cinnamon.jpg", fit: true },
    ],
  },
  {
    slug: "fragrance",
    title: "Candle Collection",
    short: "Candle Collection",
    client: "Sur la table",
    year: "2024–25",
    role: "Lead Designer",
    tags: ["Packaging", "Illustration"],
    color: "#e2622f",
    cover: "img/fragrance-cover-relaunch-003-sq.jpg",
    coverPosition: "center 80%",
    coverStyle: "aspect-ratio: 8 / 5; max-height: none;",
    card: "img/fragrance-card-relaunch-003.jpg",
    cardPosition: "center 92%",
    summary:
      "Signature Scent — luxury, giftable, scent-forward. A premium redesign of Sur la table's candle collection with a dusty vintage palette, delicate illustration and gold foil.",
    challenge:
      "Sur la table's candles had vibrant colors and large etching-style illustrations. The design spoke to a younger, playful, eclectic audience — misaligned with the brand's luxury-leaning, high-taste-level customer. The goal: elevate the collection to a premium design aligned with the modern-day brand. Customer insight shaped the brief: candles are an add-on to a cart, and shoppers want that surprise moment of \"Oh, this would be a perfect gift for ____.\"",
    approach:
      "Early exploration was deliberately maximal — get as many ideas out as possible, then find refinement and restraint. The final concept, Signature Scent, uses a vintage-inspired palette in a simple layout that feels clean but elegant; adding dustiness to the color brings a layer of heritage and emotion a clean, vibrant tone couldn't reach. Delicate illustrations held in gold foil rings signal the emanation of each fragrance. The product-name typography gained an underlined \"and\" for vintage nostalgia — the small details matter most in premium design. Inspired by luxury perfume, the side panel lists top, middle and base notes to show the depth behind each scent.",
    outcome:
      "The refreshed collection launched in stores in summer 2025 and extended into seasonal scents and in-store fixture signage.",
    skills: ["Concepting", "Presentation Design", "Graphic Design", "Illustration", "Production Design"],
    credits: ["Jin Mi Noren — Art Direction", "Kerry Franz — Art Direction", "Pam Brown — Design", "Blanca Martinez — Photography"],
    gallery: [
      { src: "img/fragrance-06-25-03-slt-fragrance-relaunch-single-1.jpg", size: "half" },
      { src: "img/fragrance-instore-customers-sq.jpg", size: "half" },
      { src: "img/fragrance-illustrations-v2.png", size: "full" },
      { heading: "Flat dieline — Blood Orange and Yuzu box", sub: true },
      { src: "img/fragrance-dieline-blood-orange.jpg", fit: true, ratio: "7/5", col: "1 / span 4", style: "--pad: 1.5%;" },
      { src: "img/fragrance-blood-orange-silo-v2.jpg", fit: true, ratio: "15/22", col: "5 / span 2", style: "--pad: 0;" },
      { heading: "Holiday scents" },
      { src: "img/fragrance-holiday-wide.jpg", size: "full", ratio: "3/2" },
      { src: "img/fragrance-holiday-fall-v2.jpg", size: "full", ratio: "3/2" },
      { heading: "Process — thumbnails" },
      { src: "img/fragrance-candleexploration-v2.jpg", size: "full", fit: true },
      { src: "img/fragrance-thumbnail-sketches.jpg", size: "full" },
    ],
  },
  {
    slug: "retail-signage",
    title: "Retail Signage",
    short: "Retail Signage",
    client: "Sur la table",
    year: "2025–26",
    role: "Lead Designer",
    tags: ["Signage Design", "Photo Art Direction"],
    color: "#111111",
    cover: "img/signage-sourdough-class.jpg",
    coverPosition: "center 25%",
    card: "img/signage-photo-art-direction-4x-asset-3-4x.jpg", // home card: flour pouring into the mixing bowl
    pdfCover: "img/signage-photo-art-direction-4x-asset-2-4x.jpg",
    summary:
      "The monthly signage system for Sur la table stores — translating product features, brand campaigns and culinary inspiration into clear, engaging signs.",
    challenge:
      "As part of the in-house creative team, I developed the monthly signage system used in retail stores to support product launches, seasonal merchandising and evergreen brand campaigns. The goal: translate product features, brand campaigns and culinary inspiration into clear, visually engaging signage that enhances the in-store experience.",
    approach:
      "Working closely with visual merchandising, merchants and marketing partners, I art directed photography, created signage layouts and illustrations, and presented concepts to executive and cross-functional teams. Each monthly kit needed 2–5 new photo shoots — for launches like Sur la table Carbon Steel, the Le Creuset Deep Dutch Oven and Mason Cash spring bowls — so I worked alongside an art director and the photo team to curate direction for the studio. Signs come in two styles: infographic signs that explain a product at a glance, and narrative-led signs for moments like Mother's Day and the Staub and Vitamix launches.",
    outcome:
      "I also oversaw print proofing to ensure color fidelity and information accuracy across every printed sign — a consistent system stores roll out month after month.",
    skills: ["Photo Art Direction", "Illustration", "AI Image Generation", "Graphic Design", "Production Design"],
    gallery: [
      { heading: "In store — Spring Easter Baking", sub: true },
      { src: "img/signage-display-easter-baking-cutout.png", fit: true, ratio: "1546/2000", col: "2 / span 2", style: "--pad: 2%;" },
      { src: "img/signage-photo-art-direction-4x-asset-3-4x.jpg", ratio: "1546/2000", col: "4 / span 2" },
      { heading: "In store — Le Creuset Deep Round Dutch Oven", sub: true },
      { src: "img/signage-display-le-creuset-cutout.png", size: "full", fit: true, ratio: "12/5", style: "--pad: 2%;" },
      { src: "img/signage-photo-art-direction-4x-asset-4-4x.jpg", ratio: "1546/2000", col: "2 / span 2" },
      { src: "img/signage-infographic-style-signage-3x-asset-11-3x.jpg", ratio: "1546/2000", col: "4 / span 2" },
      { heading: "In store — Le Creuset Provence", sub: true },
      { src: "img/signage-display-provence-cutout.png", size: "third", fit: true, ratio: "1546/2000", style: "--pad: 2%;" },
      { src: "img/signage-photo-art-direction-4x-asset-6-4x.jpg", size: "third", ratio: "1546/2000" },
      { src: "img/signage-provence-bake-something-beautiful-v2.jpg", size: "third", ratio: "1546/2000" },
      { heading: "In store — Mother's Day Gifts", sub: true },
      { src: "img/signage-display-moms-day-cutout.png", fit: true, ratio: "158/100", col: "1 / span 4", style: "--pad: 2%;" },
      { src: "img/signage-narrative-led-signs-3x-asset-9-3x.jpg", ratio: "1546/2000", col: "5 / span 2" },
      { heading: "In store — Anyday Glass Cookware", sub: true },
      { src: "img/signage-display-anyday-cutout.png", fit: true, ratio: "1546/2000", col: "2 / span 2", style: "--pad: 2%;" },
      { src: "img/signage-infographic-style-signage-3x-asset-12-3x.jpg", ratio: "1546/2000", col: "4 / span 2" },
    ],
  },
  {
    slug: "illustration",
    title: "Personal Work",
    short: "Illustration",
    client: "Personal work",
    year: "Ongoing",
    role: "",
    hideDisciplines: true,
    hideMeta: true, // no Client/Year row
    tags: ["Illustration", "Lettering"],
    color: "#2f6b46",
    lightbox: true, // images open in a zoom viewer
    cover: "img/illo-marker-grandma-v2.jpg", // marker portrait: home card + PDF lead
    cardPosition: "center 8%",
    noCover: true, // no header image on the project page; cover still used for home card + PDF
    pdfImages: [{ src: "img/illo-all-things-end-green.jpg" }, { src: "img/illo-cat-portrait-purple.jpg" }],
    summary: "Lettering and editorial illustration outside of client work.",
    challenge:
      "Personal work is where I experiment with color, lettering and narrative — and it feeds directly back into my client projects.",
    approach:
      "I work across vector illustration, marker, acrylic, linocut and collage — from dimensional lettering like 'All Things End' to character design, gig posters and portraits of the people (and pets) I love.",
    outcome: "",
    gallery: [
      { heading: "Vector illustration", first: true },
      { carousel: ["img/illo-all-things-end-green.jpg", "img/illo-cat-portrait-purple.jpg", "img/illustration-childhoodillo-11x17-pgg-01.jpg", "img/illo-tulip-still-life.jpg", "img/illo-childhood-redgreen.jpg", "img/illo-spam-musubi-sticker.jpg"], label: "Vector illustration" },
      { heading: "Linocut prints" },
      { carousel: ["img/illo-lino-birdhouse-v2.jpg", "img/illo-lino-cat-v2.jpg", "img/illo-lino-dog-v2.jpg", "img/illo-lino-snail-v2.png"], label: "Linocut prints" },
      { heading: "Culinomicon — illustrated cookbook",
        note: "A commissioned cookbook with a hand-painted illustration for every recipe. A few favorites from the 26 dishes." },
      { carousel: ["img/culinomicon-dark-and-stormy.jpg", "img/culinomicon-date-night-risotto.jpg", "img/culinomicon-hummus.jpg", "img/culinomicon-butterfly-pea.jpg", "img/culinomicon-shrimp-cocktail.jpg", "img/culinomicon-jambalaya.jpg", "img/culinomicon-lasagna.jpg", "img/culinomicon-chicken-tagine.jpg", "img/culinomicon-beef-borscht.jpg"], label: "Culinomicon" },
      { heading: "Character design — Twig" },
      { src: "img/illo-twig.jpg", size: "half" },
      { src: "img/illo-twig-detail.jpg", size: "half" },
      { heading: "Marker portraits" },
      { src: "img/illo-marker-portrait-v2.jpg", size: "half", ratio: "1892/2400" },
      { src: "img/illo-marker-grandma-v2.jpg", size: "half", ratio: "1892/2400" },
      { heading: "Posters" },
      { src: "img/illo-poster-deep-sea-diver.jpg", size: "half", ratio: "1855/2400" },
      { src: "img/illo-poster-fire-v2.jpg", size: "half", ratio: "1855/2400" },
      { heading: "Quarantine series" },
      { src: "img/illo-textures-of-quarantine.jpg", size: "third" },
      { src: "img/illo-pass-the-time.jpg", size: "third" },
      { src: "img/illo-what-have-you-eaten.jpg", size: "third" },
      { heading: "Self portrait — collage" },
      { src: "img/illo-eyes-collage.jpg", size: "full", ratio: "2400/1595" },
    ],
  },
];
