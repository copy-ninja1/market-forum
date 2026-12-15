import { Link } from "react-router-dom";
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
        className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-campus-ink/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-32px_oklch(0.22_0.04_255/0.55)]"
        to={detailPath}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-campus-mist">
          {cover ? (
            <img
              alt={cover.altText}
              className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
              decoding="async"
              height={480}
              loading="lazy"
              src={cover.url}
              width={384}
            />
          ) : (
            <div className="flex size-full items-end bg-[radial-gradient(circle_at_30%_20%,oklch(0.93_0.02_88),oklch(0.86_0.02_88))] p-4">
              <span className="font-display text-2xl text-campus-ink/60">
                No photo
              </span>
            </div>
          )}
          <div className="absolute left-3 top-3">
            <ListingStatusBadge status={listing.status} />
          </div>
          <p className="absolute bottom-2 left-2 rounded-full bg-campus-paper/95 px-2.5 py-1 text-xs font-semibold text-campus-ink sm:bottom-3 sm:left-3 sm:px-3 sm:text-sm">
            {formatMoney(listing.price, listing.currencyCode)}
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-2 px-3 py-3 sm:px-4 sm:py-4">
          <h2 className="font-display line-clamp-2 text-base leading-snug tracking-tight text-campus-ink sm:text-xl">
            {listing.title}
          </h2>
          <p className="mt-auto truncate text-xs text-campus-ink/70 sm:text-sm">
            {listing.categoryName} · {listing.locationLabel}
          </p>
        </div>
      </Link>
    </article>
  );
}
