import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FormError } from "@/components/feedback/FormError";
import { SuccessMessage } from "@/components/feedback/SuccessMessage";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/route.constants";
import { passwordResetSchema } from "@/features/auth/schemas/authSchemas";
import { authService } from "@/features/auth/services/authService";
import type { AuthFieldErrors } from "@/features/auth/types/auth.interfaces";
import { getErrorMessage } from "@/utils/error.utils";
import { mapZodErrors } from "@/utils/validation.utils";

export function PasswordResetForm() {
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setIsSuccess(false);

    const parsed = passwordResetSchema.safeParse({ email });
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.resetPassword(parsed.data);
      setIsSuccess(true);
    } catch (error) {
      setFormError(getErrorMessage(error, "Could not send reset email."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="space-y-2">
        <p className="eyebrow">Account recovery</p>
        <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
          Reset password
        </h1>
        <p className="text-sm leading-relaxed text-campus-ink/65">
          Enter your account email and we will send a secure link to choose a new password.
        </p>
      </div>

      {isSuccess ? (
        <SuccessMessage
          message="If an account exists for that address, you will receive reset instructions shortly."
          title="Check your inbox"
        />
      ) : null}

      {formError ? <FormError message={formError} title="Reset failed" /> : null}

      <TextField fullWidth isInvalid={Boolean(fieldErrors.email)} isRequired>
        <Label>Email</Label>
        <Input
          autoComplete="email"
          inputMode="email"
          name="email"
          placeholder="you@campus.edu"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {fieldErrors.email ? <FieldError>{fieldErrors.email}</FieldError> : null}
      </TextField>

      <Button
        className="min-h-11 w-full"
        isDisabled={isSubmitting}
        type="submit"
        variant="primary"
      >
        {isSubmitting ? "Sending…" : "Send reset link"}
        {!isSubmitting ? <Icon className="size-4" name="mail" /> : null}
      </Button>

      <div className="border-t border-line pt-5">
        <p className="text-center text-sm text-campus-ink/65">
          <Link
            className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800 hover:underline"
            to={ROUTES.signIn}
          >
            <Icon className="size-4" name="arrowLeft" />
            Back to sign in
          </Link>
        </p>
      </div>
    </form>
  );
}
