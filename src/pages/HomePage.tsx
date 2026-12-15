import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { ParallaxLayer } from "@/components/marketing/ParallaxLayer";
import { APP_NAME } from "@/constants/app.constants";
import {
  MARKET_IMAGES,
  MARKET_LANES,
  POPULAR_SEARCHES,
} from "@/constants/marketing.constants";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { DocumentHead, homePageSeo, useSiteSeoConfig } from "@/seo";

const STEPS = [
  {
    index: "01",
    title: "Search the board",
    copy: "Filter by category and availability, then sort by price. Every public listing shows the details in the same place.",
  },
  {
    index: "02",
    title: "Contact the seller",
    copy: "Use the email, phone, or note the seller chose to publish. There is no in-app checkout.",
  },
  {
    index: "03",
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
      <section className="relative isolate min-h-[68svh] overflow-hidden bg-campus-ink text-campus-paper md:min-h-[92vh]">
        <ParallaxLayer className="absolute -inset-y-40 inset-x-0" speed={0.16}>
          <img
            alt=""
            className="size-full object-cover"
            decoding="async"
            fetchPriority="high"
            height={1400}
            sizes="100vw"
            src={MARKET_IMAGES.hero.src}
            srcSet={MARKET_IMAGES.hero.srcSet}
            width={2000}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-campus-ink via-campus-ink/78 to-campus-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-campus-ink/80 via-transparent to-campus-ink/30" />

        <div className="relative mx-auto flex min-h-[68svh] max-w-7xl flex-col justify-end px-4 pb-12 pt-28 md:min-h-[92vh] md:px-6 md:pb-20 md:pt-36">
          <p className="meta-label-light">{APP_NAME}</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-[0.98] tracking-tight sm:text-5xl md:text-7xl md:leading-[0.95]">
            Sell what you are done with. Find what you need next.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            A campus board for textbooks, gear, and dorm essentials — with a
            price, a condition, and a way to reach the person who posted it.
          </p>

          <form className="mt-8 max-w-2xl" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="home-search">
              Search listings
            </label>
            <div className="flex flex-col gap-2 rounded-[1.75rem] bg-white p-2 shadow-2xl sm:flex-row sm:items-center sm:rounded-full">
              <input
                className="h-12 w-full rounded-full bg-transparent px-5 text-base text-campus-ink outline-none placeholder:text-campus-ink/65"
                id="home-search"
                placeholder="Search textbooks, bikes, desks…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button
                className="h-12 shrink-0 rounded-full bg-campus-ink px-6 text-sm font-semibold text-campus-paper transition hover:bg-campus-ink/90"
                type="submit"
              >
                Search listings
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-white/70">Popular</span>
              {POPULAR_SEARCHES.map((term) => (
                <Link
                  key={term}
                  className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-white/90 transition hover:bg-white/20"
                  to={`${ROUTES.browse}?q=${encodeURIComponent(term)}`}
                >
                  {term}
                </Link>
              ))}
            </div>
          </form>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-campus-ink transition hover:bg-white/90"
              to={ROUTES.browse}
            >
              Browse the board
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-base font-semibold text-white transition hover:bg-white/20"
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

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-3 md:px-6 md:py-10">
        {[
          [
            "Direct contact",
            "No checkout, fees, or delivery promises. You talk to the seller.",
          ],
          [
            "Same details every time",
            "Price, condition, location, and photos sit in one listing.",
          ],
          [
            "Moderated reports",
            "Suspicious posts can be flagged for an administrator to review.",
          ],
        ].map(([title, copy]) => (
          <article key={title} className="px-2 py-2 md:px-0">
            <h2 className="font-display text-2xl tracking-tight text-campus-ink">
              {title}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-campus-ink/75">
              {copy}
            </p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Start here</p>
            <h2 className="font-display mt-2 text-3xl tracking-tight text-campus-ink sm:text-4xl md:text-5xl">
              What students trade most
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-campus-ink/75">
            Browse a popular category to see what members are listing right
            now.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {MARKET_LANES.map((lane) => (
            <li key={lane.title}>
              <Link
                className="group block overflow-hidden rounded-2xl bg-campus-ink"
                to={`${ROUTES.browse}?q=${encodeURIComponent(lane.query)}`}
              >
                <div className="relative aspect-square overflow-hidden sm:aspect-[3/4]">
                  <img
                    alt=""
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                    decoding="async"
                    height={900}
                    loading="lazy"
                    sizes="(min-width: 1024px) 22vw, 48vw"
                    src={lane.image.src}
                    srcSet={lane.image.srcSet}
                    width={700}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-campus-ink via-campus-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-campus-paper sm:p-5">
                    <h3 className="font-display text-xl tracking-tight sm:text-3xl">
                      {lane.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 hidden text-sm text-white/85 sm:block">
                      {lane.caption}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:px-6 md:py-24 lg:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
            <ParallaxLayer
              className="absolute -inset-y-16 inset-x-0"
              speed={0.08}
            >
              <img
                alt="Students gathered around a table on campus"
                className="size-full object-cover"
                decoding="async"
                height={1000}
                loading="lazy"
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={MARKET_IMAGES.students.src}
                srcSet={MARKET_IMAGES.students.srcSet}
                width={1400}
              />
            </ParallaxLayer>
          </div>
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="font-display mt-2 text-3xl tracking-tight text-campus-ink sm:text-4xl md:text-5xl">
              From posting to pick-up in three steps
            </h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((step) => (
                <li
                  key={step.index}
                  className="grid grid-cols-[auto_1fr] gap-4"
                >
                  <span className="font-display text-2xl text-campus-copper">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-campus-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-campus-ink/75">
                      {step.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-campus-ink text-campus-paper">
        <ParallaxLayer className="absolute -inset-y-40 inset-x-0" speed={0.12}>
          <img
            alt=""
            className="size-full object-cover opacity-50"
            decoding="async"
            height={1100}
            loading="lazy"
            sizes="100vw"
            src={MARKET_IMAGES.quad.src}
            srcSet={MARKET_IMAGES.quad.srcSet}
            width={1800}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-campus-ink/65" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-20 md:grid-cols-[1.2fr_0.8fr] md:px-6 md:py-28">
          <div>
            <p className="meta-label-light">For sellers</p>
            <h2 className="font-display mt-3 max-w-xl text-3xl tracking-tight sm:text-4xl md:text-6xl">
              Clear the room before the next move-out.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
              A listing takes a title, price, category, condition, location, and
              the contact method you are comfortable sharing.
            </p>
            <div className="mt-8">
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-campus-ink transition hover:bg-white/90"
                state={
                  isAuthenticated ? undefined : { from: ROUTES.createListing }
                }
                to={postTarget}
              >
                {isAuthenticated
                  ? "Post a listing"
                  : "Create an account to post"}
              </Link>
            </div>
          </div>
          <ul className="grid content-end gap-3 text-sm">
            {SELLER_POINTS.map((point) => (
              <li
                key={point.title}
                className="flex gap-4 rounded-2xl bg-white/10 p-3 backdrop-blur-sm"
              >
                <img
                  alt=""
                  className="size-16 shrink-0 rounded-xl object-cover"
                  decoding="async"
                  height={64}
                  loading="lazy"
                  sizes="64px"
                  src={point.image.src}
                  srcSet={point.image.srcSet}
                  width={64}
                />
                <div>
                  <p className="font-semibold">{point.title}</p>
                  <p className="mt-1 text-white/80">{point.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!isAuthenticated ? (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <div className="panel flex flex-col items-start gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <h2 className="font-display text-2xl tracking-tight text-campus-ink md:text-3xl">
                Ready to clear some space?
              </h2>
              <p className="mt-1 text-sm text-campus-ink/75">
                Create a free account to post your first listing.
              </p>
            </div>
            <Button
              size="lg"
              variant="primary"
              onPress={() => {
                navigate(ROUTES.signUp);
              }}
            >
              Create an account
            </Button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
