import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/route.constants";
import { DocumentHead, forbiddenPageSeo, useSiteSeoConfig } from "@/seo";

export function ForbiddenPage() {
  const navigate = useNavigate();
  const { appName, siteUrl } = useSiteSeoConfig();
  return (
    <section className="panel relative mx-auto max-w-2xl overflow-hidden px-6 py-14 text-center md:px-12">
      <DocumentHead seo={forbiddenPageSeo(siteUrl, appName)} />
      <div className="app-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative">
        <span
          aria-hidden
          className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-100"
        >
          <Icon className="size-7" name="shield" />
        </span>
        <div className="mt-4 flex justify-center">
          <Badge tone="danger">403 · Restricted</Badge>
        </div>
        <h1 className="font-display mt-3 text-3xl tracking-tight text-campus-ink sm:text-4xl">
          Access denied
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-campus-ink/65">
          Admin tools are limited to moderator accounts. A profile edit cannot grant that access.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="primary" onPress={() => navigate(ROUTES.home)}>
            <Icon className="size-4" name="home" />
            Back to home
          </Button>
          <Button variant="secondary" onPress={() => navigate(ROUTES.browse)}>
            <Icon className="size-4" name="search" />
            Browse listings
          </Button>
        </div>
      </div>
    </section>
  );
}
