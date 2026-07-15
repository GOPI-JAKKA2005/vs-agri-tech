export const logo = "/assets/vs-agritech-logo.png";

export const company = {
  name: "VS AGRI TECH Pvt. Ltd.",
  tagline: "I Plow | Plant | Harvest",
  overview:
    "VS AGRI TECH Pvt. Ltd. partners with farmers and agri retailers through reliable crop protection, crop nutrition, seeds, growth promoters, and modern advisory solutions.",
  mission:
    "To improve farm productivity with trusted agriculture inputs, practical field guidance, and technology-led support for every stage of cultivation.",
  vision:
    "To become a dependable agriculture solutions company known for healthier crops, better yields, and long-term farmer prosperity.",
  address: "VS AGRI TECH Pvt. Ltd., India",
  phone: "+91 98765 43210",
  email: "info@vsagritech.com",
  mapQuery: "VS AGRI TECH Pvt. Ltd. India",
  whatsappNumber: "919876543210",
  instagramUrl: "https://www.instagram.com/vsagritech/"
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Crop Solutions", href: "/crop-solutions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Contact", href: "/contact" }
];

export const categories = [
  "Agriculture Medicines",
  "Pesticides",
  "Herbicides",
  "Fungicides",
  "Fertilizers",
  "Seeds",
  "Growth Promoters"
];

export const productImages = {
  pesticides:
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80",
  herbicides:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  fungicides:
    "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=900&q=80",
  fertilizers:
    "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=900&q=80",
  seeds:
    "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=80",
  growth:
    "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=900&q=80"
};

export const products = [
  {
    id: "agri-shield",
    name: "Agri Shield Plus",
    category: "Pesticides",
    description: "Broad-spectrum crop protection support for chewing and sucking pests in major field crops.",
    benefits: "Fast knockdown, longer crop coverage, compatible with integrated pest management programs.",
    dosage: "Use as recommended by a qualified agronomist based on crop, pest stage, and local regulation.",
    imageUrl: productImages.pesticides,
    status: "active"
  },
  {
    id: "weed-clear",
    name: "Weed Clear Max",
    category: "Herbicides",
    description: "Selective weed management option for cleaner fields and better crop establishment.",
    benefits: "Supports early crop vigor, reduces weed competition, and improves input efficiency.",
    dosage: "Follow label guidance and local crop-stage recommendations.",
    imageUrl: productImages.herbicides,
    status: "active"
  },
  {
    id: "fungi-care",
    name: "Fungi Care Gold",
    category: "Fungicides",
    description: "Preventive and curative disease management support for leaf spot, blight, and mildew pressure.",
    benefits: "Improves plant health, protects foliage, and supports grain or fruit quality.",
    dosage: "Apply under expert advice after disease identification.",
    imageUrl: productImages.fungicides,
    status: "active"
  },
  {
    id: "nutri-grow",
    name: "Nutri Grow NPK",
    category: "Fertilizers",
    description: "Balanced nutrient blend for vegetative growth, root development, and yield formation.",
    benefits: "Enhances nutrient uptake, supports uniform crop growth, and reduces deficiency risk.",
    dosage: "Use according to soil test, crop stage, and irrigation method.",
    imageUrl: productImages.fertilizers,
    status: "active"
  },
  {
    id: "seed-prime",
    name: "Seed Prime Series",
    category: "Seeds",
    description: "High-quality seed options selected for germination, field adaptability, and yield potential.",
    benefits: "Uniform stand, strong seedling vigor, and stable performance across recommended zones.",
    dosage: "Use certified seed rate recommendations for the selected crop.",
    imageUrl: productImages.seeds,
    status: "active"
  },
  {
    id: "root-bloom",
    name: "Root Bloom Booster",
    category: "Growth Promoters",
    description: "Growth support formulation for root initiation, flowering, fruit set, and stress recovery.",
    benefits: "Improves root activity, crop resilience, and quality-focused yield response.",
    dosage: "Apply as advised for crop stage and field condition.",
    imageUrl: productImages.growth,
    status: "active"
  }
];

