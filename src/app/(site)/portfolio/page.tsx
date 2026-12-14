import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import VideoTestimonials from "@/components/VideoTestimonials";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Client stories from Topnoch Enterprises' Structure → Capital → Wealth coaching framework.",
};

const caseStudies = [
  {
    title: "From Sole Proprietor to Structured Business",
    category: "Business Structure",
    description:
      "A service business owner operating as a sole proprietor with no formal structure. We coached them through forming their LLC, registering an EIN, and setting up proper business banking and records — all within 90 days.",
    metrics: [
      "LLC + EIN established",
      "Business banking & records set up",
      "90-day turnaround",
    ],
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">
              Our Results
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Proof That the{" "}
              <span className="text-gradient-gold">Framework Works</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              Real client stories. Here&apos;s what
              happens when entrepreneurs follow the Structure → Capital →
              Wealth framework.
            </p>
          </div>
        </div>
      </section>

      <VideoTestimonials />

      {/* Case Studies */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
              Client Transformations
            </h2>
            <p className="text-muted text-lg">
              Every journey is different. Here is one example of the
              coaching process in action.
            </p>
          </div>

          <div className="space-y-8">
            {caseStudies.map((study) => (
              <div
                key={study.title}
                className="bg-surface rounded-2xl border border-border p-8 md:p-10"
              >
                <div className="inline-block px-3 py-1 bg-gold/10 border border-gold/20 rounded-full text-gold text-xs font-semibold mb-4">
                  {study.category}
                </div>
                <h3 className="text-2xl font-bold text-dark mb-3">
                  {study.title}
                </h3>
                <p className="text-muted text-lg leading-relaxed mb-6">
                  {study.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {study.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="px-4 py-2 bg-royal/8 border border-royal/15 rounded-lg text-royal text-sm font-medium"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-royal">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Take the free Business Readiness Assessment and see where you stand.
          </p>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 gradient-gold text-royal-dark font-bold px-10 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Free Assessment <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
