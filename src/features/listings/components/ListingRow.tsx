import { Link } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import { CONDITION_LABELS } from "@/constants/listing.constants";
import { listingDetailsPath } from "@/constants/route.constants";
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge";
import type { ListingCardProps } from "@/features/listings/types/listing.interfaces";
import { formatMoney } from "@/utils/currency.utils";
import { formatRelativeDate } from "@/utils/date.utils";

export function ListingRow({ listing }: ListingCardProps) {
  const cover = listing.images[0];
  const detailPath = listingDetailsPath(listing.id);

  return (
    <article>
      <Link
        className="group flex flex-col gap-4 rounded-xl border border-line bg-white p-3.5 transition hover:border-line-strong hover:shadow-sm sm:flex-row sm:items-center sm:p-4"
        to={detailPath}
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-campus-mist sm:size-28">
          {cover ? (
            <img
              alt={cover.altText}
              className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
              decoding="async"
              height={220}
              loading="lazy"
              src={cover.url}
              width={300}
            />
          ) : (
            <div className="flex size-full items-center justify-center text-campus-ink/35">
              <Icon className="size-7" name="image" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[15px] font-semibold text-campus-ink transition-colors group-hover:text-brand-700">
              {listing.title}
            </h2>
            <ListingStatusBadge status={listing.status} />
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-campus-ink/60">
            {listing.description}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-campus-ink/55">
            <span className="inline-flex items-center gap-1">
              <Icon className="size-3.5" name="folder" />
              {listing.categoryName}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon className="size-3.5" name="mapPin" />
              {listing.locationLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <Icon className="size-3.5" name="clock" />
              {formatRelativeDate(listing.createdAt)}
            </span>
            <span>{CONDITION_LABELS[listing.condition]}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
          <p className="text-lg font-semibold tabular-nums text-campus-ink">
            {formatMoney(listing.price, listing.currencyCode)}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-700">
            View listing
            <Icon className="size-3.5" name="arrowRight" />
          </span>
        </div>
      </Link>
    </article>
  );
}
