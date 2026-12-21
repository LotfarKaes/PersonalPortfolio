import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { Button } from "@/components/ui/Button";
import { CardText, CardTitle } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { serviceOfferCards } from "@/config/servicesContent";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { getBookingHref } from "@/lib/booking";

export function ServicesSection() {
  const { copy } = useI18n();
  const s = copy.services;

  return (
    <Section id="services" sectionNumber="05">
      <Reveal>
        <SectionHeader eyebrow={s.eyebrow} titleHtml={s.title} />
        <p className="services__lead">{s.intro}</p>
      </Reveal>

      <div className="services__grid">
        {serviceOfferCards.map((card, index) => (
          <Reveal
            key={card.titleKey}
            className="card services__card"
            delay={index === 0 ? undefined : `${index * 0.08}s`}
          >
            <CardTitle>{s[card.titleKey]}</CardTitle>
            <CardText>{s[card.textKey]}</CardText>
          </Reveal>
        ))}
      </div>

      <Reveal className="services__process" delay="0.2s">
        <h3 className="services__process-title">{s.processTitle}</h3>
        <ol className="services__steps">
          <li>{s.step1}</li>
          <li>{s.step2}</li>
          <li>{s.step3}</li>
          <li>{s.step4}</li>
        </ol>
        <div className="services__cta">
          <Button href={site.linkedIn} target="_blank" rel="noopener noreferrer">
            {s.ctaLinkedIn}
            <IconArrowRight />
          </Button>
          <Button variant="ghost" href={getBookingHref()}>
            {s.ctaBook}
            <IconArrowRight />
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}