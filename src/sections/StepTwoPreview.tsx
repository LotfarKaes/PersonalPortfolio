import { Brand } from "@/components/brand/Brand";
import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { IconDownload } from "@/components/icons/IconDownload";
import {
  Button,
  Card,
  CardText,
  CardTitle,
  Chip,
  ChipList,
  Container,
  Section,
  SectionHeader,
} from "@/components/ui";
import { site } from "@/config/site";

/**
 * Step 2 demo: shows reusable LEGO bricks we will use in every section.
 * Step 3 replaces the top block with the real Hero + navigation.
 */
export function StepTwoPreview() {
  return (
    <>
      <div className="border-b border-border bg-surface/80 py-3 text-center text-sm text-ink-soft">
        <Container>
          Step 2 · Layout + reusable components (navigation comes in Step 3)
        </Container>
      </div>

      <Section id="home" className="pt-16 pb-20">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <Brand href="#home" />
          <p className="rounded-full bg-primary-soft px-4 py-1.5 text-sm font-medium text-primary">
            Building blocks ready
          </p>
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            Welcome, {site.fullName}
          </h1>
          <p className="text-ink-soft">
            Below is a mini preview: same buttons, cards, and chips as your HTML
            CV — now as React components with props.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={`mailto:${site.email}`}>
              Get in touch
              <IconArrowRight />
            </Button>
            <Button
              variant="ghost"
              href={site.cvPdf}
              download={site.cvDownloadName}
            >
              <IconDownload />
              Download CV (PDF)
            </Button>
          </div>
        </div>
      </Section>

      <Section id="preview-components" sectionNumber="00" alt>
        <SectionHeader
          eyebrow="( 00 ) — Practice"
          title={
            <>
              Shared <em>components</em>
            </>
          }
        />
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardTitle>What is a component?</CardTitle>
            <CardText>
              A component is a small UI piece you can use many times. You change
              it in one file — every place that uses it updates together.
            </CardText>
            <ChipList className="mt-6">
              <Chip>Button</Chip>
              <Chip>Card</Chip>
              <Chip>Chip</Chip>
              <Chip soft>chip--soft</Chip>
            </ChipList>
          </Card>
          <Card>
            <CardTitle>What is a prop?</CardTitle>
            <CardText>
              A prop is information you hand to a component, like telling a pizza
              shop “extra cheese.” Example:{" "}
              <code className="text-primary">variant=&quot;ghost&quot;</code> on{" "}
              <code className="text-primary">Button</code>.
            </CardText>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#preview-components">
                primary
                <IconArrowRight />
              </Button>
              <Button variant="ghost" href="#preview-components">
                ghost
              </Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}