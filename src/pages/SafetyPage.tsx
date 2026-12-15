import { Button } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { POLICY_DOCUMENTS } from "@/features/legal/legal.constants";
import { DocumentHead, safetyPageSeo, useSiteSeoConfig } from "@/seo";

const TRUST_PILLARS: readonly {
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "shieldCheck",
    title: "Campus-verified accounts",
    description:
      "Every seller signs in with a campus email, and profiles show their history on the board.",
  },
  {
    icon: "mapPin",
    title: "Public meetups",
    description:
      "Exchange items in busy, well-lit campus locations during daylight whenever possible.",
  },
  {
    icon: "flag",
    title: "Moderated reports",
    description:
      "Suspicious or prohibited listings are reviewed by moderators and removed when they break the rules.",
  },
];

const MEETUP_CHECKLIST = [
  "Bring a friend or let someone know where you are meeting.",
  "Meet in a busy public spot — never a private room or off-campus location.",
  "Inspect the item and test electronics before you pay.",
  "Pay in person only after you have the item in hand — never send advance transfers.",
  "Keep conversations on the platform until you are ready to share contact details.",
] as const;

const SAFE_SPOTS = [
  { name: "Main Library entrance", note: "Busy throughout the day" },
  { name: "Student Union lobby", note: "Staffed and well-lit" },
  { name: "Campus Security office", note: "Ideal for high-value items" },
  { name: "Departmental building common areas", note: "Stay near reception" },
] as const;

const PROHIBITED_ITEMS = [
  "Weapons, ammunition, or anything designed to cause harm",
  "Drugs, alcohol, and controlled substances",
  "Stolen or counterfeit goods",
  "Exam papers, assignments, or academic dishonesty services",
  "Hazardous chemicals, explosives, or unsafe electronics",
  "Live animals and restricted prescriptions",
] as const;

const ACCOUNT_TIPS = [
  "Never share your password, one-time codes, or login links with anyone.",
  "Do not send money to reserve an item before seeing it.",
  "Use listing reports if someone pressures you or asks for platform fees.",
  "Check a seller's profile and listing history before agreeing to a deal.",
] as const;

const FAQS = [
  {
    question: "Does Student Market Forum handle payments or delivery?",
    answer:
      "No. The forum is a listing board that connects students directly. All payment, inspection, and handover happen between the buyer and seller in person.",
  },
  {
    question: "How do I report a suspicious listing or message?",
    answer:
      "Sign in, open the listing, select Report listing, and choose the reason that fits best. Reports are private and go straight to the moderation queue.",
  },
  {
    question: "What happens after I report a listing?",
    answer:
      "Moderators review the report against the community rules. Listings that break the rules are removed, and repeat offenders can lose posting access.",
  },
  {
    question: "Can I sell my old phone or laptop safely?",
    answer:
      "Yes. Sign out of all accounts, remove SIM and memory cards, factory reset devices, and meet in a staffed public place. Test the device with the buyer before payment.",
  },
] as const;

