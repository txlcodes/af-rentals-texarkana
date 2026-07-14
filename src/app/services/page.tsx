import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

const DETAILS: Record<string, string[]> = {
  "Bounce House Rentals": [
    "Princess Castle (13x13x13 ft)",
    "Jungle House (17x13 ft)",
    "5 (6ft) tables & 30 chairs — $200/day",
    "2 (6ft) tables & 12 chairs — $150/day",
  ],
  "Water Slide Rentals": [
    "12x23x13 ft inflatable slide",
    "5 (6ft) tables & 30 chairs — $300/day",
    "2 (6ft) tables & 12 chairs — $250/day",
    "Great for hot-weather parties",
  ],
  "Table & Chair Rentals": [
    "5 (6ft) tables & 30 chairs — $90",
    "2 (6ft) tables & 12 chairs — $40",
    "Additional chairs — $1.50 each",
    "Delivery available for a fee",
  ],
  "Wedding & Banquet Setup": [
    "Tables and chairs set up on site",
    "Clean, elegant presentation",
    "Timed to your event schedule",
    "Great for banquets & receptions",
  ],
  "Chafing Dish Rentals": [
    "5 qt & 9 qt sizes available",
    "$15 each — includes fuel & tongs",
    "Rectangular & round chafing pans",
    "Keeps buffet food hot",
  ],
  "Chair Rentals Only": [
    "25 chairs — $40",
    "50 chairs — $75",
    "Clean, sturdy folding chairs",
    "Delivery available for a fee",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our services"
        title="Everything your event needs."
        desc="From a backyard birthday bounce house to a full wedding table setup — clean, safe equipment delivered on time."
      />

      <section className="container-x py-16 md:py-20">
        <div className="space-y-16">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-lg md:h-80">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-bark">{s.desc}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm font-semibold text-char">
                        <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.phoneHref}
                    className="bg-grad mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03]"
                  >
                    <Phone size={15} /> Ask about {s.title.toLowerCase()}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">How it works</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              From first call to party time.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div>
                  <span className="font-display text-5xl font-bold text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
