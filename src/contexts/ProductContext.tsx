import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Product {
  id: number;
  image: string;
  title: string;
  creator: string;
  price: number;
  originalPrice?: number;
  type: "desktop" | "mobile" | "ultrawide" | "dual";
  rating: number;
  reviews: number;
  fileUrl: string;
  description?: string;
  resolution?: string;
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  getProduct: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = "wallcraft_products";

// Default wallpaper products
const defaultProducts: Product[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600",
    title: "Mountain Sunrise - 8K Ultra HD",
    creator: "Nature Collective",
    price: 4.99,
    originalPrice: 9.99,
    type: "desktop",
    rating: 4.8,
    reviews: 156,
    resolution: "7680x4320",
    fileUrl: "/downloads/mountain-sunrise-8k.zip",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    title: "Coastal Dreams - Mobile Pack",
    creator: "Travel Vibes",
    price: 2.99,
    originalPrice: 5.99,
    type: "mobile",
    rating: 4.5,
    reviews: 234,
    resolution: "2160x3840",
    fileUrl: "/downloads/coastal-mobile-pack.zip",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600",
    title: "Misty Forest - Ultrawide 8K",
    creator: "Forest Tales",
    price: 5.99,
    type: "ultrawide",
    rating: 4.9,
    reviews: 89,
    resolution: "7680x2160",
    fileUrl: "/downloads/misty-forest-ultrawide.zip",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=600",
    title: "Alpine Peaks Collection - 10 Walls",
    creator: "Alpine Studio",
    price: 12.99,
    originalPrice: 24.99,
    type: "desktop",
    rating: 4.7,
    reviews: 312,
    resolution: "7680x4320",
    fileUrl: "/downloads/alpine-collection.zip",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600",
    title: "Galaxy & Stars - Dual Monitor Pack",
    creator: "Space Art",
    price: 7.99,
    originalPrice: 14.99,
    type: "dual",
    rating: 4.6,
    reviews: 178,
    resolution: "15360x4320",
    fileUrl: "/downloads/galaxy-dual-monitor.zip",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=600",
    title: "Ocean Waves - Mobile 4K Pack",
    creator: "Sea Lovers",
    price: 2.99,
    type: "mobile",
    rating: 4.4,
    reviews: 167,
    resolution: "2160x3840",
    fileUrl: "/downloads/ocean-mobile.zip",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600",
    title: "Rolling Hills - 8K Desktop",
    creator: "Countryside",
    price: 3.99,
    originalPrice: 7.99,
    type: "desktop",
    rating: 4.8,
    reviews: 445,
    resolution: "7680x4320",
    fileUrl: "/downloads/rolling-hills-8k.zip",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
    title: "Earth from Space - Ultrawide",
    creator: "NASA Collection",
    price: 6.99,
    type: "ultrawide",
    rating: 4.9,
    reviews: 298,
    resolution: "7680x2160",
    fileUrl: "/downloads/earth-space-ultrawide.zip",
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
