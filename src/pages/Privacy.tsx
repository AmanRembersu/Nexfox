import { Link } from "react-router-dom";
import { Shield, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";

const LAST_UPDATED = "February 18, 2026";

interface Section {
  id: string;
  title: string;
  content: string[];
}

const SECTIONS: Section[] = [
  {
    id: "overview",
    title: "1. Overview",
    content: [
      "Nexfox ('we', 'us', 'our') is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.",
      "By using our services, you consent to the data practices described in this policy. If you do not agree, please discontinue use of our website.",
    ],
  },
  {
    id: "collection",
    title: "2. Information We Collect",
    content: [
      "Account & Purchase Data: When you make a purchase, we collect your name, email address, billing address, and payment information. Payment card details are processed and stored by our third-party payment processor — we never see or store raw card numbers.",
      "Contact Form Data: When you submit our contact form, we collect your name, email, phone number (if provided), subject, and message content. This is stored in our database to facilitate a response.",
    ],
  },
  {
    id: "use",
    title: "3. How We Use Your Information",
    content: [
      "To process and fulfil your orders, including delivering purchased digital products and sending order confirmations.",
      "To respond to your enquiries and support requests submitted via the contact form.",
      "To send transactional emails related to your purchase (receipts, download links, update notifications). We do not send marketing emails unless you explicitly opt in.",
      "To improve our website and product offerings through anonymous usage analytics.",
      "To detect and prevent fraud, abuse, and security incidents.",
      "To comply with legal obligations and enforce our Terms of Service.",
    ],
  },
  {
    id: "sharing",
    title: "4. Information Sharing",
    content: [
      "We do not sell, trade, or rent your personal information to third parties. We may share your data only in the following circumstances:",
      "Service Providers: We share data with trusted third-party vendors who assist in operating our website and processing payments (e.g., our payment gateway, email delivery service, cloud hosting provider). These parties are contractually obligated to keep your information confidential.",
      "Legal Compliance: We may disclose information if required by law, court order, or governmental authority.",
      "Business Transfers: In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you via email or a prominent notice on our website.",
    ],
  },
  {
    id: "storage",
    title: "5. Data Storage & Security",
    content: [
      "Your data is stored on secure servers hosted in compliance with industry standards. Contact form submissions are directly emailed to the person in charge of handling them .",
      "We implement technical and organisational measures to protect your data, including HTTPS encryption for all data in transit, access controls limiting who can view customer data, and regular security reviews.",
      "No method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.",
      "We retain your purchase and account data for as long as necessary to provide services and comply with legal obligations — typically 5 years for financial records.",
    ],
  },
  {
    id: "cookies",
    title: "6. Cookies & Tracking",
    content: [
      "Essential Cookies: Required for the website to function, such as maintaining your session and shopping cart. These cannot be disabled.",
      "Analytics Cookies: We use anonymous analytics tools to understand how visitors use our site. No personally identifiable information is included in these reports.",
      "You can control cookie preferences through your browser settings. Disabling cookies may affect certain functionality on our site.",
    ],
  },
  {
    id: "rights",
    title: "7. Your Rights",
    content: [
      "Depending on your location, you may have the following rights regarding your personal data:",
      "Access: Request a copy of the personal data we hold about you.",
      "Correction: Request correction of inaccurate or incomplete data.",
      "Deletion: Request deletion of your personal data, subject to legal obligations.",
      "Portability: Request your data in a structured, machine-readable format.",
      "Opt-out: Unsubscribe from any marketing communications at any time using the unsubscribe link in emails.",
      "To exercise any of these rights, contact us at amanrembersu13@gmail.com. We will respond within 30 days.",
    ],
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    content: [
      "Our services are not directed to children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected data from a child, please contact us immediately and we will delete it.",
    ],
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy periodically. When we do, we will revise the 'Last Updated' date at the top of this page. For significant changes, we may notify you by email or by placing a prominent notice on our website.",
      "We encourage you to review this policy periodically to stay informed about how we protect your information.",
    ],
  },
  {
    id: "contact",
    title: "10. Contact Us",
    content: [
      "If you have questions, concerns, or requests related to this Privacy Policy, please contact our privacy team at our Contact page. We take privacy enquiries seriously and aim to respond within 5 business days.",
    ],
  },
];



const Privacy = () => {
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
            <Shield className="w-3 h-3 mr-1 inline" />
            Legal
          </Badge>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-5">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="text-muted-foreground">
            Last updated: {LAST_UPDATED}. We keep this policy clear and jargon-free because
            you deserve to know exactly what happens to your data.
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
              {/* At a glance */}
          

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
                  Questions about your data or this policy?
                </p>
                <Link to="/contact" className="text-sm font-medium text-primary hover:underline">
                  Contact our privacy team →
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

export default Privacy;