export function SafetyPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { appName, siteUrl } = useSiteSeoConfig();

  return (
    <div className="space-y-10">
      <DocumentHead seo={safetyPageSeo(siteUrl, appName)} />

      <PageHeader
        actions={
          <>
            <Button variant="secondary" onPress={() => navigate(ROUTES.browse)}>
              <Icon className="size-4" name="search" />
              Browse listings
            </Button>
            {isAuthenticated ? (
              <Button variant="primary" onPress={() => navigate(ROUTES.dashboard)}>
                <Icon className="size-4" name="layoutDashboard" />
                Seller dashboard
              </Button>
            ) : (
              <Button variant="primary" onPress={() => navigate(ROUTES.signIn)}>
                <Icon className="size-4" name="shieldCheck" />
                Sign in to report
              </Button>
            )}
          </>
        }
        breadcrumbs={[{ label: "Home", to: ROUTES.home }, { label: "Trust & safety" }]}
        description={`${appName} is built for quick, friendly campus exchanges. A few simple habits keep every meetup safe for both buyers and sellers.`}
        eyebrow="Trust & safety"
        title="Safer exchanges on campus"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {TRUST_PILLARS.map((pillar) => (
          <section key={pillar.title} className="panel p-5">
            <span
              aria-hidden
              className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100"
            >
              <Icon className="size-5" name={pillar.icon} />
            </span>
            <h2 className="mt-4 text-base font-semibold text-campus-ink">{pillar.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-campus-ink/65">
              {pillar.description}
            </p>
          </section>
        ))}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="panel p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
              >
                <Icon className="size-5" name="clipboardList" />
              </span>
              <div>
                <h2 className="font-display text-xl text-campus-ink">Before you meet</h2>
                <p className="mt-1 text-sm text-campus-ink/60">
                  Five checkpoints for a smooth, low-risk handover.
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {MEETUP_CHECKLIST.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-campus-ink/75">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                    <Icon className="size-3" name="check" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="panel p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-lg text-campus-ink">
                <Icon className="size-5 text-brand-600" name="mapPin" />
                Good meetup spots
              </h2>
              <ul className="mt-4 divide-y divide-line">
                {SAFE_SPOTS.map((spot) => (
                  <li key={spot.name} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-campus-ink">{spot.name}</p>
                      <p className="mt-0.5 text-xs text-campus-ink/55">{spot.note}</p>
                    </div>
                    <Icon className="mt-1 size-4 shrink-0 text-campus-ink/30" name="building" />
                  </li>
                ))}
              </ul>
            </section>

            <section className="panel p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-lg text-campus-ink">
                <Icon className="size-5 text-amber-600" name="alertTriangle" />
                Prohibited items
              </h2>
              <ul className="mt-4 space-y-2.5">
                {PROHIBITED_ITEMS.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-campus-ink/70">
                    <Icon className="mt-0.5 size-4 shrink-0 text-amber-600" name="x" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="panel p-5 sm:p-6">
            <h2 className="font-display text-xl text-campus-ink">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-line">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-campus-ink [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Icon
                      className="size-4 shrink-0 text-campus-ink/45 transition group-open:rotate-180"
                      name="chevronDown"
                    />
                  </summary>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-campus-ink/65">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-rose-600" name="phone" />
              Need help right now?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-campus-ink/65">
              If you feel unsafe or an exchange turns hostile, leave the area and contact campus
              security or local emergency services immediately.
            </p>
            <p className="mt-3 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              Campus security · Local emergency line
            </p>
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="flag" />
              How reporting works
            </h2>
            <ol className="mt-3 space-y-3">
              <li className="flex gap-3 text-sm text-campus-ink/70">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-[11px] font-semibold text-campus-ink ring-1 ring-line">
                  1
                </span>
                Sign in and open the listing you want to flag.
              </li>
              <li className="flex gap-3 text-sm text-campus-ink/70">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-[11px] font-semibold text-campus-ink ring-1 ring-line">
                  2
                </span>
                Choose “Report listing” and pick the closest reason.
              </li>
              <li className="flex gap-3 text-sm text-campus-ink/70">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-[11px] font-semibold text-campus-ink ring-1 ring-line">
                  3
                </span>
                Moderators review the report and act on rule breaks.
              </li>
            </ol>
            <Link
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
              to={ROUTES.browse}
            >
              Find a listing to review
              <Icon className="size-4" name="arrowRight" />
            </Link>
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="shield" />
              Account safety
            </h2>
            <ul className="mt-3 space-y-2.5">
              {ACCOUNT_TIPS.map((tip) => (
                <li key={tip} className="flex gap-2 text-xs leading-relaxed text-campus-ink/65">
                  <Icon className="mt-0.5 size-3.5 shrink-0 text-brand-600" name="check" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
              <Icon className="size-4 text-brand-600" name="fileText" />
              Policies
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-campus-ink/60">
              The rules and commitments that apply when you use the marketplace.
            </p>
            <ul className="mt-3 space-y-1">
              {POLICY_DOCUMENTS.map((policy) => (
                <li key={policy.route}>
                  <Link
                    className="flex min-h-9 items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs font-medium text-campus-ink/75 transition hover:bg-surface-subtle hover:text-campus-ink"
                    to={policy.route}
                  >
                    {policy.title}
                    <Icon className="size-3.5 text-campus-ink/35" name="chevronRight" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
