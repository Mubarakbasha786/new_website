import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Boxes, CheckCircle2, ArrowRight, Mail, Phone, Linkedin, Globe,
  Truck, Building2, Factory, Wrench, Briefcase, Sparkles,
  ClipboardList, LayoutTemplate, Code2, TestTube2, GraduationCap
} from "lucide-react";
import ecosystem from "@/assets/zoho-ecosystem.png.asset.json";
import logoCreator from "@/assets/zoho-creator.png.asset.json";
import logoCrm from "@/assets/zoho-crm.png.asset.json";
import logoBooks from "@/assets/zoho-books.png.asset.json";
import logoInventory from "@/assets/zoho-inventory.png.asset.json";
import logoFlow from "@/assets/zoho-flow.png.asset.json";
import logoBigin from "@/assets/zoho-bigint.png.asset.json";
import logoPeople from "@/assets/zoho-people.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zoho Solutions Partner | Custom CRM, Creator & Automation" },
      { name: "description", content: "Custom Zoho solutions: Creator apps, CRM, Books, Inventory, Analytics and Flow integrations that streamline operations and accelerate growth." },
      { property: "og:title", content: "Zoho Solutions Partner | Custom CRM, Creator & Automation" },
      { property: "og:description", content: "Custom Zoho solutions that streamline operations, automate workflows, and accelerate growth." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" },
    ],
  }),
  component: Landing,
});

const services = [
  {
    logo: logoCreator.url,
    title: "Zoho Creator Development",
    desc: "Build custom applications tailored to your business processes.",
    items: ["Asset Management Systems", "Inspection Management Systems", "Procurement Solutions", "Inventory Tracking Applications", "Employee Management Systems", "Custom Portals & Dashboards"],
  },
  {
    logo: logoCrm.url,
    title: "Zoho CRM Implementation",
    desc: "Manage your leads, customers, and sales pipeline efficiently.",
    items: ["Lead Management", "Sales Automation", "Workflow Automation", "Blueprint Design", "CRM Customization"],
  },
  {
    logo: logoBooks.url,
    title: "Zoho Books Automation",
    desc: "Automate your finance operations.",
    items: ["Invoice Automation", "Purchase Order Management", "Vendor Management", "Approval Workflows", "Finance Dashboard Reporting"],
  },
  {
    logo: logoInventory.url,
    title: "Zoho Inventory Solutions",
    desc: "Track inventory in real-time.",
    items: ["Inventory Synchronization", "Warehouse Management", "Stock Monitoring", "Purchase Planning", "Automated Reorder Processes"],
  },
  {
    logo: logoBigin.url,
    title: "Bigin by Zoho CRM",
    desc: "Pipeline-centric CRM for small businesses.",
    items: ["Pipeline Management", "Contact Management", "Email Automation", "Workflow Rules", "Mobile-First CRM"],
  },
  {
    logo: logoPeople.url,
    title: "Zoho People (HR)",
    desc: "Streamline HR operations and employee lifecycle.",
    items: ["Employee Onboarding", "Attendance & Leave", "Performance Management", "HR Workflows", "Self-Service Portals"],
  },
  {
    logo: logoFlow.url,
    title: "Zoho Flow & Integration",
    desc: "Connect all your business systems.",
    items: ["API Integrations", "Third-Party Integrations", "WhatsApp Integrations", "Payment Gateway Integrations", "Automated Business Processes"],
  },
];

const why = [
  { title: "Industry Expertise", desc: "We understand logistics, procurement, operations, and finance workflows." },
  { title: "End-to-End Solutions", desc: "From requirement gathering to deployment and ongoing support." },
  { title: "Zoho Ecosystem Specialists", desc: "Expertise across Creator, CRM, Books, Inventory, Analytics, and Flow." },
  { title: "Scalable Solutions", desc: "Applications engineered for future growth and evolving needs." },
];

const process = [
  { label: "Business Requirement Analysis", icon: ClipboardList },
  { label: "Solution Architecture", icon: LayoutTemplate },
  { label: "Development & Integration", icon: Code2 },
  { label: "Testing & Deployment", icon: TestTube2 },
  { label: "Training & Support", icon: GraduationCap },
];

const industries = [
  { icon: Truck, label: "Logistics & Transportation" },
  { icon: Building2, label: "Construction" },
  { icon: Briefcase, label: "Trading Businesses" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Wrench, label: "Facility Management" },
  { icon: Sparkles, label: "Service Organizations" },
  { icon: Boxes, label: "SMEs & Enterprises" },
];

