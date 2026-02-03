import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Package,
  Layout,
  Briefcase,
  ShoppingBag,
  LayoutDashboard,
  FileText,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useAdmin } from "@/contexts/AdminContext";
import { useProducts, Product, TemplateCategory, TechStack } from "@/contexts/ProductContext";
import { toast } from "@/hooks/use-toast";

const categoryIcons = {
  landing: Rocket,
  portfolio: Briefcase,
  ecommerce: ShoppingBag,
  dashboard: LayoutDashboard,
  blog: FileText,
  saas: Layout,
};

const categoryColors = {
  landing: "bg-purple-500/10 text-purple-500",
  portfolio: "bg-blue-500/10 text-blue-500",
  ecommerce: "bg-green-500/10 text-green-500",
  dashboard: "bg-orange-500/10 text-orange-500",
  blog: "bg-pink-500/10 text-pink-500",
  saas: "bg-cyan-500/10 text-cyan-500",
};

const techStackOptions: TechStack[] = ["react", "vue", "nextjs", "html", "tailwind", "typescript"];

interface ProductFormData {
  title: string;
  creator: string;
  price: string;
  originalPrice: string;
  category: TemplateCategory;
  techStack: TechStack[];
  image: string;
  fileUrl: string;
  previewUrl: string;
  demoVideoUrl: string;
  description: string;
  rating: string;
  reviews: string;
}

const initialFormData: ProductFormData = {
  title: "",
  creator: "",
  price: "",
  originalPrice: "",
  category: "landing",
  techStack: ["react", "tailwind"],
  image: "",
  fileUrl: "",
  previewUrl: "",
  demoVideoUrl: "",
  description: "",
  rating: "4.5",
  reviews: "0",
};

