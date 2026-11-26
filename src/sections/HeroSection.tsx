import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { IconCode } from "@/components/icons/IconCode";
import { IconCloud } from "@/components/icons/IconCloud";
import { IconDownload } from "@/components/icons/IconDownload";
import { IconLinkedIn } from "@/components/icons/IconLinkedIn";
import { IconMail } from "@/components/icons/IconMail";
import { IconPhone } from "@/components/icons/IconPhone";
import { IconPin } from "@/components/icons/IconPin";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconButton } from "@/components/ui/IconButton";
import { site } from "@/config/site";
import { heroCopyEn } from "@/data/heroCopy.en";
import { useTypingEffect } from "@/hooks/useTypingEffect";

const copy = heroCopyEn;

export function HeroSection() {
  const typedLine = useTypingEffect(copy.typed);

  return (
    <section className="hero" id="home">
      <div className="blob blob--a" aria-hidden />
      <div className="blob blob--b" aria-hidden />

      <Container className="hero__grid">
        <div className="hero__content">
          <p className="hero__badge">
            <span className="pulse-dot" aria-hidden />
            <span>{copy.badge}</span>
          </p>

          <h1 className="hero__name">
            Hi, I&apos;m{" "}
            <span className="swash">{copy.greetingName}</span>
            <span className="dot">.</span>
          </h1>

          <p className="hero__role">
            <span aria-hidden>
              <span>{typedLine}</span>
              <span className="caret" />
            </span>
          </p>

          <p className="hero__summary">{copy.summary}</p>

          <div className="hero__cta">
            <Button href="#contact">
              {copy.ctaContact}
              <IconArrowRight />
            </Button>
            <Button
              variant="ghost"
              href={site.cvPdf}
              download={site.cvDownloadName}
            >
              <IconDownload />
              {copy.ctaPdf}
            </Button>
          </div>

          <ul className="hero__socials">
            <li>
              <IconButton
                href={site.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.altLinkedIn}
              >
                <IconLinkedIn />
              </IconButton>
            </li>
            <li>
              <IconButton href={`mailto:${site.email}`} aria-label={copy.altEmail}>
                <IconMail />
              </IconButton>
            </li>
            <li>
              <IconButton href={`tel:${site.phone}`} aria-label={copy.altPhone}>
                <IconPhone />
              </IconButton>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="profile-card">
            <div className="profile-card__avatar">
              <img
                src={site.profilePhoto}
                alt={copy.altPhoto}
                width={112}
                height={112}
                loading="eager"
              />
            </div>
            <h2 className="profile-card__name">{site.fullName}</h2>
            <p className="profile-card__role">{copy.role}</p>
            <ul className="profile-card__stats">
              <li>
                <strong>8+</strong>
                <span>{copy.stat1}</span>
              </li>
              <li>
                <strong>Fullstack</strong>
                <span>{copy.stat2}</span>
              </li>
              <li>
                <strong>SaaS</strong>
                <span>{copy.stat3}</span>
              </li>
            </ul>
            <p className="profile-card__note">
              <IconPin />
              {site.location}
            </p>
          </div>
          <p className="float-chip float-chip--one" aria-hidden>
            <IconCode />
            React · Next.js
          </p>
          <p className="float-chip float-chip--two" aria-hidden>
            <IconCloud />
            {copy.floatCloud}
          </p>
        </div>
      </Container>

      <div className="hero__scroll" aria-hidden>
        <span className="hero__scroll-wheel" />
      </div>
    </section>
  );
}