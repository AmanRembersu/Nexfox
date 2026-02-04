import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { jsonBinService } from "@/services/jsonBinService";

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
  addProduct: (product: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: number, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  getProduct: (id: number) => Product | undefined;
  isLoading: boolean;
  isConfigured: boolean;
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const data = await jsonBinService.fetchProducts();
      setProducts(data);
      setIsConfigured(jsonBinService.isConfigured());
    } catch (error) {
      console.error("Failed to load products:", error);
      setProducts(jsonBinService.getDefaultProducts());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const saveProducts = async (newProducts: Product[]) => {
    setProducts(newProducts);
    if (jsonBinService.isConfigured()) {
      await jsonBinService.saveProducts(newProducts);
    }
  };

  const addProduct = async (product: Omit<Product, "id">) => {
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    const newProduct = { ...product, id: newId } as Product;
    await saveProducts([...products, newProduct]);
  };

  const updateProduct = async (id: number, updates: Partial<Product>) => {
    const newProducts = products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    await saveProducts(newProducts);
  };

  const deleteProduct = async (id: number) => {
    await saveProducts(products.filter((p) => p.id !== id));
  };

  const getProduct = (id: number) => products.find((p) => p.id === id);

  const refreshProducts = async () => {
    await loadProducts();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getProduct,
        isLoading,
        isConfigured,
        refreshProducts,
      }}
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
