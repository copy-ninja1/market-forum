import { Icon } from "@/components/ui/Icon";
import { LISTING_CURRENCY_CODE } from "@/constants/app.constants";
import { CONDITION_LABELS } from "@/constants/listing.constants";
import type { ListingDraft } from "@/features/listings/types/listing.interfaces";
import { formatMoney } from "@/utils/currency.utils";

type ListingDraftPreviewProps = {
  readonly draft: ListingDraft;
};

export function ListingDraftPreview({ draft }: ListingDraftPreviewProps) {
  const cover = draft.photoUrls[0];
  const title = draft.title.trim().length > 0 ? draft.title.trim() : "Your listing title";
  const place =
    draft.locationLabel.trim().length > 0 ? draft.locationLabel.trim() : "Campus location";
  const category = draft.categoryName.trim().length > 0 ? draft.categoryName.trim() : "Category";
  const priceLabel = Number.isFinite(draft.price)
    ? formatMoney(draft.price, LISTING_CURRENCY_CODE, "en-NG")
    : "Set a price";

  return (
    <aside aria-label="Listing preview">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg text-campus-ink">Live preview</h2>
        <span className="rounded-md border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-campus-ink/55">
          Buyer view
        </span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-campus-ink/60">
        This is how your card appears in the marketplace catalog.
      </p>

      <article className="mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-sm">
        <div className="relative aspect-[4/3] bg-campus-mist">
          {cover ? (
            <img alt="" className="size-full object-cover" height={360} src={cover} width={480} />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 text-campus-ink/35">
              <Icon className="size-9" name="image" />
              <span className="text-xs font-medium">Cover photo</span>
            </div>
          )}
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 shadow-sm">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
            Available
          </span>
        </div>
        <div className="space-y-1.5 p-4">
          <p className="text-lg font-semibold tabular-nums text-campus-ink">{priceLabel}</p>
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-campus-ink">{title}</h3>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-campus-ink/60">
            <span className="inline-flex items-center gap-1">
              <Icon className="size-3.5" name="mapPin" />
              {place}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon className="size-3.5" name="folder" />
              {category}
            </span>
            <span>{CONDITION_LABELS[draft.condition]}</span>
          </p>
          {draft.photoUrls.length > 1 ? (
            <p className="pt-1 text-xs tabular-nums text-campus-ink/50">
              {draft.photoUrls.length} photos attached
            </p>
          ) : null}
        </div>
      </article>
    </aside>
  );
}
