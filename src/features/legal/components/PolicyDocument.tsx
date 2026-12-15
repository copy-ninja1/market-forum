import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/constants/route.constants";
import {
  LEGAL_CONTACT_EMAIL,
} from "@/features/legal/legal.constants";
import type {
  PolicyBlock,
  PolicyDocumentContent,
  PolicySection,
} from "@/features/legal/types/legal.types";

const INLINE_LINK_PATTERN = /(\[[^\]]+\]\([^)]+\))/g;
const INLINE_LINK_PARSE = /^\[([^\]]+)\]\(([^)]+)\)$/;
const INLINE_LINK_CLASS =
  "font-medium text-brand-700 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-800 hover:decoration-brand-400";

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE_LINK_PATTERN).map((part, index) => {
    const match = INLINE_LINK_PARSE.exec(part);
    if (!match) {
      return part;
    }

    const label = match[1] ?? "";
    const target = match[2] ?? "";
    const key = `${keyPrefix}-${index}`;

    if (target.startsWith("/")) {
      return (
        <Link key={key} className={INLINE_LINK_CLASS} to={target}>
          {label}
        </Link>
      );
    }

    if (target.startsWith("http") || target.startsWith("mailto:")) {
      return (
        <a
          key={key}
          className={INLINE_LINK_CLASS}
          href={target}
          rel="noreferrer noopener"
          target={target.startsWith("http") ? "_blank" : undefined}
        >
          {label}
        </a>
      );
    }

    return part;
  });
}

function PolicyBlocks({
  blocks,
  sectionId,
}: {
  readonly blocks: readonly PolicyBlock[];
  readonly sectionId: string;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = `${sectionId}-block-${index}`;

        if (block.type === "paragraph") {
          return (
            <p key={key} className="text-sm leading-7 text-campus-ink/70">
              {renderInline(block.text, key)}
            </p>
          );
        }

        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag
              key={key}
              className={`space-y-2 pl-5 text-sm leading-7 text-campus-ink/70 marker:text-campus-ink/35 ${
                block.ordered ? "list-decimal" : "list-disc"
              }`}
            >
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-item-${itemIndex}`} className="pl-1">
                  {renderInline(item, `${key}-${itemIndex}`)}
                </li>
              ))}
            </ListTag>
          );
        }

        const isWarning = block.tone === "warning";
        return (
          <div
            key={key}
            className={`flex gap-3 rounded-xl border p-4 ${
              isWarning
                ? "border-amber-200/70 bg-amber-50/60"
                : "border-brand-100 bg-brand-50/50"
            }`}
          >
            <span
              aria-hidden
              className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg ring-1 ${
                isWarning
                  ? "bg-amber-100/70 text-amber-700 ring-amber-200/70"
                  : "bg-white text-brand-700 ring-brand-100"
              }`}
            >
              <Icon className="size-4" name={isWarning ? "alertTriangle" : "info"} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-campus-ink">{block.title}</p>
              <p className="mt-1 text-sm leading-7 text-campus-ink/70">
                {renderInline(block.text, `${key}-text`)}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}

function PolicyToc({ sections }: { readonly sections: readonly PolicySection[] }) {
  return (
    <ol className="mt-3 space-y-0.5">
      {sections.map((section, index) => (
        <li key={section.id}>
          <a
            className="flex items-start gap-2.5 rounded-md px-2 py-1.5 text-xs leading-relaxed text-campus-ink/60 transition hover:bg-surface-subtle hover:text-campus-ink"
            href={`#${section.id}`}
          >
            <span className="mt-px shrink-0 font-mono text-[10px] tabular-nums text-campus-ink/35">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}


export function PolicyDocument({ policy }: { readonly policy: PolicyDocumentContent }) {
  const metaItems = [
    { icon: "calendar" as const, label: "Effective date", value: policy.effectiveDate },
    { icon: "clock" as const, label: "Last updated", value: policy.lastUpdated },
    { icon: "shield" as const, label: "Document version", value: `v${policy.version}` },
  ];

  return (
    <div className="space-y-7">
      <PageHeader
        actions={<Badge tone="neutral">Version {policy.version}</Badge>}
        breadcrumbs={[{ label: "Home", to: ROUTES.home }, { label: policy.title }]}
        description={policy.summary}
        eyebrow={`Legal · ${policy.eyebrow}`}
        title={policy.title}
      />

      <dl className="panel grid gap-px overflow-hidden bg-line sm:grid-cols-3">
        {metaItems.map((item) => (
          <div key={item.label} className="flex items-center gap-3 bg-white px-5 py-4">
            <span
              aria-hidden
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-campus-ink/60 ring-1 ring-line"
            >
              <Icon className="size-4" name={item.icon} />
            </span>
            <div className="min-w-0">
              <dt className="meta-label">{item.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-campus-ink">{item.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="panel min-w-0 p-5 sm:p-7 md:p-9">
          <details className="mb-7 rounded-xl border border-line bg-surface-subtle p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-campus-ink [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-2">
                <Icon className="size-4 text-brand-600" name="fileText" />
                On this page
              </span>
              <Icon className="size-4 text-campus-ink/45" name="chevronDown" />
            </summary>
            <PolicyToc sections={policy.sections} />
          </details>

          <div className="space-y-9">
            {policy.sections.map((section, index) => (
              <section
                key={section.id}
                className="scroll-mt-24 border-t border-line pt-9 first:border-t-0 first:pt-0"
                id={section.id}
              >
                <div className="flex items-baseline gap-3">
                  <span className="shrink-0 font-mono text-xs tabular-nums text-campus-ink/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-lg tracking-tight text-campus-ink sm:text-xl">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 sm:pl-8">
                  <PolicyBlocks blocks={section.blocks} sectionId={section.id} />
                </div>
              </section>
            ))}
          </div>

          <div className="mt-9 border-t border-line pt-6">
            <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700 ring-1 ring-line"
                >
                  <Icon className="size-4" name="mail" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-campus-ink">
                    Questions about this {policy.eyebrow.toLowerCase()} policy?
                  </p>
                  <p className="mt-0.5 text-xs text-campus-ink/60">
                    Email our team at{" "}
                    <a
                      className={INLINE_LINK_CLASS}
                      href={`mailto:${LEGAL_CONTACT_EMAIL}`}
                    >
                      {LEGAL_CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
              <Link
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800"
                to={ROUTES.safety}
              >
                Trust &amp; safety
                <Icon className="size-3.5" name="arrowRight" />
              </Link>
            </div>

            
          </div>
        </article>

        <aside className="hidden space-y-4 lg:sticky lg:top-24 lg:block">
          <nav aria-label="On this page" className="panel p-4">
            <p className="meta-label px-2">On this page</p>
            <PolicyToc sections={policy.sections} />
          </nav>


          <section className="panel p-4">
            <h2 className="flex items-center gap-2 px-1 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="shieldCheck" />
              Need to report something?
            </h2>
            <p className="mt-2 px-1 text-xs leading-relaxed text-campus-ink/60">
              Suspicious listings can be reported from the listing page. Moderators review every
              report.
            </p>
            <Link
              className="mt-3 inline-flex min-h-9 items-center gap-1.5 px-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
              to={ROUTES.safety}
            >
              Read safety guidance
              <Icon className="size-3.5" name="arrowRight" />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
