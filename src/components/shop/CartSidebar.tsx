import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart, CartItem } from "@/contexts/CartContext";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { useProducts } from "@/contexts/ProductContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const downloadFile = async (url: string, filename: string) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("File not found");
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
    return true;
  } catch (error) {
    console.error("Download failed:", error);
    return false;
  }
};

const CartSidebar = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();
  const { getProduct } = useProducts();

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const downloadPurchasedItems = async (purchasedItems: CartItem[]) => {
    toast({
      title: "Downloading your templates...",
      description: `Starting download of ${purchasedItems.length} template(s).`,
    });

    let successCount = 0;
    for (const item of purchasedItems) {
      const product = getProduct(item.id);
      if (product?.fileUrl) {
        const filename = product.fileUrl.split("/").pop() || `${item.title}.file`;
        const success = await downloadFile(product.fileUrl, filename);
        if (success) successCount++;
      }
    }

    if (successCount > 0) {
      toast({
        title: "Downloads Complete!",
        description: `Successfully downloaded ${successCount} item(s).`,
      });
    } else {
      toast({
        title: "Download Notice",
        description: "Some files may not be available. Please contact support.",
        variant: "destructive",
      });
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checkout.",
        variant: "destructive",
      });
      return;
    }

    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      toast({
        title: "Payment Error",
        description: "Failed to load payment gateway. Please try again.",
        variant: "destructive",
      });
      return;
    }

    const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID || "";
    
    if (!razorpayKeyId) {
      toast({
        title: "Configuration Error",
        description: "Razorpay is not configured. Please contact support.",
        variant: "destructive",
      });
      return;
    }

    // Store items to download after payment
    const itemsToDownload = [...items];

    const options = {
      key: razorpayKeyId,
      amount: Math.round(totalPrice * 100), // Amount in paise
      currency: "INR",
      name: "CodeCraft",
      description: `Purchase of ${totalItems} template(s)`,
      image: "/favicon.ico",
      handler: async function (response: any) {
        toast({
          title: "Payment Successful!",
          description: `Payment ID: ${response.razorpay_payment_id}`,
        });
        
        // Clear cart first
        clearCart();
        setIsCartOpen(false);
        
        // Then download purchased items
        await downloadPurchasedItems(itemsToDownload);
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      notes: {
        items: items.map((i) => i.title).join(", "),
      },
      theme: {
        color: "#C4704A",
      },
      modal: {
        ondismiss: function () {
          toast({
            title: "Payment Cancelled",
            description: "You cancelled the payment process.",
          });
        },
      },
    };

    try {
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast({
        title: "Payment Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Cart ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Add some templates to get started!
            </p>
            <Button onClick={() => setIsCartOpen(false)}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-secondary/50 rounded-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      by {item.creator}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-primary">
                        ₹{item.price}
                      </span>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-6 text-center text-sm">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-destructive hover:text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">₹{totalPrice.toFixed(2)}</span>
              </div>

              <Button
                className="w-full rounded-full"
                size="lg"
                onClick={handleCheckout}
              >
                Checkout with Razorpay
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Secure payment powered by Razorpay • Source code downloads after payment
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSidebar;
