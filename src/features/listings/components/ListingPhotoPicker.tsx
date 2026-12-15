import { Button } from "@heroui/react";
import { useState, type DragEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { MAX_LISTING_IMAGES, MIN_LISTING_IMAGES } from "@/constants/app.constants";
import type { ListingImage } from "@/features/listings/types/listing.interfaces";
import { formatImageSize } from "@/utils/image.utils";

export type ListingPhotoPreview = {
  readonly id: string;
  readonly file: File;
  readonly url: string;
};

type ListingPhotoPickerProps = {
  readonly retainedImages: readonly ListingImage[];
  readonly previews: readonly ListingPhotoPreview[];
  readonly isPreparing: boolean;
  readonly onAddFiles: (files: readonly File[]) => void;
  readonly onRemovePreview: (id: string) => void;
  readonly onRemoveRetained: (storagePath: string) => void;
};

export function ListingPhotoPicker({
  retainedImages,
  previews,
  isPreparing,
  onAddFiles,
  onRemovePreview,
  onRemoveRetained,
}: ListingPhotoPickerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const total = retainedImages.length + previews.length;
  const canAdd = total < MAX_LISTING_IMAGES && !isPreparing;

  const takeFiles = (list: FileList | null) => {
    if (!list || list.length === 0) {
      return;
    }
    onAddFiles(Array.from(list));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    takeFiles(event.dataTransfer.files);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-campus-ink">Photos</p>
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-campus-ink/65">
            Add at least {MIN_LISTING_IMAGES} photo, up to {MAX_LISTING_IMAGES}. Photos are
            resized and saved as WebP before upload. The first photo is the cover.
          </p>
        </div>
        <p className="shrink-0 rounded-md border border-line bg-surface-subtle px-2 py-0.5 text-xs font-semibold tabular-nums text-campus-ink/70">
          {total}/{MAX_LISTING_IMAGES}
        </p>
      </div>

      <div
        className={`grid grid-cols-2 gap-3 sm:max-w-md ${isDragging ? "rounded-xl outline outline-2 outline-offset-4 outline-brand-500" : ""}`}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDrop={handleDrop}
      >
        {retainedImages.map((image) => (
          <figure key={image.storagePath} className="relative overflow-hidden rounded-xl">
            <img
              alt={image.altText}
              className="aspect-[4/3] w-full object-cover"
              height={240}
              src={image.url}
              width={320}
            />
            <Button
              aria-label={`Remove ${image.altText}`}
              className="absolute right-2 top-2 size-10 min-w-10 rounded-full bg-white/95 px-0 text-campus-ink shadow-sm"
              size="sm"
              variant="secondary"
              onPress={() => onRemoveRetained(image.storagePath)}
            >
              <Icon className="size-4" name="x" />
            </Button>
          </figure>
        ))}
        {previews.map((preview) => (
          <figure key={preview.id} className="relative overflow-hidden rounded-xl">
            <img
              alt=""
              className="aspect-[4/3] w-full object-cover"
              height={240}
              src={preview.url}
              width={320}
            />
            <figcaption className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-medium tabular-nums text-campus-ink shadow-sm">
              WebP · {formatImageSize(preview.file.size)}
            </figcaption>
            <Button
              aria-label="Remove new photo"
              className="absolute right-2 top-2 size-10 min-w-10 rounded-full bg-white/95 px-0 text-campus-ink shadow-sm"
              size="sm"
              variant="secondary"
              onPress={() => onRemovePreview(preview.id)}
            >
              <Icon className="size-4" name="x" />
            </Button>
          </figure>
        ))}
        {canAdd ? (
          <label
            className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-surface-subtle px-4 text-center text-campus-ink transition hover:border-brand-500 hover:bg-brand-50 ${
              total === 0 ? "col-span-2 min-h-44" : "aspect-[4/3]"
            }`}
          >
            <input
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              multiple
              type="file"
              onChange={(event) => {
                takeFiles(event.target.files);
                event.target.value = "";
              }}
            />
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white text-campus-ink/65 ring-1 ring-line">
              <Icon className="size-4" name="upload" />
            </span>
            <span className="text-sm font-semibold">Add photo</span>
            <span className="text-xs text-campus-ink/55">JPEG, PNG, or WebP</span>
          </label>
        ) : null}
        {isPreparing ? (
          <p className="col-span-2 text-sm text-campus-ink" role="status">
            Compressing photo to WebP…
          </p>
        ) : null}
      </div>
    </div>
  );
}