const benefits = [
  { stat: "70%", label: "Reduction in manual work" },
  { stat: "↑", label: "Operational efficiency" },
  { stat: "100%", label: "Improved data accuracy" },
  { stat: "⚡", label: "Automated approval workflows" },
  { stat: "24/7", label: "Real-time business visibility" },
  { stat: "→", label: "Faster decision making" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="size-8 rounded-lg bg-gradient-to-br from-primary to-primary-glow grid place-items-center text-primary-foreground">Z</span>
            ZohoForge
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition">Services</a>
            <a href="#why" className="hover:text-foreground transition">Why Us</a>
            <a href="#process" className="hover:text-foreground transition">Process</a>
            <a href="#industries" className="hover:text-foreground transition">Industries</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <Button asChild size="sm" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-elegant">
            <a href="#contact">Free Consultation</a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative bg-hero overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
              <span className="size-1.5 rounded-full bg-accent" />
              Certified Zoho Ecosystem Specialists
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
              Transform your business with{" "}
              <span className="text-gradient">Zoho-powered automation</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Custom Zoho solutions that streamline operations, automate workflows, and accelerate growth — from CRM implementation to bespoke business applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-elegant hover:opacity-95">
                <a href="#contact">Schedule a Free Consultation <ArrowRight className="ml-1 size-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#services">Request a Demo</a>
              </Button>
            </div>
          </div>

          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 blur-3xl -z-10 rounded-3xl" />
            <img
              src={ecosystem.url}
              alt="The integrated Zoho business ecosystem"
              className="w-full rounded-2xl border border-border shadow-elegant bg-card"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-bold">Everything you need across the Zoho stack</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card key={s.title} className="p-7 border-border shadow-card-soft hover:shadow-elegant hover:-translate-y-1 transition-all duration-300 bg-card">
                <div className="size-14 rounded-xl bg-card border border-border grid place-items-center mb-5 p-2">
                  <img src={s.logo} alt={`${s.title} logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-5">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="size-4 text-primary mt-0.5 shrink-0" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="py-24 bg-secondary/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Why Choose Us</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">A partner that ships outcomes, not just deployments.</h2>
              <p className="mt-6 text-muted-foreground text-lg">We combine deep domain knowledge with hands-on Zoho expertise to deliver solutions that actually move the needle.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {why.map((w, i) => (
                <Card key={w.title} className="p-6 bg-card border-border">
                  <div className="font-display text-3xl text-gradient font-bold mb-3">0{i + 1}</div>
                  <h3 className="font-semibold mb-2">{w.title}</h3>
                  <p className="text-sm text-muted-foreground">{w.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Process</p>
            <h2 className="text-4xl md:text-5xl font-bold">From idea to impact in five steps</h2>
          </div>
          <div className="relative grid md:grid-cols-5 gap-6">
            {process.map((step, i) => (
              <div key={step.label} className="relative">
                <div className="rounded-2xl border border-border bg-card p-6 h-full shadow-card-soft">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="size-10 rounded-full bg-gradient-to-br from-primary to-primary-glow text-primary-foreground grid place-items-center font-display font-bold">
                      {i + 1}
                    </div>
                    <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                      <step.icon className="size-5" />
                    </div>
                  </div>
                  <h3 className="font-semibold">{step.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="py-24 bg-secondary/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Industries We Serve</p>
            <h2 className="text-4xl md:text-5xl font-bold">Built for operations-heavy businesses</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {industries.map((ind) => (
              <Card key={ind.label} className="p-5 bg-card border-border flex flex-col items-center text-center gap-3 hover:border-primary/40 transition">
                <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                  <ind.icon className="size-5" />
                </div>
                <span className="text-xs font-medium leading-tight">{ind.label}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Client Benefits</p>
            <h2 className="text-4xl md:text-5xl font-bold">Measurable results, faster</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <Card key={b.label} className="p-8 bg-card border-border shadow-card-soft">
                <div className="font-display text-5xl font-bold text-gradient mb-2">{b.stat}</div>
                <p className="text-muted-foreground">{b.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="py-24 md:py-32 bg-hero border-t border-border">
        <div className="max-w-5xl mx-auto px-6">
          <Card className="p-10 md:p-16 bg-card border-border shadow-elegant">
            <div className="grid md:grid-cols-5 gap-10 items-center">
              <div className="md:col-span-3">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  Ready to digitally <span className="text-gradient">transform</span> your business?
                </h2>
                <p className="mt-5 text-muted-foreground text-lg">
                  Let's build powerful Zoho solutions that help your business grow.
                </p>
                <Button asChild size="lg" className="mt-8 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-elegant">
                  <a href="mailto:your@email.com">Book a Free Consultation <ArrowRight className="ml-1 size-4" /></a>
                </Button>
              </div>
              <div className="md:col-span-2 space-y-4">
                <a href="mailto:your@email.com" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/40 transition">
                  <Mail className="size-5 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <div className="text-sm font-medium">your@email.com</div>
                  </div>
                </a>
                <a href="tel:+966" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/40 transition">
                  <Phone className="size-5 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">Phone</div>
                    <div className="text-sm font-medium">+966 XXXXXXXX</div>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-primary/40 transition">
                  <Linkedin className="size-5 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">LinkedIn</div>
                    <div className="text-sm font-medium">Your LinkedIn Profile</div>
                  </div>
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-md bg-gradient-to-br from-primary to-primary-glow grid place-items-center text-primary-foreground text-xs font-bold">Z</span>
            ZohoForge — Custom Zoho Solutions
          </div>
          <div className="flex items-center gap-2">
            <Globe className="size-4" /> yourdomain.com
          </div>
        </div>
      </footer>
    </div>
  );
}
