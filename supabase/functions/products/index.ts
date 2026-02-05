 import { MongoClient, ObjectId } from "mongodb";
 
 const serve = Deno.serve;
 
 const corsHeaders = {
   'Access-Control-Allow-Origin': '*',
   'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
 };
 
 interface Product {
   _id?: ObjectId;
   id: number;
   image: string;
   title: string;
   creator: string;
   price: number;
   originalPrice?: number;
   category: string;
   techStack: string[];
   rating: number;
   reviews: number;
   fileUrl: string;
   previewUrl: string;
   demoVideoUrl?: string;
   description?: string;
   features?: string[];
 }
 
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
 
 let client: MongoClient | null = null;
 
 async function getMongoClient(): Promise<MongoClient> {
   const uri = Deno.env.get("MONGODB_URI");
   if (!uri) {
     throw new Error("MONGODB_URI is not configured");
   }
   
   if (!client) {
     client = new MongoClient(uri);
     await client.connect();
   }
   return client;
 }
 
 async function getCollection() {
   const mongoClient = await getMongoClient();
   const db = mongoClient.db("codecraft");
   return db.collection<Product>("products");
 }
 
 serve(async (req) => {
   // Handle CORS preflight
   if (req.method === 'OPTIONS') {
     return new Response(null, { headers: corsHeaders });
   }
 
   try {
     const url = new URL(req.url);
     const method = req.method;
 
     // GET - Fetch all products
     if (method === 'GET') {
       const collection = await getCollection();
       const products = await collection.find({}).toArray();
       
       // If no products exist, initialize with defaults
       if (products.length === 0) {
         await collection.insertMany(defaultProducts);
         const initializedProducts = await collection.find({}).toArray();
         return new Response(
           JSON.stringify({ products: initializedProducts.map(p => ({ ...p, _id: undefined })) }),
           { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
         );
       }
       
       return new Response(
         JSON.stringify({ products: products.map(p => ({ ...p, _id: undefined })) }),
         { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
       );
     }
 
     // POST - Add new product
     if (method === 'POST') {
       const body = await req.json();
       const collection = await getCollection();
       
       // Generate new ID
       const maxIdDoc = await collection.find({}).sort({ id: -1 }).limit(1).toArray();
       const newId = maxIdDoc.length > 0 ? maxIdDoc[0].id + 1 : 1;
       
       const newProduct = { ...body, id: newId };
       await collection.insertOne(newProduct);
       
       return new Response(
         JSON.stringify({ success: true, product: newProduct }),
         { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
       );
     }
 
     // PUT - Update product
     if (method === 'PUT') {
       const body = await req.json();
       const { id, ...updates } = body;
       
       if (!id) {
         return new Response(
           JSON.stringify({ error: 'Product ID is required' }),
           { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
         );
       }
       
       const collection = await getCollection();
       await collection.updateOne({ id: Number(id) }, { $set: updates });
       
       return new Response(
         JSON.stringify({ success: true }),
         { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
       );
     }
 
     // DELETE - Delete product
     if (method === 'DELETE') {
       const id = url.searchParams.get('id');
       
       if (!id) {
         return new Response(
           JSON.stringify({ error: 'Product ID is required' }),
           { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
         );
       }
       
       const collection = await getCollection();
       await collection.deleteOne({ id: Number(id) });
       
       return new Response(
         JSON.stringify({ success: true }),
         { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
       );
     }
 
     return new Response(
       JSON.stringify({ error: 'Method not allowed' }),
       { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
     );
 
   } catch (error) {
     console.error('Error:', error);
     const errorMessage = error instanceof Error ? error.message : 'Internal server error';
     return new Response(
       JSON.stringify({ error: errorMessage }),
       { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
     );
   }
 });