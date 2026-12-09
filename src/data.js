export const BRAND = {
  name: "Visuark",
  tagline: "We build, design & film brands that get noticed.",
  sub: "Web, app, video, design and growth — crafted as one clean story.",
  phone: "+91 86199 49455",
  phone2: "+91 78785 39633",
  phoneHref: "tel:+918619949455",
  whatsapp: "https://wa.me/918619949455?text=Hi%20Visuark%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  email: "contact@visuark.com",
  emailHref: "mailto:contact@visuark.com",
  instagram: "https://instagram.com/visuark.io",
  instagramHandle: "@visuark.io",
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Clients", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  { icon: "film", title: "Shoot & Film", desc: "Model shoots, professional videography and cinematography that feel premium and real.", tags: ["Model shoot", "Videography", "Cinematography"] },
  { icon: "scissors", title: "Video Editing", desc: "Reels, ads and brand films cut with rhythm, clarity and a strong hook.", tags: ["Reels", "Ad films", "Brand stories"] },
  { icon: "code", title: "Web Development", desc: "Fast, clean websites that look sharp and turn visitors into enquiries.", tags: ["Websites", "Landing pages", "Web tech"] },
  { icon: "smartphone", title: "App Development", desc: "Simple, reliable apps built around how your customers actually use them.", tags: ["Mobile apps", "Product UI", "MVPs"] },
  { icon: "palette", title: "Graphic Design", desc: "Brand visuals and social creatives that stay consistent and stand out.", tags: ["Brand identity", "Social posts", "Creatives"] },
  { icon: "trending", title: "Growth", desc: "SMM, Google Business Profile and SEO that bring the right people to you.", tags: ["SMM", "GMB", "SEO"] },
];

export const TEAM = [
  { name: "Neeraj Kumhar", role: "Founder", initials: "NK", note: "Leads creative direction and the craft behind every Visuark project." },
  { name: "Sunil Sharma", role: "CEO", initials: "SS", note: "Drives strategy, client partnerships and growth." },
];

export const CLIENT_LOGOS = [
  { name: "And Offset", src: "/logos/and-offset-logo.png" },
  { name: "Chitrasparsh", src: "/logos/chitrasparsh-logo.png" },
  { name: "CRC Global", src: "/logos/crc-global-logo.png" },
  { name: "Graphic Line", src: "/logos/graphic-line-logo.png" },
  { name: "Hudda Digital", src: "/logos/hudda-digital-logo.png" },
  { name: "MK Enterprises", src: "/logos/mk-enterprises-logo.png" },
  { name: "Monster Detailing", src: "/logos/monster-detailing-logo.png" },
  { name: "Nirdesham Media", src: "/logos/nirdesham-media-logo.png" },
  { name: "Rajbaan", src: "/logos/rajbaan-logo.png" },
  { name: "Satlaa", src: "/logos/satlaa-logo.png" },
  { name: "VR Aqua", src: "/logos/vr-aqua-logo.png" },
];

