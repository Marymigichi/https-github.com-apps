export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  description: string;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: "cement", name: "Cement & Concrete", icon: "🏗️", color: "#2563EB" },
  { id: "steel", name: "Steel & Reinforcement", icon: "🔩", color: "#1D4ED8" },
  { id: "bricks", name: "Bricks & Blocks", icon: "🧱", color: "#7C3AED" },
  { id: "roofing", name: "Roofing Materials", icon: "🏠", color: "#059669" },
  { id: "timber", name: "Timber & Wood", icon: "🪵", color: "#92400E" },
  { id: "paint", name: "Paint & Finishes", icon: "🎨", color: "#EC4899" },
  { id: "electrical", name: "Electrical", icon: "💡", color: "#F59E0B" },
  { id: "plumbing", name: "Plumbing", icon: "🚿", color: "#06B6D4" },
  { id: "hardware", name: "Hardware & Tools", icon: "🔧", color: "#64748B" },
  { id: "insulation", name: "Insulation & Waterproofing", icon: "🛡️", color: "#10B981" },
];

export const products: Product[] = [
  // Cement & Concrete
  { id: "cement-1", name: "Portland Cement 50kg", category: "cement", price: 650, unit: "bag", image: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300", description: "High-quality Portland cement for all construction needs", inStock: true },
  { id: "cement-2", name: "Ready Mix Concrete", category: "cement", price: 12000, unit: "cubic meter", image: "https://images.unsplash.com/photo-1590479773265-7464e5d48118?w=300", description: "Factory-mixed concrete delivered to site", inStock: true },
  { id: "cement-3", name: "Concrete Blocks 6 inch", category: "cement", price: 45, unit: "piece", image: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=300", description: "Solid concrete blocks for walls", inStock: true },
  { id: "cement-4", name: "River Sand", category: "cement", price: 2500, unit: "ton", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300", description: "Clean river sand for construction", inStock: true },
  { id: "cement-5", name: "Ballast", category: "cement", price: 1800, unit: "ton", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "Coarse aggregate for concrete", inStock: true },
  
  // Steel & Reinforcement
  { id: "steel-1", name: "Reinforcement Bar 8mm", category: "steel", price: 850, unit: "piece", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300", description: "12m length deformed bar", inStock: true },
  { id: "steel-2", name: "Reinforcement Bar 12mm", category: "steel", price: 1450, unit: "piece", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300", description: "12m length deformed bar", inStock: true },
  { id: "steel-3", name: "Reinforcement Bar 16mm", category: "steel", price: 2500, unit: "piece", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300", description: "12m length deformed bar", inStock: true },
  { id: "steel-4", name: "Binding Wire", category: "steel", price: 300, unit: "kg", image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=300", description: "Soft black annealed wire", inStock: true },
  { id: "steel-5", name: "Steel Mesh 4\"", category: "steel", price: 2800, unit: "sheet", image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=300", description: "Welded wire mesh for slab", inStock: true },
  
  // Bricks & Blocks
  { id: "brick-1", name: "Clay Bricks", category: "bricks", price: 18, unit: "piece", image: "https://images.unsplash.com/photo-1587582423116-ec07293f0395?w=300", description: "Burnt clay bricks", inStock: true },
  { id: "brick-2", name: "Concrete Blocks 4 inch", category: "bricks", price: 35, unit: "piece", image: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=300", description: "Hollow concrete blocks", inStock: true },
  { id: "brick-3", name: "Pavers", category: "bricks", price: 80, unit: "piece", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "Interlocking pavers", inStock: true },
  
  // Roofing Materials
  { id: "roof-1", name: "Corrugated Iron Sheet 28g", category: "roofing", price: 850, unit: "piece", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "2.4m corrugated sheet", inStock: true },
  { id: "roof-2", name: "Corrugated Iron Sheet 30g", category: "roofing", price: 720, unit: "piece", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "2.4m corrugated sheet", inStock: true },
  { id: "roof-3", name: "Box Profiled Sheet", category: "roofing", price: 1200, unit: "piece", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300", description: "Modern box profile roofing", inStock: true },
  { id: "roof-4", name: "Ridge Cap", category: "roofing", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300", description: "Ridge cap for roofing", inStock: true },
  { id: "roof-5", name: "Gutters 4 inch", category: "roofing", price: 650, unit: "piece", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300", description: "PVC gutter section", inStock: true },
  { id: "roof-6", name: "Downpipe 3 inch", category: "roofing", price: 550, unit: "piece", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300", description: "PVC downpipe 3m", inStock: true },
  { id: "roof-7", name: "Roof Tiles (Concrete)", category: "roofing", price: 120, unit: "piece", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300", description: "Concrete roof tiles", inStock: true },
  { id: "roof-8", name: "Polycarbonate Sheet", category: "roofing", price: 2800, unit: "piece", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300", description: "Clear polycarbonate 2.4m", inStock: true },
  
  // Timber & Wood
  { id: "timber-1", name: "Pine 2x6", category: "timber", price: 1200, unit: "piece", image: "https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=300", description: "3m length pine board", inStock: true },
  { id: "timber-2", name: "Pine 1x12", category: "timber", price: 950, unit: "piece", image: "https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=300", description: "3m length pine board", inStock: true },
  { id: "timber-3", name: "Plywood 18mm", category: "timber", price: 4500, unit: "sheet", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "8x4 plywood sheet", inStock: true },
  { id: "timber-4", name: "MDF 18mm", category: "timber", price: 3200, unit: "sheet", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "8x4 MDF sheet", inStock: true },
  { id: "timber-5", name: "Formwork Timber", category: "timber", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=300", description: "2x6x3m formwork", inStock: true },
  
  // Paint & Finishes
  { id: "paint-1", name: "Interior Emulsion 20L", category: "paint", price: 2800, unit: "bucket", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300", description: "Quality interior paint", inStock: true },
  { id: "paint-2", name: "Exterior Emulsion 20L", category: "paint", price: 3500, unit: "bucket", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300", description: "Weatherproof exterior paint", inStock: true },
  { id: "paint-3", name: "Primer 10L", category: "paint", price: 1500, unit: "bucket", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300", description: "Undercoat primer", inStock: true },
  { id: "paint-4", name: "Varnish 5L", category: "paint", price: 1800, unit: "liter", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300", description: "Clear wood varnish", inStock: true },
  
  // Electrical
  { id: "elec-1", name: "House Wire 2.5mm", category: "electrical", price: 1200, unit: "roll", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "100m copper wire", inStock: true },
  { id: "elec-2", name: "House Wire 4mm", category: "electrical", price: 1800, unit: "roll", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "100m copper wire", inStock: true },
  { id: "elec-3", name: "Switch Socket", category: "electrical", price: 350, unit: "piece", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "Modern switch socket", inStock: true },
  { id: "elec-4", name: "LED Bulb", category: "electrical", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300", description: "9W LED bulb", inStock: true },
  { id: "elec-5", name: "Conduit 20mm", category: "electrical", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", description: "3m PVC conduit", inStock: true },
  
  // Plumbing
  { id: "plumb-1", name: "PVC Pipe 110mm", category: "plumbing", price: 850, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "3m sewer pipe", inStock: true },
  { id: "plumb-2", name: "PVC Pipe 50mm", category: "plumbing", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "3m waste pipe", inStock: true },
  { id: "plumb-3", name: "Water Tank 1000L", category: "plumbing", price: 8500, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Plastic water tank", inStock: true },
  { id: "plumb-4", name: "Shower Set", category: "plumbing", price: 2800, unit: "set", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Complete shower unit", inStock: true },
  { id: "plumb-5", name: "Toilet Suite", category: "plumbing", price: 12000, unit: "set", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Modern toilet with cistern", inStock: true },
  
  // Hardware & Tools
  { id: "hard-1", name: "Nails 3 inch", category: "hardware", price: 350, unit: "kg", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Construction nails", inStock: true },
  { id: "hard-2", name: "Screws Assorted", category: "hardware", price: 400, unit: "pack", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Mixed screws pack", inStock: true },
  { id: "hard-3", name: "Hammer", category: "hardware", price: 650, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Claw hammer", inStock: true },
  { id: "hard-4", name: "Safety Helmet", category: "hardware", price: 450, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Construction helmet", inStock: true },
  { id: "hard-5", name: "Safety Vest", category: "hardware", price: 350, unit: "piece", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "High-visibility vest", inStock: true },
  { id: "hard-6", name: "Gloves", category: "hardware", price: 250, unit: "pair", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300", description: "Work gloves", inStock: true },
  
  // Insulation & Waterproofing
  { id: "insul-1", name: "Insulation Board", category: "insulation", price: 1200, unit: "sheet", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300", description: "4x8 insulation board", inStock: true },
  { id: "insul-2", name: "DPC Sheet", category: "insulation", price: 2800, unit: "roll", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300", description: "Damp proof course", inStock: true },
  { id: "insul-3", name: "Waterproofing Membrane", category: "insulation", price: 4500, unit: "roll", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300", description: "Liquid waterproofing", inStock: true },
];

export const services = [
  {
    id: "residential",
    title: "Residential Construction",
    description: "Build your dream home with our expert team",
    icon: "🏠",
    features: ["House Building", "Renovation", "Extensions", "Kitchen & Bath"],
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description: "Professional construction for businesses",
    office: ["Office Buildings", "Shops", "Warehouses", "Showrooms"],
    icon: "🏢",
    features: ["Office Buildings", "Shops", "Warehouses", "Showrooms"],
  },
  {
    id: "big-projects",
    title: "Big Projects",
    description: "Large-scale construction for major developments",
    icon: "🏗️",
    features: ["Hotels & Lodges", "Apartments", "Hospitals", "Schools"],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "Road construction and civil works",
    icon: "🛣️",
    features: ["Road Construction", "Bridges", "Drainage Systems", "Parking Lots"],
  },
  {
    id: "swimming-pools",
    title: "Swimming Pools",
    description: "Design and construction of luxury pools",
    icon: "🏊",
    features: ["Residential Pools", "Commercial Pools", "Pool Maintenance", "Water Features"],
  },
  {
    id: "roofing-services",
    title: "Roofing Services",
    description: "Professional roofing installation and repair",
    icon: "🏠",
    features: ["Roof Installation", "Roof Repair", "Guttering", "Roof Inspections"],
  },
];

export const companyInfo = {
  name: "Jomwami Contractors",
  email: "jomwami@yahoo.com",
  phone: "0707063929",
  whatsapp: "0707063929",
  tiktok: "jomwami contractors",
  tiktokUrl: "https://tiktok.com/@jomwamicontractors",
  since: 2019,
  address: "Kenya",
};
