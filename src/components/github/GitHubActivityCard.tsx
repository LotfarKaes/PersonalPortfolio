import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";

export function GitHubActivityCard() {
  const { copy } = useI18n();
  const g = copy.about;

  return (
    <Reveal className="github-activity card">
      <div className="github-activity__head">
        <div>
          <h3 className="github-activity__title">{g.githubTitle}</h3>
          <p className="github-activity__intro">{g.githubIntro}</p>
        </div>
        <p className="github-activity__stat">
          <strong>{g.githubStatHighlight}</strong>
          <span>{g.githubStatLabel}</span>
        </p>
      </div>

      <figure className="github-activity__figure">
        <img
          src={site.githubContributionsImage}
          alt={g.githubImageAlt}
          width={1200}
          height={320}
          loading="lazy"
          decoding="async"
          className="github-activity__img"
        />
        <figcaption className="github-activity__caption">{g.githubCaption}</figcaption>
      </figure>

      {site.githubUrl ? (
        <Button
          className="github-activity__cta"
          variant="ghost"
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {g.githubCta}
          <IconArrowRight />
        </Button>
      ) : null}
    </Reveal>
  );
}