import { Product } from "@/types";

export const products: Product[] = [
  {
    id: 1,
    name: "Nordic Lounge Chair",
    price: 849,
    category: "Chairs",
    description: "Elegant Scandinavian-inspired lounge chair with solid oak frame and premium wool upholstery. Perfect for reading corners and living rooms.",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop",
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    colors: ["#2D2D2D", "#8B7355", "#C4B5A0", "#E8DDD3"]
  },
  {
    id: 2,
    name: "Minimalist Oak Desk",
    price: 1299,
    category: "Desks",
    description: "Clean-lined desk crafted from sustainably sourced white oak. Features hidden cable management and a soft-close drawer.",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=600&fit=crop",
    rating: 4.9,
    reviews: 89,
    badge: "New",
    colors: ["#D4A574", "#8B6914", "#2D2D2D"]
  },
  {
    id: 3,
    name: "Cloud Sectional Sofa",
    price: 2499,
    category: "Sofas",
    description: "Ultra-deep modular sectional with feather-blend cushions. Configurable to fit any living space with removable slipcovers.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
    rating: 4.7,
    reviews: 203,
    colors: ["#E8DDD3", "#9CA3AF", "#2D2D2D", "#6B7280"]
  },
  {
    id: 4,
    name: "Walnut Dining Table",
    price: 1899,
    category: "Tables",
    description: "Stunning live-edge walnut dining table with matte black steel legs. Seats 6 comfortably. Each piece is unique.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop",
    rating: 4.9,
    reviews: 67,
    badge: "Limited",
    colors: ["#5C4033", "#8B6914"]
  },
  {
    id: 5,
    name: "Ceramic Table Lamp",
    price: 189,
    category: "Lighting",
    description: "Hand-thrown ceramic table lamp with linen shade. Warm, ambient glow perfect for bedside tables or console styling.",
    image: "https://whiteteak.com/media/catalog/product/t/l/tl70-10001_2_.jpg",
    rating: 4.6,
    reviews: 156,
    colors: ["#F5F5DC", "#2D2D2D", "#8B7355"]
  },
  {
    id: 6,
    name: "Floating Shelf Set",
    price: 249,
    category: "Storage",
    description: "Set of 3 floating shelves in solid ash wood. Invisible mounting hardware included. Perfect for displaying books and art.",
    image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=600&h=600&fit=crop",
    rating: 4.5,
    reviews: 98,
    colors: ["#D4A574", "#2D2D2D", "#FFFFFF"]
  },
  {
    id: 7,
    name: "Velvet Accent Chair",
    price: 599,
    category: "Chairs",
    description: "Luxurious velvet accent chair with brass-tipped legs. A statement piece that adds warmth and sophistication to any room.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=600&fit=crop",
    rating: 4.7,
    reviews: 142,
    badge: "Popular",
    colors: ["#4A6741", "#8B4513", "#2D2D2D", "#D4A574"]
  },
  {
    id: 8,
    name: "Rattan Bookshelf",
    price: 749,
    category: "Storage",
    description: "Handwoven rattan and solid mango wood bookshelf. Five spacious shelves with a beautiful organic texture.",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=600&fit=crop",
    rating: 4.4,
    reviews: 73,
    colors: ["#D4A574", "#C4B5A0"]
  },
  {
    id: 9,
    name: "Marble Coffee Table",
    price: 999,
    category: "Tables",
    description: "Italian Carrara marble top with brushed brass base. The centerpiece your living room has been waiting for.",
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&h=600&fit=crop",
    rating: 4.8,
    reviews: 91,
    badge: "Premium",
    colors: ["#FFFFFF", "#2D2D2D"]
  },
  {
    id: 10,
    name: "Linen Platform Bed",
    price: 1599,
    category: "Beds",
    description: "Low-profile platform bed with padded linen headboard. Japanese-inspired minimalism meets Western comfort.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop",
    rating: 4.9,
    reviews: 187,
    badge: "Top Rated",
    colors: ["#E8DDD3", "#9CA3AF", "#2D2D2D"]
  },
  {
    id: 11,
    name: "Pendant Light Cluster",
    price: 449,
    category: "Lighting",
    description: "Set of 3 hand-blown glass pendant lights at staggered heights. Creates a stunning visual centerpiece over dining tables.",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=600&fit=crop",
    rating: 4.6,
    reviews: 64,
    colors: ["#FFD700", "#C0C0C0", "#2D2D2D"]
  },
  {
    id: 12,
    name: "Modular Storage Cabinet",
    price: 1099,
    category: "Storage",
    description: "Customizable modular cabinet system in solid birch. Mix open and closed compartments. Expandable with additional units.",
    image: "https://rnb.scene7.com/is/image/roomandboard/ESP_banner_hudson_custom_21e?size=2400,2400&scl=1",
    rating: 4.5,
    reviews: 55,
    badge: "Modular",
    colors: ["#FFFFFF", "#D4A574", "#2D2D2D"]
  }
];

export const categories = ["All", "Chairs", "Sofas", "Tables", "Desks", "Beds", "Lighting", "Storage"];
