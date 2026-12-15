import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { ROUTES } from "@/constants/route.constants";
import { DocumentHead, forbiddenPageSeo, useSiteSeoConfig } from "@/seo";

export function ForbiddenPage() {
  const navigate = useNavigate();
  const { appName, siteUrl } = useSiteSeoConfig();
  return (
    <section className="panel mx-auto max-w-2xl px-6 py-14 text-center md:px-12">
      <DocumentHead seo={forbiddenPageSeo(siteUrl, appName)} />
      <p className="eyebrow">Restricted</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight text-campus-ink sm:text-5xl">
        Access denied
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-campus-ink/75">
        Admin tools are limited to moderator accounts. A profile edit cannot grant that access.
      </p>
      <div className="mt-8 flex justify-center">
        <Button variant="primary" onPress={() => navigate(ROUTES.home)}>
          Back to home
        </Button>
      </div>
    </section>
  );
}