// Brand-wise work. NOTE: assets are representative of Visuark's work (from our portfolio)
// until per-brand asset mapping is provided. "kind" drives the slide rendering.
export const WORK = [
  {
    brand: "Monster Detailing",
    industry: "Automotive",
    summary: "High-energy car visuals built to show the detail and the shine.",
    workDone: ["Videography", "Reel edit", "Social content"],
    filter: "Video",
    slides: [
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/car-edits/car-edits-01-preview.mp4", poster: "/work/car-edits-01-poster.jpg", label: "Detail reel" },
      { kind: "image", src: "/work/car-edits-01-poster.jpg", label: "Cinematic frame" },
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/car-edits/car-edits-02-preview.mp4", poster: "/work/car-edits-01-poster.jpg", label: "Showcase cut" },
      { kind: "image", src: "/work/recent-work-02-poster.jpg", label: "Brand visual" },
    ],
  },
  {
    brand: "Rajbaan",
    industry: "Hospitality & Travel",
    summary: "A visual story for a stay experience — warm, inviting, and shareable.",
    workDone: ["Cinematography", "Video edit", "Promo content"],
    filter: "Video",
    slides: [
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/promotional-edits/promotional-edits-01-preview.mp4", poster: "/work/promotional-edits-01-poster.jpg", label: "Promo film" },
      { kind: "image", src: "/work/jaisalmer-tour-01-poster.jpg", label: "Stay visual" },
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/recent-work/recent-work-01-preview.mp4", poster: "/work/recent-work-01-poster.jpg", label: "Story reel" },
      { kind: "image", src: "/work/promotional-edits-01-poster.jpg", label: "Property frame" },
    ],
  },
  {
    brand: "Nirdesham Media",
    industry: "Media & Production",
    summary: "Production support and sharp edits for content that holds attention.",
    workDone: ["Production", "Video editing", "Social reels"],
    filter: "Video",
    slides: [
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/industrial-production/industrial-production-01-preview.mp4", poster: "/work/industrial-production-01-poster.jpg", label: "Production cut" },
      { kind: "image", src: "/work/industrial-production-01-poster.jpg", label: "On-set frame" },
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/recent-work/recent-work-02-preview.mp4", poster: "/work/recent-work-02-poster.jpg", label: "Feature edit" },
      { kind: "image", src: "/work/recent-work-02-poster.jpg", label: "Wide frame" },
    ],
  },
  {
    brand: "Hudda Digital",
    industry: "Digital & Influencer",
    summary: "Creator-led content and social edits designed to stop the scroll.",
    workDone: ["Influencer shoot", "Reels", "SMM creatives"],
    filter: "Social",
    slides: [
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/influencer-edits/influencer-edits-01-preview.mp4", poster: "/work/influencer-edits-01-poster.jpg", label: "Creator reel" },
      { kind: "image", src: "/work/influencer-edits-01-poster.jpg", label: "Social frame" },
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/event-edits/event-edits-01-preview.mp4", poster: "/work/event-edits-01-poster.jpg", label: "Event reel" },
      { kind: "image", src: "/work/event-edits-01-poster.jpg", label: "Campaign visual" },
    ],
  },
  {
    brand: "VR Aqua",
    industry: "Product & Brand",
    summary: "Clean product visuals and web presence that make the brand easy to trust.",
    workDone: ["Product shoot", "Brand design", "Web presence"],
    filter: "Web",
    slides: [
      { kind: "image", src: "/work/product-edits-01-poster.jpg", label: "Product visual" },
      { kind: "web", src: "https://website-portfolio-iota-umber.vercel.app/", poster: "/work/recent-work-01-poster.jpg", label: "Web project" },
      { kind: "image", src: "/work/promotional-edits-01-poster.jpg", label: "Brand creative" },
      { kind: "image", src: "/work/recent-work-02-poster.jpg", label: "Campaign frame" },
    ],
  },
  {
    brand: "Satlaa",
    industry: "Lifestyle & Brand",
    summary: "A mix of film, design and social content shaped into one brand voice.",
    workDone: ["Brand film", "Graphic design", "Social content"],
    filter: "Design",
    slides: [
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/recent-work/recent-work-01-preview.mp4", poster: "/work/recent-work-01-poster.jpg", label: "Brand film" },
      { kind: "image", src: "/work/event-edits-01-poster.jpg", label: "Design visual" },
      { kind: "image", src: "/work/influencer-edits-01-poster.jpg", label: "Social creative" },
      { kind: "video", src: "https://video-portfolio-puce.vercel.app/assets/videos/promotional-edits/promotional-edits-01-preview.mp4", poster: "/work/promotional-edits-01-poster.jpg", label: "Promo cut" },
    ],
  },
];

export const TESTIMONIALS = [
  { quote: "Visuark understood our brand fast and delivered visuals that actually felt like us. Clean, on time, and easy to work with.", name: "Client Partner", company: "Hospitality brand", avatar: "H" },
  { quote: "The reels and shoot quality gave our page a real lift. The team knew exactly what would work on social.", name: "Brand Owner", company: "Consumer brand", avatar: "B" },
  { quote: "From the website to the creatives, everything looked consistent and premium. One team for it all made it simple.", name: "Business Owner", company: "Local business", avatar: "L" },
];
