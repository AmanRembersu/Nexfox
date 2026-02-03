import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type TemplateCategory = "landing" | "portfolio" | "ecommerce" | "dashboard" | "blog" | "saas";
export type TechStack = "react" | "vue" | "nextjs" | "html" | "tailwind" | "typescript";

export interface Product {
  id: number;
  image: string;
  title: string;
  creator: string;
  price: number;
  originalPrice?: number;
  category: TemplateCategory;
  techStack: TechStack[];
  rating: number;
  reviews: number;
  fileUrl: string;
  previewUrl: string;
  demoVideoUrl?: string;
  description?: string;
  features?: string[];
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  getProduct: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = "codecraft_products";

// Default template products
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

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Validate if it's the new template format
        if (parsed.length > 0 && parsed[0].category) {
          setProducts(parsed);
        } else {
          // Reset to default if old wallpaper format
          setProducts(defaultProducts);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
        }
      } catch {
        setProducts(defaultProducts);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
      }
    } else {
      setProducts(defaultProducts);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProducts));
  };

  const addProduct = (product: Omit<Product, "id">) => {
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    const newProduct = { ...product, id: newId };
    saveProducts([...products, newProduct]);
  };

  const updateProduct = (id: number, updates: Partial<Product>) => {
    const newProducts = products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    saveProducts(newProducts);
  };

  const deleteProduct = (id: number) => {
    saveProducts(products.filter((p) => p.id !== id));
  };

  const getProduct = (id: number) => products.find((p) => p.id === id);

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, getProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
