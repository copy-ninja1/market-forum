import { Button, Description, FieldError, Input, Label, TextField } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FormError } from "@/components/feedback/FormError";
import { Icon } from "@/components/ui/Icon";
import { InstitutionComboBox } from "@/components/ui/InstitutionComboBox";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { ROUTES } from "@/constants/route.constants";
import { signUpSchema } from "@/features/auth/schemas/authSchemas";
import { authService } from "@/features/auth/services/authService";
import type { AuthFieldErrors } from "@/features/auth/types/auth.interfaces";
import { getErrorMessage } from "@/utils/error.utils";
import { mapZodErrors } from "@/utils/validation.utils";

type SignUpLocationState = {
  from?: string;
};

export function SignUpForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [displayName, setDisplayName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = signUpSchema.safeParse({ email, password, displayName, institution });
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.signUp(parsed.data);
      const state = location.state as SignUpLocationState | null;
      const redirectTo =
        state?.from && state.from !== ROUTES.signUp ? state.from : ROUTES.browse;
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setFormError(getErrorMessage(error, "Could not create your account."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="space-y-2">
        <p className="eyebrow">Create account</p>
        <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
          Join the marketplace
        </h1>
        <p className="text-sm leading-relaxed text-campus-ink/65">
          Create a campus account to post listings and report suspicious ones.
        </p>
      </div>

      {formError ? <FormError message={formError} title="Sign up failed" /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField fullWidth isInvalid={Boolean(fieldErrors.displayName)} isRequired>
          <Label>Display name</Label>
          <Input
            autoComplete="name"
            name="displayName"
            placeholder="Ada Okafor"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
          />
          {fieldErrors.displayName ? <FieldError>{fieldErrors.displayName}</FieldError> : null}
        </TextField>

        <InstitutionComboBox
          error={fieldErrors.institution}
          isRequired
          value={institution}
          onChange={setInstitution}
        />
      </div>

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
        <Description className="text-sm text-campus-ink/60">
          Use your campus email so buyers know you are a student member.
        </Description>
        {fieldErrors.email ? <FieldError>{fieldErrors.email}</FieldError> : null}
      </TextField>

      <TextField fullWidth isInvalid={Boolean(fieldErrors.password)} isRequired>
        <Label>Password</Label>
        <PasswordInput
          autoComplete="new-password"
          name="password"
          value={password}
          onChange={setPassword}
        />
        <Description className="text-sm text-campus-ink/60">
          Use at least 6 characters.
        </Description>
        {fieldErrors.password ? <FieldError>{fieldErrors.password}</FieldError> : null}
      </TextField>

      <p className="text-xs leading-relaxed text-campus-ink/55">
        By creating an account, you agree to our{" "}
        <Link
          className="font-medium text-brand-700 underline-offset-2 hover:text-brand-800 hover:underline"
          to={ROUTES.terms}
        >
          Terms of Service
        </Link>
        ,{" "}
        <Link
          className="font-medium text-brand-700 underline-offset-2 hover:text-brand-800 hover:underline"
          to={ROUTES.privacy}
        >
          Privacy Policy
        </Link>
        , and{" "}
        <Link
          className="font-medium text-brand-700 underline-offset-2 hover:text-brand-800 hover:underline"
          to={ROUTES.acceptableUse}
        >
          Acceptable Use Policy
        </Link>
        .
      </p>

      <Button
        className="min-h-11 w-full"
        isDisabled={isSubmitting}
        type="submit"
        variant="primary"
      >
        {isSubmitting ? "Creating account…" : "Create account"}
        {!isSubmitting ? <Icon className="size-4" name="arrowRight" /> : null}
      </Button>

      <div className="border-t border-line pt-5">
        <p className="text-center text-sm text-campus-ink/65">
          Already have an account?{" "}
          <Link
            className="inline-flex min-h-9 items-center font-semibold text-brand-700 hover:text-brand-800 hover:underline"
            to={ROUTES.signIn}
          >
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
}
