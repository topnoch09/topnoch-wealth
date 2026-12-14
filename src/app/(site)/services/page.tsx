import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Building2,
  TrendingUp,
  Calendar,
  BookOpen,
  Crown,
  Users,
} from "lucide-react";
import {
  CreditIllustration,
  StructureIllustration,
  FundingIllustration,
} from "@/components/ServiceIllustrations";
import { CheckoutButton } from "@/components/ProductCheckout";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business readiness reviews, business structure coaching, capital readiness education, and 1-on-1 strategy sessions.",
};

const services = [
  {
    id: "readiness",
    title: "Business Readiness Review",
    subtitle: "Know where you stand",
    description:
      "We review your business setup, records, and financial habits, then give you a clear action plan for what to strengthen next.",
    icon: Shield,
    features: [
      "Business setup review",
      "Financial readiness check",
      "Gap analysis and action plan",
      "Goal-setting and timeline",
      "Ongoing progress check-ins",
    ],
    cta: "Get the Guides",
    href: "#products",
  },
  {
    id: "structure",
    title: "Business Structure Coaching",
    subtitle: "Build the right foundation",
    description:
      "A credible business starts with the right setup. We walk you through building the structure every serious business needs.",
    icon: Building2,
    features: [
      "LLC formation guidance",
      "EIN registration walkthrough",
      "Business bank account setup",
      "Business records & bookkeeping basics",
      "Compliance basics",
    ],
    cta: "Get the Business Blueprint",
    href: "#products",
  },
  {
    id: "capital",
    title: "Capital Readiness Coaching",
    subtitle: "Understand your options",
    description:
      "Learn how business capital works before you need it — the main options, what each one requires, and how to prepare your business with confidence.",
    icon: TrendingUp,
    features: [
      "Personalized capital education plan",
      "Overview of financing options by business stage",
      "Document and record preparation",
      "SBA program education",
      "Cash-flow and debt-management habits",
    ],
    cta: "Book a Strategy Session",
    href: "/strategy",
  },
];

const products = [
  {
    title: "The Fundability Reset",
    subtitle: "Personal Financial Habits That Strengthen Your Business",
    description:
      "A step-by-step guide to understanding your personal financial profile, building better money habits, and preparing your business for its next stage.",
    price: "$27",
    value: "$47",
    icon: Shield,
    productKey: "reset",
  },
  {
    title: "The Fundable Business Blueprint",
    subtitle: "How to Build a Business Structure That Lasts",
    description:
      "A complete guide to forming your LLC, setting up proper business banking and records, and building the foundation a credible business needs.",
    price: "$27",
    value: "$47",
    icon: Building2,
    productKey: "blueprint",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">
              Our Services
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Everything You Need to{" "}
              <span className="text-gradient-gold">Build the Right Way</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              From business setup to long-term wealth — no matter where you are on your journey, we have a proven path forward.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isEven = i % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isEven ? "lg:direction-rtl" : ""
                }`}
                style={isEven ? { direction: "rtl" } : undefined}
              >
                <div style={isEven ? { direction: "ltr" } : undefined}>
                  <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center mb-5">
                    <Icon size={26} className="text-royal-dark" />
                  </div>
                  <p className="text-gold font-semibold text-sm mb-2">
                    {service.subtitle}
                  </p>
                  <h2 className="text-3xl font-bold text-dark mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-gold shrink-0"
                        />
                        <span className="text-dark/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 gradient-gold text-royal-dark font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {service.cta} <ArrowRight size={18} />
                  </Link>
                </div>

                {/* Service illustration */}
                <div style={isEven ? { direction: "ltr" } : undefined}>
                  {service.id === "readiness" && <CreditIllustration />}
                  {service.id === "structure" && <StructureIllustration />}
                  {service.id === "capital" && <FundingIllustration />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Digital Products */}
      <section id="products" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">
              Digital Products
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
              Guides & Blueprints
            </h2>
            <p className="text-muted text-lg">
              Self-paced resources to start building your business foundation today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <div
                  key={product.title}
                  className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg hover:shadow-royal/5 transition-all hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-royal/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon size={24} className="text-royal" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-1">
                    {product.title}
                  </h3>
                  <p className="text-gold text-sm font-medium mb-3">
                    {product.subtitle}
                  </p>
                  <p className="text-muted leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl font-bold text-dark">
                      {product.price}
                    </span>
                    <span className="text-muted line-through text-sm">
                      {product.value}
                    </span>
                  </div>
                  <CheckoutButton
                    product={product.productKey}
                    className="w-full gradient-gold text-royal-dark font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Get Instant Access
                  </CheckoutButton>
                </div>
              );
            })}
          </div>

          {/* Bundle */}
          <div className="mt-10 max-w-4xl mx-auto bg-white rounded-2xl border-2 border-gold/30 p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 gradient-gold rounded-xl flex items-center justify-center shrink-0">
              <Crown size={28} className="text-royal-dark" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-dark mb-1">
                The Complete Bundle
              </h3>
              <p className="text-muted">
                Get both guides and save. Everything you need from business setup to business growth — in one package.
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-2xl font-bold text-dark">$47</span>
                <span className="text-muted line-through text-sm">$94</span>
                <span className="text-green-600 text-sm font-semibold">
                  Save 50%
                </span>
              </div>
            </div>
            <CheckoutButton
              product="bundle"
              className="gradient-gold text-royal-dark font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Get the Bundle
            </CheckoutButton>
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section className="py-24 gradient-royal">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar size={28} className="text-royal-dark" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prefer 1-on-1 Guidance?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Book a free 30-minute strategy session with Maurice. We&apos;ll assess
            your situation, identify your gaps, and build a personalized
            action plan.
          </p>
          <Link
            href="/strategy"
            className="inline-flex items-center gap-2 gradient-gold text-royal-dark font-bold px-10 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Book Free Strategy Session <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
