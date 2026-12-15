import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ParallaxLayer } from "@/components/marketing/ParallaxLayer";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  MARKET_IMAGES,
  MARKET_LANES,
  POPULAR_SEARCHES,
} from "@/constants/marketing.constants";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { DocumentHead, homePageSeo, useSiteSeoConfig } from "@/seo";

const HERO_FEATURES: readonly {
  readonly icon: IconName;
  readonly title: string;
  readonly copy: string;
}[] = [
  {
    icon: "mail",
    title: "Direct contact",
    copy: "No checkout, fees, or delivery promises. You talk to the seller.",
  },
  {
    icon: "clipboardList",
    title: "Structured listings",
    copy: "Price, condition, location, and photos sit in one consistent listing.",
  },
  {
    icon: "shieldCheck",
    title: "Moderated reports",
    copy: "Suspicious posts can be flagged for an administrator to review.",
  },
  {
    icon: "sparkles",
    title: "Free to post",
    copy: "Publish what you are done with and manage it from your workspace.",
  },
];

const STEPS = [
  {
    index: "01",
    icon: "search" as const,
    title: "Search the board",
    copy: "Filter by category and availability, then sort by price. Every public listing shows the details in the same place.",
  },
  {
    index: "02",
    icon: "mail" as const,
    title: "Contact the seller",
    copy: "Use the email, phone, or note the seller chose to publish. There is no in-app checkout.",
  },
  {
    index: "03",
    icon: "shieldCheck" as const,
    title: "Close it on campus",
    copy: "Meet in a public spot, then the owner can mark the listing sold or take it down.",
  },
] as const;

const SELLER_POINTS = [
  {
    image: MARKET_IMAGES.headphones,
    title: "Show the item",
    copy: "Up to two photos, checked for type and size.",
  },
  {
    image: MARKET_IMAGES.desk,
    title: "Name the campus spot",
    copy: "A location label helps buyers know where to meet.",
  },
  {
    image: MARKET_IMAGES.sneakers,
    title: "Update the status",
    copy: "Mark it sold or unavailable when it is gone.",
  },
] as const;

