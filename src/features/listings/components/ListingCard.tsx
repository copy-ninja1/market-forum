import { Link } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import { CONDITION_LABELS } from "@/constants/listing.constants";
import { listingDetailsPath } from "@/constants/route.constants";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import type { ListingCardProps } from "@/features/listings/types/listing.interfaces";
import { formatMoney } from "@/utils/currency.utils";

export function ListingCard({ listing }: ListingCardProps) {
  const cover = listing.images[0];
  const detailPath = listingDetailsPath(listing.id);

  return (
    <article className="h-full">
      <Link
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-200 active:scale-[0.985] sm:hover:-translate-y-0.5 sm:hover:border-line-strong sm:hover:shadow-[0_12px_32px_-18px_oklch(0.2_0.03_260/0.38)]"
        to={detailPath}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-campus-mist">
          {cover ? (
            <img
              alt={cover.altText}
              className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
              decoding="async"
              height={360}
              loading="lazy"
              src={cover.url}
              width={480}
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-surface-subtle text-campus-ink/35">
              <Icon className="size-9 sm:size-10" name="image" />
            </div>
          )}
          <div className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5">
            <ListingStatusBadge
              className="bg-white/95 px-2 text-[11px] shadow-sm backdrop-blur-sm sm:px-2.5 sm:text-xs"
              status={listing.status}
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1 p-3 sm:gap-1.5 sm:p-4">
          <p className="text-[15px] font-semibold tabular-nums tracking-tight text-campus-ink sm:text-lg">
            {formatMoney(listing.price, listing.currencyCode)}
          </p>
          <h2 className="line-clamp-2 text-[13px] font-medium leading-snug text-campus-ink transition-colors group-hover:text-brand-700 sm:text-[15px]">
            {listing.title}
          </h2>
          <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-1.5 text-[11px] text-campus-ink/60 sm:gap-x-3 sm:text-xs">
            <span className="inline-flex min-w-0 items-center gap-1">
              <Icon className="size-3 shrink-0 sm:size-3.5" name="mapPin" />
              <span className="truncate">{listing.locationLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span aria-hidden className="size-1 rounded-full bg-campus-ink/25" />
              {CONDITION_LABELS[listing.condition]}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
