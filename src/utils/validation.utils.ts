import type { ZodError } from "zod";

export type FieldErrors = Record<string, string>;

/**
 * Maps Zod issues to a flat `{ field: message }` record, keeping the first
 * message per field. Supports nested paths (e.g. `images.0.url`) and
 * single-key paths used by form schemas.
 */
export function mapZodErrors(error: ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".");
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}
