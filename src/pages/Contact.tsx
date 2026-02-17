import { useState, ChangeEvent, FormEvent, useRef } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Clock,
  Github,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";

// ─── 🔑 Replace these three values from your EmailJS dashboard ───────────────
// 1. Go to https://www.emailjs.com and sign up (free)
// 2. Email Services → Add New Service (Gmail / Outlook etc.) → copy Service ID
// 3. Email Templates → Create Template → copy Template ID
//    Use these variables in your template body:
//    {{from_name}}  {{from_email}}  {{phone}}  {{subject}}  {{message}}
// 4. Account → General → Public Key → copy it
const EMAILJS_SERVICE_ID  = "service_s11egm2";
const EMAILJS_TEMPLATE_ID = "template_jyldogg";
const EMAILJS_PUBLIC_KEY  = "B2H9lML8bIHSNZbLa";
// ─────────────────────────────────────────────────────────────────────────────

interface ContactInfoItem {
  icon: React.ElementType;
  label: string;
  value: string;
  sub: string;
}

interface FaqItem {
  q: string;
  a: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

const CONTACT_INFO: ContactInfoItem[] = [
  {
    icon: Mail,
    label: "Email Us",
    value: "amanrembersu13@gmail.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Mon – Fri, 9am – 6pm IST",
    sub: "Closed on public holidays",
  },
  {
    icon: MapPin,
    label: "Based In",
    value: "India",
    sub: "Serving developers worldwide",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "Do I get lifetime access after purchase?",
    a: "Yes. Once you buy the project the zip file gets downloaded on you device so you can change it , use it do whatever the fk you want",
  },
  {
    q: "Can I use a template for multiple client projects?",
    a: "Look all we do is provide you the code to a particular template and you have to add backend and other changes then that project becomes yours.",
  },
  {
    q: "What if the template doesn't work as advertised?",
    a: "We offer a full refund within 7 days if the template has a critical issue we can't resolve.",
  },
  {
    q: "Do you offer custom template development?",
    a: "Yes, reach out via this form with your requirements and we'll send a quote within 48 hours.",
  },
];

const SUBJECTS = [
  "General Question",
  "Technical Support",
  "Refund Request",
  "Custom Development",
  "Partnership",
  "Other",
];

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address.";
    }
    if (!form.subject) e.subject = "Please select a subject.";
    if (!form.message.trim()) {
      e.message = "Message is required.";
    } else if (form.message.trim().length < 20) {
      e.message = "Message must be at least 20 characters.";
    }
    return e;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus("loading");
    setServerError("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name.trim(),
          from_email: form.email.trim(),
          phone:      form.phone.trim() || "Not provided",
          subject:    form.subject,
          message:    form.message.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setServerError(
        "Failed to send your message. Please try again or email us directly at hello@nexfox.io"
      );
      console.error("EmailJS error:", err);
    }
  };

  const inputBase =
    "w-full bg-background border rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50";

  const inputClass = (field: keyof FormErrors) =>
    `${inputBase} ${
      errors[field]
        ? "border-red-500 focus:border-red-500"
        : "border-border focus:border-primary"
    }`;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container relative text-center">
          <Badge variant="secondary" className="mb-5 px-3 py-1 text-xs">
            <MessageSquare className="w-3 h-3 mr-1 inline" />
            Get in Touch
          </Badge>
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-5 leading-tight">
            We&apos;re Here to <span className="text-primary">Help</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Have a question about a template, need support, or want to discuss
            custom work? Send us a message and we&apos;ll get back to you fast.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="pb-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

            {/* Left: Info + FAQs */}
            <div className="space-y-5">
              {CONTACT_INFO.map(({ icon: Icon, label, value, sub }) => (
                <Card key={label} className="p-5 hover:border-primary/40 transition-colors">
                  <CardContent className="p-0 flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                      <p className="font-semibold text-sm">{value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Social */}
              <Card className="p-5">
                <CardContent className="p-0">
                  <p className="text-xs text-muted-foreground mb-3">Find us online</p>
                  <div className="flex gap-3">
                    <a
                      href="https://github.com/amanrembersu"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.youtube.com/playlist?list=PLA845Li4n3RgxkEZJsDjNuJ_eNJQXo6nc"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all"
                    >
                      <Youtube className="w-4 h-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* FAQs */}
              <div>
                <p className="text-sm font-semibold mb-4">Common Questions</p>
                <div className="space-y-4">
                  {FAQS.map(({ q, a }) => (
                    <div key={q} className="border-b border-border pb-4 last:border-0">
                      <p className="text-sm font-medium mb-1">{q}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <CardContent className="p-0">
                  {status === "success" ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                        <CheckCircle className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="font-display font-bold text-2xl mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground max-w-sm mb-8">
                        Thanks for reaching out. We&apos;ve received your message
                        and will reply within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        className="rounded-full"
                        onClick={() => setStatus("idle")}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div>
                        <h2 className="font-display font-bold text-2xl mb-1">
                          Send a Message
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Fill out the form and we&apos;ll get back to you shortly.
                        </p>
                      </div>

                      {status === "error" && (
                        <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-600">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      {/* Name + Email */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={inputClass("name")}
                          />
                          {errors.name && (
                            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputClass("email")}
                          />
                          {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      {/* Phone + Subject */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                            Phone{" "}
                            <span className="text-muted-foreground/60 text-xs font-normal">
                              (optional)
                            </span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className={`${inputBase} border-border focus:border-primary`}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                            Subject <span className="text-red-500">*</span>
                          </label>
                          <select
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            className={inputClass("subject")}
                          >
                            <option value="">Select a topic…</option>
                            {SUBJECTS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {errors.subject && (
                            <p className="text-xs text-red-500 mt-1">{errors.subject}</p>
                          )}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                          Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Describe your question or request in detail…"
                          rows={6}
                          className={`${inputClass("message")} resize-none`}
                        />
                        <div className="flex justify-between mt-1">
                          {errors.message ? (
                            <p className="text-xs text-red-500">{errors.message}</p>
                          ) : (
                            <span />
                          )}
                          <p className="text-xs text-muted-foreground">
                            {form.message.length} chars
                          </p>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={status === "loading"}
                        className="btn-primary w-full rounded-xl py-6 text-base gap-2"
                      >
                        {status === "loading" ? (
                          <>
                            <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin inline-block" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting this form you agree to our{" "}
                        <Link
                          to="/privacy"
                          className="underline hover:text-foreground transition-colors"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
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

export default Contact;