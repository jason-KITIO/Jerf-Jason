import Link from "next/link";
import type { Guide } from "@/content/guides";
import { getDict, href } from "@/lib/i18n";
import { breadcrumb, faqPage, guideService } from "@/lib/schema";
import { Features, Page, Rows } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { FaqList } from "../FaqList";
import { Heading } from "../Heading";
import { ArrowRight } from "../Icons";
import { JsonLd } from "../JsonLd";
import { OdooScreen } from "../visuals/OdooScreen";
import { Mark } from "../visuals/Shape";

/** A page for one trade (French only). The language switch leads to the German Odoo page. */
export function GuideView({ guide: g }: { guide: Guide }) {
  const d = getDict("fr");
  const tag = d.a11y.confirmTag;
  const h2 = "max-w-[48rem] text-h2 font-[620]";
  return (
    <Page locale="fr" page="odoo" cta={g.cta}>
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="wrap grid gap-14">
          <div className="max-w-[56rem]" data-enter>
            <p className="eyebrow">{g.eyebrow}</p>
            <Heading as="h1" text={g.title} className="mt-7 text-display font-[650]" />
            <p className="mt-7 max-w-[42rem] text-lead text-soft">{g.lead}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <BookingButton locale="fr" />
              <Link href={href("fr", "odoo")} prefetch={false} className="link-arrow">
                {g.more}
                <ArrowRight />
              </Link>
            </div>
          </div>
          <div className="stage p-3 sm:p-8 lg:p-12" data-enter="2">
            <Mark j="#D9540F" dot="#F88A4B" className="stage-mark" />
            <OdooScreen v={d.visual} />
          </div>
        </div>
      </section>

      <section className="band border-t border-line">
        <div className="wrap">
          <Heading text={g.problem.title} className={h2} />
          <div className="mt-14">
            <Rows rows={g.problem.rows} confirmTag={tag} />
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="wrap">
          <Heading text={g.work.title} className={h2} />
          <div className="mt-14">
            <Features items={g.work.items} confirmTag={tag} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Heading text={g.start.title} className={h2} />
          <div className="mt-14">
            <Rows rows={g.start.rows} confirmTag={tag} />
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Heading text={g.faq.title} className="text-h2 font-[620] lg:col-span-4" />
          <div className="lg:col-span-8">
            <FaqList items={g.faq.items} confirmTag={tag} />
          </div>
        </div>
      </section>

      <JsonLd data={guideService(g)} />
      <JsonLd data={faqPage(g.faq.items)} />
      <JsonLd data={breadcrumb("fr", "odoo", { name: g.label, path: g.path })} />
    </Page>
  );
}
