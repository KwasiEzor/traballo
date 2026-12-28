import Link from "next/link";
import { Section, SectionIntro } from "@/components/marketing/section";
import { Hero } from "@/components/marketing/hero";
import { DaySteps } from "@/components/marketing/day-steps";
import { SiteBand } from "@/components/marketing/site-band";
import { AssistantBand } from "@/components/marketing/assistant-band";
import { Testimonials } from "@/components/marketing/testimonials";
import { Faq } from "@/components/marketing/faq";
import { PricingTiers } from "@/components/marketing/pricing-tiers";
import { CtaBand } from "@/components/marketing/cta-band";
import { FAQ_HOME } from "@/lib/marketing/content";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <DaySteps />
      <SiteBand />
      <AssistantBand />

      <Section className="overflow-hidden bg-card">
        <Testimonials title="Ils ont rangé le carnet" />
      </Section>

      <Section id="tarifs" className="bg-card pt-0 sm:pt-0">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <SectionIntro title="Commencez gratuitement" />
          <Link
            href="/tarifs"
            className="py-3 text-[17px] font-semibold text-primary underline-offset-4 hover:underline"
          >
            Comparer les plans
          </Link>
        </div>
        <PricingTiers onWhite />
      </Section>

      <Section id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionIntro
            title="Les questions qu'on nous pose"
            lede={
              <>
                Une autre question ?{" "}
                <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
                  Écrivez-nous
                </Link>
                .
              </>
            }
          />
          <Faq items={FAQ_HOME} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
