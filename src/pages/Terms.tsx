import { Link } from "react-router-dom";
import { FileText, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";

const LAST_UPDATED = "January 15, 2025";

interface Section {
  id: string;
  title: string;
  content: string[];
}

const SECTIONS: Section[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using the Nexfox website  and purchasing any digital products offered on the platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
      "These terms apply to all visitors, users, and customers of Nexfox. We reserve the right to update these terms at any time. Continued use of the platform after changes constitutes acceptance of the updated terms.",
    ],
  },
  {
   id: "products",
title: "2. Products & Licenses",
content: [
  "All templates on Nexfox are digital products. Once you successfully purchase and download a template, you receive full, unrestricted rights to use, modify, redistribute, resell, share, or do anything else you want with it — no limitations.",
  "This includes (but is not limited to): using it for personal projects, client work, commercial products, SaaS apps, reselling as-is or modified, bundling with other items, giving it away for free, or any other purpose.",
  "There are no usage tiers, no non-exclusive clauses restricting resale/redistribution, and no prohibitions on sharing the files. The template is yours to do whatever the fuck you want with after download.",
  "All purchases are final and perpetual: You keep the downloaded version forever, with no expiration. Future updates or new versions are separate products and require new purchases (though we may offer discounts to existing buyers at our discretion).",
  "Note: While we place no restrictions on you, please respect third-party assets (e.g., fonts, images, icons) included in the template — those may have their own licenses from their creators that limit commercial use or redistribution. Check the included license files or documentation for details.",
],
  },
  {
    id: "payment",
    title: "3. Payments & Pricing",
    content: [
      "All prices are listed in Indian Rupees (INR). We accept major debit/credit cards, UPI, and net banking via our payment processor.",
      "Prices are subject to change without notice. The price displayed at the time of your order is the price you will be charged.",
      "Nexfox does not store your payment card details. All payment processing is handled by our PCI-compliant third-party payment gateway.",
      "Applicable GST or other taxes may be added to your order depending on your location.",
    ],
  },
  {
    id: "refunds",
    title: "4. Refund Policy",
    content: [
      "Due to the digital nature of our products, all sales are generally final. However, we offer refunds in the following circumstances:",
      "A critical technical defect makes the template non-functional as described, and we are unable to resolve it within 7 business days of your report.",
      "You were charged twice for the same order due to a payment processing error.",
      "To request a refund, contact us at amanrembersu13@gmail.com within 7 days of purchase with your order ID and a description of the issue. Refunds are not granted for change-of-mind purchases or for templates already substantially downloaded and used.",
    ],
  },
  {
    id: "ip",
    title: "5. Intellectual Property",
    content: [
    "All templates, source code, designs, graphics, and other materials on Nexfox ('Templates') are the intellectual property of Nexfox (or its licensors where applicable) and are protected by copyright and other laws.",
  "Upon successful purchase and download of a Template, you receive full, unrestricted, perpetual rights to use, modify, copy, distribute, resell, sublicense, rebrand, bundle, share, or do anything else with the Template and its contents — with no limitations imposed by Nexfox.",
  "This means you can: claim authorship or ownership of modified versions (including heavily customized or rebranded ones), resell the original or modified Template as your own product, distribute it freely (even for free), incorporate it into commercial projects/SaaS/apps, or any other use — no restrictions from us.",
  "We do not retain any control or enforcement rights over how you use, modify, or redistribute the downloaded Template after purchase. Ownership of the intellectual property in the original Template remains with Nexfox, but your rights granted here are broad and without ongoing obligations or prohibitions from us.",
  "Important exceptions for third-party assets: Some Templates may include fonts, icons, images, or other elements from third parties. These may have their own separate licenses (e.g., free for commercial use but no redistribution, or attribution required). Check the included documentation/license files in the download for details — those restrictions (if any) still apply independently of Nexfox's terms.",
  "Reverse engineering, decompiling, or similar actions on the Template are not prohibited by Nexfox for any purpose, including creating competing or derivative products.",],
  },
  {
    id: "prohibited",
    title: "6. Prohibited Uses",
    content: [
      "You agree not to use Nexfox products or services for any of the following: redistributing or reselling templates as your own marketplace or template store; using templates in projects that promote illegal activities, hate speech, or harmful content; attempting to circumvent technical protection measures; using automated systems to scrape or download content.",
    ],
  },
  {
    id: "disclaimer",
    title: "7. Disclaimer of Warranties",
    content: [
      "Templates are provided 'as is' without warranty of any kind, express or implied. While we make every effort to ensure quality, Nexfox does not guarantee that templates will be error-free or uninterrupted.",
      "We do not warrant that templates will be compatible with all third-party services, libraries, or browser versions not explicitly listed in the template documentation.",
    ],
  },
  {
    id: "liability",
    title: "8. Limitation of Liability",
    content: [
      "To the maximum extent permitted by law, Nexfox shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities.",
      "Our total liability to you for any claim arising from your use of our services shall not exceed the amount you paid for the specific product that is the subject of the claim.",
    ],
  },
  {
    id: "governing",
    title: "9. Governing Law",
    content: [
      "These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes shall be subject to the exclusive jurisdiction of the courts in India.",
    ],
  },
  {
    id: "contact",
    title: "10. Contact",
    content: [
      "If you have any questions about these Terms of Service, please contact us at our Contact page. We aim to respond to all inquiries within 2 business days.",
    ],
  },
];

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container relative text-center max-w-2xl mx-auto">
          <Badge variant="secondary" className="mb-5 px-3 py-1 text-xs">
            <FileText className="w-3 h-3 mr-1 inline" />
            Legal
          </Badge>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-5">
            Terms of <span className="text-primary">Service</span>
          </h1>
          <p className="text-muted-foreground">
            Last updated: {LAST_UPDATED}. Please read these terms carefully before
            purchasing or using any Nexfox product.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20">
        <div className="container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-[240px_1fr] gap-12 items-start">

            {/* Sticky TOC */}
            <aside className="hidden lg:block sticky top-24 bg-card border border-border rounded-2xl p-5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Contents
              </p>
              <nav className="space-y-1">
                {SECTIONS.map(({ id, title }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:bg-primary/5 rounded-lg px-3 py-2 transition-all group"
                  >
                    <ChevronRight className="w-3 h-3 shrink-0 group-hover:text-primary transition-colors" />
                    <span className="truncate">{title}</span>
                  </a>
                ))}
              </nav>
            </aside>

            {/* Sections */}
            <article className="space-y-10">
              {/* TL;DR */}
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">TL;DR:</strong> Buy a template, use it in
                  your project, don&apos;t resell it as a template. All purchases are final unless
                  the product is broken. We own the IP, you own your modifications. Questions?
                  Email us anytime.
                </p>
              </div>

              {SECTIONS.map(({ id, title, content }) => (
                <section key={id} id={id} className="scroll-mt-24">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground pb-3 border-b border-border">
                    {title}
                  </h2>
                  <div className="space-y-3">
                    {content.map((para, i) => (
                      <p key={i} className="text-muted-foreground leading-relaxed text-sm">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>
              ))}

              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Have a question about these terms?
                </p>
                <Link to="/contact" className="text-sm font-medium text-primary hover:underline">
                  Contact us →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold">N</span>
              </div>
              <span className="font-display text-lg font-semibold">Nexfox</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Nexfox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Terms;