export const services = [
  {
    title: "Crop Protection",
    description: "Field-tested programs for pest, disease, and weed pressure across seasonal crops.",
    icon: "shield"
  },
  {
    title: "Crop Nutrition",
    description: "Balanced nutrient plans supported by soil health, crop stage, and yield goals.",
    icon: "leaf"
  },
  {
    title: "Farm Advisory",
    description: "Practical guidance for input selection, spray timing, and field problem diagnosis.",
    icon: "users"
  },
  {
    title: "Modern Agriculture Solutions",
    description: "Technology-aware solutions for efficient cultivation and better decision-making.",
    icon: "cpu"
  }
];

export const testimonials = [
  {
    quote:
      "The crop advisory helped us choose the right nutrition schedule and protect the crop before damage spread.",
    name: "Ramesh Patel",
    role: "Progressive Farmer"
  },
  {
    quote:
      "VS AGRI TECH products are easy for our customers to understand, and the field support builds confidence.",
    name: "Kiran Agro Center",
    role: "Agri Retail Partner"
  },
  {
    quote:
      "Their team focuses on real farm conditions, not just product sales. That makes the guidance useful.",
    name: "Anita Sharma",
    role: "Vegetable Grower"
  }
];

export const cropSolutions = [
  {
    title: "Pest Control",
    description:
      "Scouting-led pest identification, threshold-based action, and crop-safe spray planning for effective protection.",
    imageUrl:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Disease Management",
    description:
      "Preventive and curative programs for fungal and bacterial disease pressure, aligned to weather and crop stage.",
    imageUrl:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Soil Health",
    description:
      "Soil test interpretation, organic matter improvement, and balanced nutrient plans for sustainable productivity.",
    imageUrl:
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Crop Nutrition",
    description:
      "Macro and micro nutrient guidance for crop vigor, flowering, fruiting, grain filling, and quality.",
    imageUrl:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Yield Improvement",
    description:
      "Integrated input schedules and field monitoring that support higher marketable yield with responsible usage.",
    imageUrl:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
  }
];

export const gallery = [
  {
    id: "field-demo",
    title: "Field Demonstration",
    category: "Farm Demonstrations",
    imageUrl:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "product-training",
    title: "Product Training",
    category: "Agriculture Events",
    imageUrl:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "crop-visit",
    title: "Crop Visit",
    category: "Farm Demonstrations",
    imageUrl:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "seed-display",
    title: "Seed Display",
    category: "Product Images",
    imageUrl:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "nutrition-program",
    title: "Nutrition Program",
    category: "Product Images",
    imageUrl:
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "farmer-meet",
    title: "Farmer Meet",
    category: "Agriculture Events",
    imageUrl:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
  }
];

export const videos = [
  {
    id: "spray-safety",
    title: "Safe Spray Practices",
    description: "Training content for safe handling, calibration, and responsible crop protection usage.",
    videoUrl: "",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "nutrition-planning",
    title: "Crop Nutrition Planning",
    description: "A practical overview of crop-stage nutrient decisions for healthier plants.",
    videoUrl: "",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "farmer-success",
    title: "Farmer Success Story",
    description: "A field story format ready for Cloudinary or YouTube video URLs from the admin portal.",
    videoUrl: "",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80"
  }
];

export const announcements = [
  {
    id: "season-ready",
    title: "Kharif Season Crop Advisory",
    description: "Plan seed, nutrition, and crop protection inputs early for better seasonal readiness.",
    publishDate: "2026-06-01"
  },
  {
    id: "farmer-training",
    title: "Farmer Training Program",
    description: "Upcoming field training sessions will focus on pest monitoring and spray safety.",
    publishDate: "2026-06-18"
  }
];

export const values = [
  "Farmer-first guidance",
  "Responsible input usage",
  "Quality and consistency",
  "Field-backed innovation",
  "Long-term agri partnerships"
];

export const team = [
  {
    name: "Agronomy Team",
    role: "Crop Advisory",
    imageUrl:
      "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Product Team",
    role: "Quality and Portfolio",
    imageUrl:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Field Support",
    role: "Farmer Engagement",
    imageUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
  }
];
