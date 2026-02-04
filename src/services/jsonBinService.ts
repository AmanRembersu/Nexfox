import { Product } from "@/contexts/ProductContext";

const JSONBIN_API_URL = "https://api.jsonbin.io/v3";

// Default products to initialize the bin with
const defaultProducts: Product[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    title: "SaaS Dashboard Pro - Admin Template",
    creator: "CodeCraft Studio",
    price: 4999,
    originalPrice: 9999,
    category: "dashboard",
    techStack: ["react", "typescript", "tailwind"],
    rating: 4.8,
    reviews: 156,
    previewUrl: "https://example.com/preview/saas-dashboard",
    fileUrl: "/downloads/saas-dashboard-pro.zip",
    demoVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    features: ["Dark/Light Mode", "Charts & Analytics", "User Management"],
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600",
    title: "Portfolio Starter - Developer Portfolio",
    creator: "Dev Templates",
    price: 2999,
    originalPrice: 5999,
    category: "portfolio",
    techStack: ["react", "tailwind"],
    rating: 4.5,
    reviews: 234,
    previewUrl: "https://example.com/preview/portfolio-starter",
    fileUrl: "/downloads/portfolio-starter.zip",
    demoVideoUrl: "",
    features: ["Responsive Design", "Project Showcase", "Contact Form"],
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    title: "E-Commerce Plus - Online Store Template",
    creator: "ShopCraft",
    price: 7999,
    category: "ecommerce",
    techStack: ["nextjs", "typescript", "tailwind"],
    rating: 4.9,
    reviews: 89,
    previewUrl: "https://example.com/preview/ecommerce-plus",
    fileUrl: "/downloads/ecommerce-plus.zip",
    demoVideoUrl: "",
    features: ["Cart & Checkout", "Product Filters", "Payment Integration"],
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600",
    title: "Blog starter - Clean Blog Template",
    creator: "Content Studio",
    price: 1999,
    originalPrice: 3999,
    category: "blog",
    techStack: ["html", "tailwind"],
    rating: 4.7,
    reviews: 312,
    previewUrl: "https://example.com/preview/blog-starter",
    fileUrl: "/downloads/blog-starter.zip",
    demoVideoUrl: "",
    features: ["SEO Optimized", "Newsletter Integration", "Categories"],
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600",
    title: "Landing Pro - Conversion Focused",
    creator: "Launch Templates",
    price: 3999,
    originalPrice: 7999,
    category: "landing",
    techStack: ["react", "tailwind"],
    rating: 4.6,
    reviews: 178,
    previewUrl: "https://example.com/preview/landing-pro",
    fileUrl: "/downloads/landing-pro.zip",
    demoVideoUrl: "",
    features: ["Hero Sections", "Testimonials", "CTA Components"],
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600",
    title: "SaaS Starter - Product Landing",
    creator: "StartupUI",
    price: 5999,
    category: "saas",
    techStack: ["nextjs", "typescript", "tailwind"],
    rating: 4.4,
    reviews: 167,
    previewUrl: "https://example.com/preview/saas-starter",
    fileUrl: "/downloads/saas-starter.zip",
    demoVideoUrl: "",
    features: ["Pricing Tables", "Feature Grid", "FAQ Section"],
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600",
    title: "Agency Portfolio - Multi-page Template",
    creator: "Creative Dev",
    price: 4499,
    originalPrice: 8999,
    category: "portfolio",
    techStack: ["vue", "tailwind"],
    rating: 4.8,
    reviews: 445,
    previewUrl: "https://example.com/preview/agency-portfolio",
    fileUrl: "/downloads/agency-portfolio.zip",
    demoVideoUrl: "",
    features: ["Team Section", "Case Studies", "Service Pages"],
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600",
    title: "Admin Dashboard - Complete Solution",
    creator: "DashMaster",
    price: 8999,
    category: "dashboard",
    techStack: ["react", "typescript", "tailwind"],
    rating: 4.9,
    reviews: 298,
    previewUrl: "https://example.com/preview/admin-dashboard",
    fileUrl: "/downloads/admin-dashboard.zip",
    demoVideoUrl: "",
    features: ["100+ Components", "Data Tables", "Form Builders"],
  },
];

const getApiKey = () => import.meta.env.VITE_JSONBIN_API_KEY || "";
const getBinId = () => import.meta.env.VITE_JSONBIN_BIN_ID || "";

export const jsonBinService = {
  isConfigured: (): boolean => {
    return Boolean(getApiKey() && getBinId());
  },

  // Fetch all products from JSONBin
  fetchProducts: async (): Promise<Product[]> => {
    const apiKey = getApiKey();
    const binId = getBinId();

    if (!apiKey || !binId) {
      console.warn("JSONBin not configured, using default products");
      return defaultProducts;
    }

    try {
      const response = await fetch(`${JSONBIN_API_URL}/b/${binId}/latest`, {
        headers: {
          "X-Master-Key": apiKey,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }

      const data = await response.json();
      return data.record?.products || defaultProducts;
    } catch (error) {
      console.error("Error fetching from JSONBin:", error);
      return defaultProducts;
    }
  },

  // Save products to JSONBin
  saveProducts: async (products: Product[]): Promise<boolean> => {
    const apiKey = getApiKey();
    const binId = getBinId();

    if (!apiKey || !binId) {
      console.warn("JSONBin not configured, cannot save");
      return false;
    }

    try {
      const response = await fetch(`${JSONBIN_API_URL}/b/${binId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": apiKey,
        },
        body: JSON.stringify({ products }),
      });

      if (!response.ok) {
        throw new Error(`Failed to save: ${response.status}`);
      }

      return true;
    } catch (error) {
      console.error("Error saving to JSONBin:", error);
      return false;
    }
  },

  // Create a new bin (one-time setup)
  createBin: async (): Promise<string | null> => {
    const apiKey = getApiKey();

    if (!apiKey) {
      console.error("API key required to create bin");
      return null;
    }

    try {
      const response = await fetch(`${JSONBIN_API_URL}/b`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": apiKey,
          "X-Bin-Name": "codecraft-templates",
        },
        body: JSON.stringify({ products: defaultProducts }),
      });

      if (!response.ok) {
        throw new Error(`Failed to create bin: ${response.status}`);
      }

      const data = await response.json();
      return data.metadata.id;
    } catch (error) {
      console.error("Error creating JSONBin:", error);
      return null;
    }
  },

  getDefaultProducts: () => defaultProducts,
};
