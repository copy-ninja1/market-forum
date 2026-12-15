import { Button, Description, FieldError, Input, Label, ListBox, Select, TextField } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { FormError } from "@/components/feedback/FormError";
import { SuccessMessage } from "@/components/feedback/SuccessMessage";
import { Icon } from "@/components/ui/Icon";
import { updateProfileSchema } from "@/features/profiles/schemas/profileSchemas";
import type { ProfileFormProps } from "@/features/profiles/types/profile.interfaces";
import type { ContactType } from "@/features/listings/types/listing.types";
import { getErrorMessage } from "@/utils/error.utils";
import { mapZodErrors, type FieldErrors } from "@/utils/validation.utils";

export function ProfileForm({ profile, isSubmitting = false, onSubmit }: ProfileFormProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [institution, setInstitution] = useState(profile.institution);
  const [preferredContactType, setPreferredContactType] = useState<ContactType>(
    profile.preferredContactType,
  );
  const [preferredContactValue, setPreferredContactValue] = useState(profile.preferredContactValue);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSuccessMessage(null);
    setFieldErrors({});

    const parsed = updateProfileSchema.safeParse({
      displayName,
      institution,
      preferredContactType,
      preferredContactValue,
    });

    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit(parsed.data);
      setSuccessMessage("Profile updated successfully.");
    } catch (error) {
      setFormError(getErrorMessage(error, "Could not update profile."));
    } finally {
      setIsSaving(false);
    }
  };

  const disabled = isSubmitting || isSaving;

  return (
    <form className="space-y-7" onSubmit={handleSubmit} noValidate>
      {successMessage ? <SuccessMessage message={successMessage} title="Saved" /> : null}
      {formError ? <FormError message={formError} /> : null}

      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
          <span
            aria-hidden
            className="inline-flex size-7 items-center justify-center rounded-md bg-brand-50 text-brand-700 ring-1 ring-brand-100"
          >
            <Icon className="size-4" name="user" />
          </span>
          Public identity
        </legend>
        <p className="-mt-1 text-xs leading-relaxed text-campus-ink/55">
          This is what buyers see on your listings and public member page.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <TextField fullWidth isInvalid={Boolean(fieldErrors.displayName)} isRequired>
            <Label>Display name</Label>
            <Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
            <Description className="text-sm text-campus-ink/60">
              Shown on your listings and public page.
            </Description>
            {fieldErrors.displayName ? <FieldError>{fieldErrors.displayName}</FieldError> : null}
          </TextField>

          <TextField fullWidth isInvalid={Boolean(fieldErrors.institution)} isRequired>
            <Label>Institution</Label>
            <Input value={institution} onChange={(event) => setInstitution(event.target.value)} />
            <Description className="text-sm text-campus-ink/60">
              Your school, university, or campus.
            </Description>
            {fieldErrors.institution ? <FieldError>{fieldErrors.institution}</FieldError> : null}
          </TextField>
        </div>
      </fieldset>

      <div className="border-t border-line" />

      <fieldset className="space-y-4">
        <legend className="flex items-center gap-2 text-sm font-semibold text-campus-ink">
          <span
            aria-hidden
            className="inline-flex size-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
          >
            <Icon className="size-4" name="mail" />
          </span>
          Contact preferences
        </legend>
        <p className="-mt-1 text-xs leading-relaxed text-campus-ink/55">
          Used to pre-fill new listings. Each published listing has its own public contact detail.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <Select
            fullWidth
            selectedKey={preferredContactType}
            onSelectionChange={(key) => setPreferredContactType(String(key) as ContactType)}
          >
            <Label>Preferred contact type</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="email" textValue="Email">
                  Email
                </ListBox.Item>
                <ListBox.Item id="phone" textValue="Phone">
                  Phone
                </ListBox.Item>
                <ListBox.Item id="other" textValue="Other">
                  Other
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          <TextField fullWidth isInvalid={Boolean(fieldErrors.preferredContactValue)} isRequired>
            <Label>Preferred contact detail</Label>
            <Input
              value={preferredContactValue}
              onChange={(event) => setPreferredContactValue(event.target.value)}
            />
            <Description className="text-sm text-campus-ink/60">
              Your email, phone number, or another way to reach you.
            </Description>
            {fieldErrors.preferredContactValue ? (
              <FieldError>{fieldErrors.preferredContactValue}</FieldError>
            ) : null}
          </TextField>
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-campus-ink/50">
          Changes apply to your public profile immediately.
        </p>
        <Button
          className="min-h-10 sm:min-w-36"
          isDisabled={disabled}
          type="submit"
          variant="primary"
        >
          {disabled ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