const Admin = () => {
  const { isAdmin, logout } = useAdmin();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);

  // Redirect if not admin
  if (!isAdmin) {
    navigate("/admin/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
    navigate("/");
  };

  const openAddDialog = () => {
    setEditingProduct(null);
    setFormData(initialFormData);
    setIsDialogOpen(true);
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      creator: product.creator,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || "",
      category: product.category,
      techStack: product.techStack,
      image: product.image,
      fileUrl: product.fileUrl,
      previewUrl: product.previewUrl,
      demoVideoUrl: product.demoVideoUrl || "",
      description: product.description || "",
      rating: product.rating.toString(),
      reviews: product.reviews.toString(),
    });
    setIsDialogOpen(true);
  };

  const handleTechStackChange = (tech: TechStack, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      techStack: checked
        ? [...prev.techStack, tech]
        : prev.techStack.filter((t) => t !== tech),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productData = {
      title: formData.title,
      creator: formData.creator,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice
        ? parseFloat(formData.originalPrice)
        : undefined,
      category: formData.category,
      techStack: formData.techStack,
      image: formData.image,
      fileUrl: formData.fileUrl,
      previewUrl: formData.previewUrl,
      demoVideoUrl: formData.demoVideoUrl || undefined,
      description: formData.description,
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews),
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast({
        title: "Template Updated",
        description: `${formData.title} has been updated successfully.`,
      });
    } else {
      addProduct(productData);
      toast({
        title: "Template Added",
        description: `${formData.title} has been added to the shop.`,
      });
    }

    setIsDialogOpen(false);
    setFormData(initialFormData);
    setEditingProduct(null);
  };

  const handleDelete = (product: Product) => {
    deleteProduct(product.id);
    toast({
      title: "Template Deleted",
      description: `${product.title} has been removed from the shop.`,
    });
  };

  const stats = {
    total: products.length,
    landing: products.filter((p) => p.category === "landing").length,
    portfolio: products.filter((p) => p.category === "portfolio").length,
    ecommerce: products.filter((p) => p.category === "ecommerce").length,
    dashboard: products.filter((p) => p.category === "dashboard").length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">
                C
              </span>
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold">
                CodeCraft Admin
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your templates
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate("/")}>
              View Site
            </Button>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Templates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">{stats.total}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Landing Pages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">{stats.landing}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Portfolios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">{stats.portfolio}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                E-commerce
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">{stats.ecommerce}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Dashboards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <LayoutDashboard className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">{stats.dashboard}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Templates</CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openAddDialog}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Template
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? "Edit Template" : "Add New Template"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        placeholder="SaaS Dashboard Pro"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="creator">Creator</Label>
                      <Input
                        id="creator"
                        value={formData.creator}
                        onChange={(e) =>
                          setFormData({ ...formData, creator: e.target.value })
                        }
                        placeholder="Your name or studio"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value: TemplateCategory) =>
                          setFormData({ ...formData, category: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="landing">Landing Page</SelectItem>
                          <SelectItem value="portfolio">Portfolio</SelectItem>
                          <SelectItem value="ecommerce">E-commerce</SelectItem>
                          <SelectItem value="dashboard">Dashboard</SelectItem>
                          <SelectItem value="blog">Blog</SelectItem>
                          <SelectItem value="saas">SaaS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Label>Tech Stack</Label>
                      <div className="flex flex-wrap gap-3 mt-2">
                        {techStackOptions.map((tech) => (
                          <div key={tech} className="flex items-center space-x-2">
                            <Checkbox
                              id={tech}
                              checked={formData.techStack.includes(tech)}
                              onCheckedChange={(checked) =>
                                handleTechStackChange(tech, checked as boolean)
                              }
                            />
                            <label
                              htmlFor={tech}
                              className="text-sm font-medium capitalize cursor-pointer"
                            >
                              {tech}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        placeholder="49.99"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="originalPrice">
                        Original Price (₹) - Optional
                      </Label>
                      <Input
                        id="originalPrice"
                        type="number"
                        step="0.01"
                        value={formData.originalPrice}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            originalPrice: e.target.value,
                          })
                        }
                        placeholder="99.99"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="image">Preview Image URL</Label>
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) =>
                          setFormData({ ...formData, image: e.target.value })
                        }
                        placeholder="https://... or /images/template-preview.jpg"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="previewUrl">Live Preview URL</Label>
                      <Input
                        id="previewUrl"
                        value={formData.previewUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, previewUrl: e.target.value })
                        }
                        placeholder="https://demo.example.com/template"
                        required
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Link to live demo where users can preview the template
                      </p>
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="fileUrl">
                        Source Code ZIP URL (from public folder)
                      </Label>
                      <Input
                        id="fileUrl"
                        value={formData.fileUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, fileUrl: e.target.value })
                        }
                        placeholder="/downloads/template-source.zip"
                        required
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Place ZIP files in public/downloads/ folder and reference
                        them as /downloads/filename.zip
                      </p>
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="demoVideoUrl">
                        YouTube Demo Video URL (Optional)
                      </Label>
                      <Input
                        id="demoVideoUrl"
                        value={formData.demoVideoUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, demoVideoUrl: e.target.value })
                        }
                        placeholder="https://www.youtube.com/watch?v=..."
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Link to a YouTube video demonstrating the template
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="rating">Rating (1-5)</Label>
                      <Input
                        id="rating"
                        type="number"
                        step="0.1"
                        min="1"
                        max="5"
                        value={formData.rating}
                        onChange={(e) =>
                          setFormData({ ...formData, rating: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="reviews">Number of Reviews</Label>
                      <Input
                        id="reviews"
                        type="number"
                        value={formData.reviews}
                        onChange={(e) =>
                          setFormData({ ...formData, reviews: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="description">Description (Optional)</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        placeholder="Describe the template features, what's included, etc."
                        rows={3}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      {editingProduct ? "Update Template" : "Add Template"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Template</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Tech Stack</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => {
                  const CategoryIcon = categoryIcons[product.category];
                  return (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="font-medium line-clamp-1">
                              {product.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              by {product.creator}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={categoryColors[product.category]}
                        >
                          <CategoryIcon className="w-3 h-3 mr-1" />
                          {product.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap">
                          {product.techStack.slice(0, 2).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {product.techStack.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{product.techStack.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <span className="font-medium">₹{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              ₹{product.originalPrice}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        ⭐ {product.rating} ({product.reviews})
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => openEditDialog(product)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="icon">
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Template</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{product.title}"?
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(product)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Admin;
