import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Product {
  id: number;
  image: string;
  title: string;
  creator: string;
  price: number;
  originalPrice?: number;
  type: "image" | "pdf" | "audiobook" | "ebook";
  rating: number;
  reviews: number;
  fileUrl: string; // URL to the downloadable file in public folder
  description?: string;
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  getProduct: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = "pincraft_products";

// Default products (migrated from mockData)
const defaultProducts: Product[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600",
    title: "Premium Mountain Photography Collection - 50 High Resolution Images",
    creator: "Nature Collective",
    price: 29.99,
    originalPrice: 49.99,
    type: "image",
    rating: 4.8,
    reviews: 156,
    fileUrl: "/downloads/mountain-collection.zip",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
    title: "Digital Marketing Mastery: Complete Guide to Online Success",
    creator: "Business Academy",
    price: 19.99,
    originalPrice: 39.99,
    type: "ebook",
    rating: 4.5,
    reviews: 234,
    fileUrl: "/downloads/digital-marketing-guide.pdf",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600",
    title: "Mindfulness Meditation: 30 Days of Guided Sessions",
    creator: "Zen Studios",
    price: 14.99,
    type: "audiobook",
    rating: 4.9,
    reviews: 89,
    fileUrl: "/downloads/mindfulness-meditation.mp3",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600",
    title: "Professional Resume Templates - 25 Modern Designs",
    creator: "Career Boost",
    price: 12.99,
    originalPrice: 24.99,
    type: "pdf",
    rating: 4.7,
    reviews: 312,
    fileUrl: "/downloads/resume-templates.pdf",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    title: "Coastal Photography Bundle - 100 Ocean & Beach Photos",
    creator: "Travel Vibes",
    price: 39.99,
    originalPrice: 59.99,
    type: "image",
    rating: 4.6,
    reviews: 78,
    fileUrl: "/downloads/coastal-bundle.zip",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
    title: "The Art of Storytelling: Writing Fiction That Captivates",
    creator: "Literary Press",
    price: 24.99,
    type: "ebook",
    rating: 4.4,
    reviews: 167,
    fileUrl: "/downloads/art-of-storytelling.epub",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
    title: "Classical Piano Masterpieces - 50 Tracks Collection",
    creator: "Harmony Audio",
    price: 9.99,
    originalPrice: 19.99,
    type: "audiobook",
    rating: 4.8,
    reviews: 445,
    fileUrl: "/downloads/classical-piano.zip",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",
    title: "Business Plan Templates - Startup to Enterprise",
    creator: "Entrepreneur Hub",
    price: 34.99,
    type: "pdf",
    rating: 4.3,
    reviews: 98,
    fileUrl: "/downloads/business-templates.pdf",
  },
];

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setProducts(JSON.parse(stored));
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
