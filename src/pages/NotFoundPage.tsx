import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { MARKET_IMAGES } from "@/constants/marketing.constants";
import { ROUTES } from "@/constants/route.constants";
import { DocumentHead, notFoundPageSeo, useSiteSeoConfig } from "@/seo";

export function NotFoundPage() {
  const navigate = useNavigate();
  const { appName, siteUrl } = useSiteSeoConfig();
  return (
    <section className="relative grid items-center gap-8 overflow-hidden rounded-2xl bg-campus-ink text-campus-paper lg:grid-cols-2">
      <DocumentHead seo={notFoundPageSeo(siteUrl, appName)} />
      <div className="app-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative px-6 py-12 md:px-10 md:py-16">
        <Badge className="border-white/15 bg-white/10 text-white/85" tone="neutral">
          404 · Page not found
        </Badge>
        <h1 className="font-display mt-4 text-4xl tracking-tight sm:text-5xl">
          This page took the day off.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
          The page you requested does not exist or may have moved. The marketplace board is still
          open for browsing.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            className="min-h-10 bg-white text-campus-ink"
            variant="secondary"
            onPress={() => navigate(ROUTES.home)}
          >
            <Icon className="size-4" name="home" />
            Back to home
          </Button>
          <Button
            className="min-h-10 border border-white/20 bg-white/10 text-white"
            variant="secondary"
            onPress={() => navigate(ROUTES.browse)}
          >
            <Icon className="size-4" name="search" />
            Browse listings
          </Button>
        </div>
      </div>
      <img
        alt=""
        className="relative h-60 w-full object-cover opacity-90 lg:h-full lg:min-h-[360px]"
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
