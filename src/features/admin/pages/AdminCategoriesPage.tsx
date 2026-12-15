import { Button, Description, Input, Label, TextArea, TextField } from "@heroui/react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FormError } from "@/components/feedback/FormError";
import { SuccessMessage } from "@/components/feedback/SuccessMessage";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { ROUTES } from "@/constants/route.constants";
import { categoryService } from "@/features/categories/services/categoryService";
import type { Category } from "@/features/categories/types/category.interfaces";
import { adminPageSeo, DocumentHead, useSiteSeoConfig } from "@/seo";
import { getErrorMessage } from "@/utils/error.utils";

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminCategoriesPage() {
  const { appName, siteUrl } = useSiteSeoConfig();
  const seo = adminPageSeo(siteUrl, appName, "/admin/categories", "Categories");
  const [categories, setCategories] = useState<readonly Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [slugTouched, setSlugTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const next = await categoryService.listAllCategories();
      setCategories(next);
    } catch (cause) {
      setLoadError(getErrorMessage(cause, "Could not load categories."));
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormSuccess(false);

    const parsedSort = Number.parseInt(sortOrder, 10);
    if (Number.isNaN(parsedSort)) {
      setFormError("Sort order must be a number.");
      return;
    }

    setIsSaving(true);
    try {
      await categoryService.createCategory({
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim(),
        sortOrder: parsedSort,
        isActive,
      });
      setFormSuccess(true);
      setName("");
      setSlug("");
      setDescription("");
      setSortOrder("0");
      setIsActive(true);
      setSlugTouched(false);
      await load();
    } catch (cause) {
      setFormError(getErrorMessage(cause, "Could not create category."));
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <>
        <DocumentHead seo={seo} />
        <LoadingState message="Loading categories…" />
      </>
    );
  }

  if (loadError) {
    return (
      <>
        <DocumentHead seo={seo} />
        <ErrorState message={loadError} onRetry={() => void load()} />
      </>
    );
  }

  const activeCount = categories.filter((category) => category.isActive).length;

  return (
    <div className="space-y-7">
      <DocumentHead seo={seo} />
      <PageHeader
        breadcrumbs={[
          { label: "Admin console", to: ROUTES.adminOverview },
          { label: "Categories" },
        ]}
        description="Categories power the browse filters and listing form. Only administrators can add them."
        eyebrow="Catalog administration"
        title="Categories"
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard hint="All categories in the catalog" icon="folder" label="Total" tone="brand" value={categories.length} />
        <StatCard hint="Shown to buyers and sellers" icon="check" label="Active" tone="success" value={activeCount} />
        <StatCard hint="Hidden from new listings" icon="eye" label="Hidden" tone="neutral" value={categories.length - activeCount} />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="panel min-w-0 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-campus-ink">All categories</h2>
              <p className="mt-0.5 text-xs text-campus-ink/55">
                Sorted by display order, then name.
              </p>
            </div>
            <Badge tone="neutral">{categories.length} total</Badge>
          </div>

          {categories.length === 0 ? (
            <div className="p-5">
              <EmptyState
                description="Run the seed script or create categories in the form."
                icon="folder"
                title="No categories yet"
              />
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {categories.map((category) => (
                <li
                  key={category.id}
                  className="flex flex-col gap-3 px-5 py-4 transition hover:bg-surface-subtle/50 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex min-w-0 gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100"
                    >
                      <Icon className="size-4" name="folder" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-campus-ink">{category.name}</p>
                        <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[11px] text-campus-ink/55 ring-1 ring-line">
                          /{category.slug}
                        </code>
                      </div>
                      {category.description ? (
                        <p className="mt-1 text-sm leading-relaxed text-campus-ink/60">
                          {category.description}
                        </p>
                      ) : null}
                      <p className="mt-1.5 text-xs text-campus-ink/45">
                        Sort order {category.sortOrder}
                      </p>
                    </div>
                  </div>
                  <Badge dot tone={category.isActive ? "success" : "neutral"}>
                    {category.isActive ? "Active" : "Hidden"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel min-w-0 p-5 xl:sticky xl:top-24 md:p-6">
          <div className="flex items-start gap-3 border-b border-line pb-4">
            <span
              aria-hidden
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100"
            >
              <Icon className="size-5" name="plus" />
            </span>
            <div>
              <h2 className="font-display text-lg text-campus-ink">Create category</h2>
              <p className="mt-0.5 text-xs text-campus-ink/55">
                New categories appear in browse filters right away.
              </p>
            </div>
          </div>

          <form className="mt-4 space-y-4" onSubmit={handleSubmit} noValidate>
            {formSuccess ? (
              <SuccessMessage message="Category is now available for listings." title="Created" />
            ) : null}
            {formError ? <FormError message={formError} /> : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <TextField fullWidth isRequired>
                <Label>Name</Label>
                <Input value={name} onChange={(event) => handleNameChange(event.target.value)} />
              </TextField>

              <TextField fullWidth isRequired>
                <Label>Slug</Label>
                <Input
                  value={slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    setSlug(event.target.value);
                  }}
                />
                <Description className="text-xs text-campus-ink/55">
                  URL-safe identifier.
                </Description>
              </TextField>
            </div>

            <TextField fullWidth>
              <Label>Description</Label>
              <TextArea
                placeholder="Short label shown in filters and listing forms."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </TextField>

            <div className="grid gap-4 sm:grid-cols-2">
              <TextField fullWidth isRequired>
                <Label>Sort order</Label>
                <Input
                  inputMode="numeric"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                />
                <Description className="text-xs text-campus-ink/55">
                  Lower numbers appear first.
                </Description>
              </TextField>

              <label className="flex cursor-pointer items-center gap-2.5 self-end rounded-lg border border-line bg-surface-subtle px-3 py-2.5 text-sm text-campus-ink">
                <input
                  checked={isActive}
                  className="size-4 rounded border-campus-mist accent-campus-leaf"
                  type="checkbox"
                  onChange={(event) => setIsActive(event.target.checked)}
                />
                <span>
                  <span className="block font-medium">Active</span>
                  <span className="block text-xs text-campus-ink/50">
                    Visible to sellers
                  </span>
                </span>
              </label>
            </div>

            <div className="border-t border-line pt-4">
              <Button
                className="min-h-10 w-full sm:w-auto"
                isDisabled={isSaving}
                type="submit"
                variant="primary"
              >
                <Icon className="size-4" name="plus" />
                {isSaving ? "Saving…" : "Add category"}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
