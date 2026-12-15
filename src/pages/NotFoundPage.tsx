import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { MARKET_IMAGES } from "@/constants/marketing.constants";
import { ROUTES } from "@/constants/route.constants";
import { DocumentHead, notFoundPageSeo, useSiteSeoConfig } from "@/seo";

export function NotFoundPage() {
  const navigate = useNavigate();
  const { appName, siteUrl } = useSiteSeoConfig();
  return (
    <section className="grid items-center gap-8 overflow-hidden rounded-3xl bg-campus-ink text-campus-paper lg:grid-cols-2">
      <DocumentHead seo={notFoundPageSeo(siteUrl, appName)} />
      <div className="px-6 py-12 md:px-10">
        <p className="meta-label-light">404</p>
        <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
          The page you requested does not exist or may have moved. The marketplace board is still
          open.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button className="bg-white text-campus-ink" variant="secondary" onPress={() => navigate(ROUTES.home)}>
            Back to home
          </Button>
          <Button
            className="bg-white/10 text-white"
            variant="tertiary"
            onPress={() => navigate(ROUTES.browse)}
          >
            Browse listings
          </Button>
        </div>
      </div>
      <img
        alt=""
        className="h-64 w-full object-cover lg:h-full"
        decoding="async"
        height={720}
        loading="lazy"
        sizes="(min-width: 1024px) 50vw, 100vw"
        src={MARKET_IMAGES.quad.src}
        srcSet={MARKET_IMAGES.quad.srcSet}
        width={900}
      />
    </section>
  );
}