export function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { appName, siteUrl } = useSiteSeoConfig();
  const [query, setQuery] = useState("");
  const postTarget = isAuthenticated ? ROUTES.createListing : ROUTES.signIn;

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `${ROUTES.browse}?q=${encodeURIComponent(term)}` : ROUTES.browse);
  };

  return (
    <div>
      <DocumentHead seo={homePageSeo(siteUrl, appName)} />

      <section className="relative isolate overflow-hidden bg-campus-ink text-white">
        <ParallaxLayer className="absolute -inset-y-40 inset-x-0" speed={0.16}>
          <img
            alt=""
            className="size-full object-cover opacity-60"
            decoding="async"
            fetchPriority="high"
            height={1400}
            sizes="100vw"
            src={MARKET_IMAGES.hero.src}
            srcSet={MARKET_IMAGES.hero.srcSet}
            width={2000}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-campus-ink via-campus-ink/85 to-campus-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-campus-ink/90 via-transparent to-campus-ink/40" />
        <div className="app-grid absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 md:px-6 md:pb-32 md:pt-24">
          <h1 className="font-display mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Sell what you are done with. Find what you need next.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:mt-5 sm:text-base md:text-lg">
            A structured campus board for textbooks, gear, and dorm essentials —
            with a price, a condition, and a way to reach the person who posted
            it.
          </p>

          <form className="mt-6 max-w-2xl sm:mt-8" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="home-search">
              Search listings
            </label>
            <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white p-1.5 shadow-2xl sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-2 pl-3">
                <Icon
                  className="size-5 shrink-0 text-campus-ink/40"
                  name="search"
                />
                <input
                  className="h-11 w-full bg-transparent pr-3 text-base text-campus-ink outline-none placeholder:text-campus-ink/45"
                  id="home-search"
                  placeholder="Search textbooks, bikes, desks…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <button
                className="h-11 shrink-0 rounded-lg bg-campus-leaf px-5 text-sm font-semibold text-white transition hover:bg-campus-leaf-deep"
                type="submit"
              >
                Search listings
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-white/55">Popular</span>
              {POPULAR_SEARCHES.map((term) => (
                <Link
                  key={term}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/10 bg-white/10 px-3.5 text-xs font-medium text-white/85 transition hover:bg-white/20"
                  to={`${ROUTES.browse}?q=${encodeURIComponent(term)}`}
                >
                  {term}
                </Link>
              ))}
            </div>
          </form>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-campus-ink transition hover:bg-white/90"
              to={ROUTES.browse}
            >
              Browse the board
              <Icon className="size-4" name="arrowRight" />
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              state={
                isAuthenticated ? undefined : { from: ROUTES.createListing }
              }
              to={postTarget}
            >
              {isAuthenticated ? "Post a listing" : "Sign in to post"}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-sm min-[420px]:grid-cols-2 lg:grid-cols-4">
          {HERO_FEATURES.map((feature) => (
            <article key={feature.title} className="bg-white p-4 sm:p-5">
              <span
                aria-hidden
                className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100"
              >
                <Icon className="size-4" name={feature.icon} />
              </span>
              <h2 className="mt-3 text-sm font-semibold text-campus-ink">
                {feature.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-campus-ink/60">
                {feature.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Browse categories</p>
            <h2 className="font-display mt-2 text-2xl tracking-tight text-campus-ink sm:text-3xl">
              What students trade most
            </h2>
          </div>
          <Link
            className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-600"
            to={ROUTES.browse}
          >
            View all listings
            <Icon className="size-4" name="arrowRight" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
          {MARKET_LANES.map((lane) => (
            <li key={lane.title}>
              <Link
                className="group block overflow-hidden rounded-xl border border-line bg-white transition active:scale-[0.985] sm:hover:-translate-y-0.5 sm:hover:border-line-strong sm:hover:shadow-md"
                to={`${ROUTES.browse}?q=${encodeURIComponent(lane.query)}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-campus-mist sm:aspect-[16/10]">
                  <img
                    alt=""
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                    decoding="async"
                    height={600}
                    loading="lazy"
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 47vw, 45vw"
                    src={lane.image.src}
                    srcSet={lane.image.srcSet}
                    width={960}
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm text-campus-ink sm:text-base">
                      {lane.title}
                    </h3>
                    <Icon
                      className="size-4 shrink-0 text-campus-ink/35 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                      name="arrowRight"
                    />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-campus-ink/60 sm:text-sm">
                    {lane.caption}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="font-display mt-2 text-2xl tracking-tight text-campus-ink sm:text-3xl">
              From posting to pick-up in three steps
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-campus-ink/60 md:text-[15px]">
              The marketplace keeps every listing consistent so buyers can
              compare quickly and sellers can keep details current.
            </p>
          </div>

          <ol className="mt-7 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <li
                key={step.index}
                className="rounded-xl border border-line bg-campus-paper p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden
                    className="inline-flex size-10 items-center justify-center rounded-lg bg-white text-brand-700 ring-1 ring-line"
                  >
                    <Icon className="size-5" name={step.icon} />
                  </span>
                  <span className="font-mono text-xs font-semibold text-campus-ink/35">
                    {step.index}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-campus-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-campus-ink/60">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-campus-ink text-white">
        <ParallaxLayer className="absolute -inset-y-40 inset-x-0" speed={0.12}>
          <img
            alt=""
            className="size-full object-cover opacity-35"
            decoding="async"
            height={1100}
            loading="lazy"
            sizes="100vw"
            src={MARKET_IMAGES.quad.src}
            srcSet={MARKET_IMAGES.quad.srcSet}
            width={1800}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-campus-ink via-campus-ink/90 to-campus-ink/55" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="meta-label-light">For sellers</p>
            <h2 className="font-display mt-3 max-w-xl text-3xl tracking-tight text-white sm:text-4xl">
              Clear the room before the next move-out.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/70">
              A listing takes a title, price, category, condition, location, and
              the contact method you are comfortable sharing. Buyers reach you
              directly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-campus-ink transition hover:bg-white/90"
                state={
                  isAuthenticated ? undefined : { from: ROUTES.createListing }
                }
                to={postTarget}
              >
                <Icon className="size-4" name="plus" />
                {isAuthenticated
                  ? "Post a listing"
                  : "Create an account to post"}
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
                to={ROUTES.safety}
              >
                Safety guidelines
              </Link>
            </div>
          </div>

          <ul className="grid content-end gap-3 text-sm">
            {SELLER_POINTS.map((point) => (
              <li
                key={point.title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm"
              >
                <img
                  alt=""
                  className="size-14 shrink-0 rounded-lg object-cover"
                  decoding="async"
                  height={56}
                  loading="lazy"
                  sizes="56px"
                  src={point.image.src}
                  srcSet={point.image.srcSet}
                  width={56}
                />
                <div>
                  <p className="font-semibold text-white">{point.title}</p>
                  <p className="mt-0.5 text-white/65">{point.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!isAuthenticated ? (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <div className="panel flex flex-col items-start gap-5 px-6 py-7 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow">Get started</p>
              <h2 className="font-display mt-1.5 text-2xl tracking-tight text-campus-ink">
                Ready to clear some space?
              </h2>
              <p className="mt-1 text-sm text-campus-ink/60">
                Create a free account to post your first listing and track it
                from your workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-white px-5 text-sm font-semibold text-campus-ink transition hover:bg-surface-subtle"
                to={ROUTES.browse}
              >
                Browse listings
              </Link>
              <button
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-campus-leaf px-5 text-sm font-semibold text-white transition hover:bg-campus-leaf-deep"
                type="button"
                onClick={() => navigate(ROUTES.signUp)}
              >
                Create an account
                <Icon className="size-4" name="arrowRight" />
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
