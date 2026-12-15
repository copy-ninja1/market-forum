import { Link } from "react-router-dom";
import { APP_NAME } from "@/constants/app.constants";
import { ROUTES } from "@/constants/route.constants";
import { BrandMark } from "@/components/layout/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/features/auth/hooks/useAuth";

const CURRENT_YEAR = new Date().getFullYear();

const linkClass =
  "inline-flex min-h-9 items-center gap-2 rounded-sm text-sm text-white/70 transition hover:text-white";

type AppFooterProps = {
  readonly withBottomNav?: boolean;
};

export function AppFooter({ withBottomNav = true }: AppFooterProps) {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <footer className="mt-auto bg-campus-ink text-campus-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 pb-2 pt-10 md:grid-cols-2 md:gap-10 md:px-6 md:py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 max-w-sm md:col-span-2 lg:col-span-1">
          <Link to={ROUTES.home} className="flex w-fit items-center gap-2.5 rounded-md">
            <BrandMark className="bg-white text-campus-ink" />
            <span className="font-display text-lg text-white">{APP_NAME}</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            A structured campus marketplace for buying and selling textbooks, electronics,
            and dorm essentials. Contact sellers directly — no checkout or delivery handled.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/65">
            <Icon className="size-4 text-emerald-400" name="shieldCheck" />
            Moderated reports · community listings
          </p>
        </div>

        <nav aria-label="Marketplace" className="space-y-2">
          <p className="meta-label-light">Marketplace</p>
          <ul className="space-y-1">
            <li>
              <Link className={linkClass} to={ROUTES.browse}>
                Browse listings
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.createListing}>
                Post an item
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.safety}>
                Trust &amp; safety
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Account" className="space-y-2">
          <p className="meta-label-light">Account</p>
          <ul className="space-y-1">
            {isAuthenticated ? (
              <>
                <li>
                  <Link className={linkClass} to={ROUTES.dashboard}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.myListings}>
                    My listings
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.profile}>
                    Profile settings
                  </Link>
                </li>
                {isAdmin ? (
                  <li>
                    <Link className={linkClass} to={ROUTES.adminOverview}>
                      Admin console
                    </Link>
                  </li>
                ) : null}
              </>
            ) : (
              <>
                <li>
                  <Link className={linkClass} to={ROUTES.signIn}>
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.signUp}>
                    Create an account
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.passwordReset}>
                    Reset password
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>

        <nav aria-label="Legal" className="space-y-2">
          <p className="meta-label-light">Legal &amp; policies</p>
          <ul className="space-y-1">
            <li>
              <Link className={linkClass} to={ROUTES.privacy}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.terms}>
                Terms of service
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.cookies}>
                Cookie policy
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.acceptableUse}>
                Acceptable use
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 space-y-2.5 text-sm text-white/65 md:col-span-1">
          <p className="meta-label-light">Before you meet</p>
          <p className="leading-relaxed">
            Listings are posted by community members. They are not identity-verified and this
            marketplace does not handle payment, escrow, or delivery.
          </p>
          <p className="leading-relaxed">
            Meet in a public campus place and keep the conversation on the contact method shown.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={`mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-4 text-xs text-white/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:px-6 ${
            withBottomNav
              ? "pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-4"
              : "pb-4"
          }`}
        >
          <p>
            © {CURRENT_YEAR} {APP_NAME}. Listings are created by students.
          </p>
          <nav aria-label="Legal policies" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link className="inline-flex min-h-8 items-center transition hover:text-white" to={ROUTES.privacy}>
              Privacy
            </Link>
            <Link className="inline-flex min-h-8 items-center transition hover:text-white" to={ROUTES.terms}>
              Terms
            </Link>
            <Link className="inline-flex min-h-8 items-center transition hover:text-white" to={ROUTES.cookies}>
              Cookies
            </Link>
            <Link
              className="inline-flex min-h-8 items-center transition hover:text-white"
              to={ROUTES.acceptableUse}
            >
              Acceptable use
            </Link>
          </nav>
          <p className="inline-flex items-center gap-2">
            <Icon className="size-3.5" name="shield" />
            Built for campus communities
          </p>
        </div>
      </div>
    </footer>
  );
}
