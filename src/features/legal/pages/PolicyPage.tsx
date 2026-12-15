import { PolicyDocument } from "@/features/legal/components/PolicyDocument";
import type { PolicyDocumentContent } from "@/features/legal/types/legal.types";
import { DocumentHead, policyPageSeo, useSiteSeoConfig } from "@/seo";

export function PolicyPage({ policy }: { readonly policy: PolicyDocumentContent }) {
  const { appName, siteUrl } = useSiteSeoConfig();
  return (
    <>
      <DocumentHead seo={policyPageSeo(siteUrl, appName, policy)} />
      <PolicyDocument policy={policy} />
    </>
  );
}
