import { Link, Outlet } from "react-router-dom";
import { APP_NAME } from "@/constants/app.constants";
import { MARKET_IMAGES } from "@/constants/marketing.constants";
import { ROUTES } from "@/constants/route.constants";
import { BrandMark } from "@/components/layout/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { ParallaxLayer } from "@/components/marketing/ParallaxLayer";
import { useScrollToTop } from "@/hooks/useScrollToTop";

const BENEFITS = [
  {
    icon: "tag" as const,
    title: "Publish structured listings",
    copy: "Price, condition, location, photos, and the contact method you choose.",
  },
  {
    icon: "layoutDashboard" as const,
    title: "Manage everything in one place",
    copy: "Track active, sold, and unavailable items from your seller workspace.",
  },
  {
    icon: "shieldCheck" as const,
    title: "Moderated community board",
    copy: "Report suspicious or misleading posts for administrator review.",
  },
];

export function AuthLayout() {
  useScrollToTop();

  return (
    <div className="min-h-dvh bg-campus-paper lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <aside className="relative hidden overflow-hidden bg-campus-ink lg:flex lg:flex-col">
        <ParallaxLayer className="absolute -inset-y-32 inset-x-0" speed={0.1}>
          <img
            alt=""
            className="size-full object-cover opacity-45"
            decoding="async"
            height={1200}
            sizes="50vw"
            src={MARKET_IMAGES.auth.src}
            srcSet={MARKET_IMAGES.auth.srcSet}
            width={900}
          />
        </ParallaxLayer>
        <div className="app-grid absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-campus-ink via-campus-ink/80 to-campus-ink/55" />

        <div className="relative flex h-full flex-col justify-between p-10 text-white xl:p-14">
          <Link to={ROUTES.home} className="flex w-fit items-center gap-2.5 rounded-lg">
            <BrandMark className="bg-white text-campus-ink" />
            <span className="font-display text-lg text-white">{APP_NAME}</span>
          </Link>

          <div className="max-w-md">
            <p className="meta-label-light">Campus marketplace</p>
            <p className="font-display mt-3 text-4xl leading-[1.1] text-white xl:text-[2.75rem]">
              A clearer way to pass things on.
            </p>
            <ul className="mt-8 space-y-5">
              {BENEFITS.map((benefit) => (
                <li key={benefit.title} className="flex gap-3.5">
                  <span
                    aria-hidden
                    className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white"
                  >
                    <Icon className="size-4" name={benefit.icon} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{benefit.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/65">{benefit.copy}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-white/45">
            Direct seller contact. No in-app checkout or delivery.
          </p>
        </div>
      </aside>

      <div className="relative flex min-h-dvh flex-col px-4 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-8 md:px-14">
        <div className="flex items-center justify-between gap-3">
          <Link
            to={ROUTES.home}
            className="flex min-w-0 w-fit items-center gap-2.5 rounded-lg text-campus-ink lg:hidden"
          >
            <BrandMark />
            <span className="font-display truncate text-[15px] sm:text-base">{APP_NAME}</span>
          </Link>
          <Link
            aria-label="Back to marketplace"
            className="ml-auto inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-campus-ink/65 transition hover:bg-surface-subtle hover:text-campus-ink sm:w-auto sm:justify-start"
            to={ROUTES.home}
          >
            <Icon className="size-4 shrink-0" name="arrowLeft" />
            <span className="hidden sm:inline">Back to marketplace</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-6 sm:py-8">
          <div className="w-full max-w-md">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8">
              <Outlet />
            </div>
            <p className="mt-5 text-center text-xs leading-relaxed text-campus-ink/50">
              By continuing you agree to our{" "}
              <Link
                className="font-medium text-campus-ink/70 underline-offset-2 transition hover:text-campus-ink hover:underline"
                to={ROUTES.terms}
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                className="font-medium text-campus-ink/70 underline-offset-2 transition hover:text-campus-ink hover:underline"
                to={ROUTES.privacy}
              >
                Privacy Policy
              </Link>
              . Meet in public campus spaces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
