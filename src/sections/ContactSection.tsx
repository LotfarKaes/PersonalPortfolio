import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { IconDownload } from "@/components/icons/IconDownload";
import { IconLinkedIn } from "@/components/icons/IconLinkedIn";
import { IconMail } from "@/components/icons/IconMail";
import { IconPin } from "@/components/icons/IconPin";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { getBookingHref } from "@/lib/booking";
import { cvDownloadForLang } from "@/lib/cv";

export function ContactSection() {
  const { lang, copy } = useI18n();
  const c = copy.contact;
  const linkedInPath = site.linkedIn.replace(/^https?:\/\/(www\.)?/, "");
  const cv = cvDownloadForLang(lang);

  return (
    <Section
      id="contact"
      sectionNumber="07"
      containerClassName="contact__grid"
      decor={<div className="blob blob--c" aria-hidden />}
    >
      <Reveal className="contact__info">
        <SectionHeader eyebrow={c.eyebrow} titleHtml={c.title} />
        <p className="contact__lead">{c.lead}</p>
        <ul className="contact__list">
          <li className="contact__row">
            <span className="contact__iconbox">
              <IconMail />
            </span>
            <span className="contact__data">
              <span>{c.email}</span>
              <strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </strong>
            </span>
            <CopyEmailButton email={site.email} />
          </li>
          <li className="contact__row">
            <span className="contact__iconbox">
              <IconPin />
            </span>
            <span className="contact__data">
              <span>{c.location}</span>
              <strong>{site.location}</strong>
            </span>
          </li>
          <li className="contact__row">
            <span className="contact__iconbox">
              <IconLinkedIn />
            </span>
            <span className="contact__data">
              <span>LinkedIn</span>
              <strong>
                <a href={site.linkedIn} target="_blank" rel="noopener noreferrer">
                  {linkedInPath}
                </a>
              </strong>
            </span>
          </li>
        </ul>
      </Reveal>

      <Reveal className="contact__card" delay="0.15s">
        <p className="contact__quote">{c.quote}</p>
        <Button href={getBookingHref()}>
          {c.bookCall}
          <IconArrowRight />
        </Button>
        <Button variant="ghost" href={`mailto:${site.email}`}>
          {c.send}
          <IconArrowRight />
        </Button>
        <Button variant="ghost" href={cv.href} download={cv.download}>
          <IconDownload />
          {c.pdf}
        </Button>
      </Reveal>
    </Section>
  );
}