import { IconExternal } from "@/components/icons/IconExternal";
import { Reveal } from "@/components/ui/Reveal";
import { TagList } from "@/components/ui/TagList";
import { certificates } from "@/config/certificatesContent";
import { useI18n } from "@/i18n/I18nProvider";

export function CertificateList() {
  const { copy } = useI18n();
  const c = copy.education;

  if (certificates.length === 0) return null;

  return (
    <Reveal className="certs">
      <h3 className="certs__title">{c.certsTitle}</h3>
      <p className="certs__intro">{c.certsIntro}</p>
      <ul className="certs__list">
        {certificates.map((cert) => (
          <li key={cert.id} className="cert">
            <div className="cert__body">
              <h4 className="cert__name">{cert.title}</h4>
              <p className="cert__issuer">{cert.issuer}</p>
              {cert.earned ? (
                <p className="cert__meta">{cert.earned}</p>
              ) : null}
              {cert.tags && cert.tags.length > 0 ? (
                <TagList tags={cert.tags} />
              ) : null}
            </div>
            <a
              className="project__link cert__link"
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.verifyCert}
              <IconExternal />
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}