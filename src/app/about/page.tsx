import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, ShieldCheck, Store, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, reasons } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.about.title,
  description: site.pageMeta.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Bounce houses, tables, chairs & more — one company."
        desc="A&F Rentals is where Texarkana families and event planners call when they want equipment that's clean, safe and shows up on time."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Who we are</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Fun, safe, and always on time.
            </h2>
            <p className="mt-5 leading-relaxed text-bark">
              Too many rental companies leave you wondering if they'll actually show up. We do
              it differently — confirmed bookings, clean equipment, and delivery when we say
              we'll be there.
            </p>
            <p className="mt-4 leading-relaxed text-bark">
              Bounce houses and water slides for the kids, tables and chairs for the guests,
              chafing dishes to keep the buffet hot — one call covers the whole event, birthday
              party or formal banquet alike.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                { icon: ShieldCheck, text: "Clean, sanitized equipment every time" },
                { icon: Store, text: "Upfront package pricing, no surprises" },
                { icon: Boxes, text: "Bounce houses, tables, chairs & chafing sets" },
                { icon: MapPin, text: site.address },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-char">
                  <span className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-5">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <Image
                  src="/images/bounce-house-kid.jpg"
                  alt="A&F Rentals bounce house fun"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/outdoor-cocktail-tables.jpg"
                    alt="Event tables set up outdoors"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/chafing-dishes-buffet.jpg"
                    alt="Chafing dish sets for a buffet"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Our promise</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              What every customer can count on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90}>
                <div className="h-full rounded-lg border border-sand bg-linen p-6">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{r.desc}</p>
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
