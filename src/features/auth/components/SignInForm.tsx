import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FormError } from "@/components/feedback/FormError";
import { Icon } from "@/components/ui/Icon";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { signInSchema } from "@/features/auth/schemas/authSchemas";
import { authService } from "@/features/auth/services/authService";
import type { AuthFieldErrors } from "@/features/auth/types/auth.interfaces";
import { ROUTES } from "@/constants/route.constants";
import { getErrorMessage } from "@/utils/error.utils";
import { mapZodErrors } from "@/utils/validation.utils";

type SignInLocationState = {
  from?: string;
};

export function SignInForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = signInSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.signIn(parsed.data);
      const state = location.state as SignInLocationState | null;
      const redirectTo = state?.from && state.from !== ROUTES.signIn ? state.from : ROUTES.browse;
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setFormError(getErrorMessage(error, "Could not sign in."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="space-y-2">
        <p className="eyebrow">Sign in</p>
        <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
          Welcome back
        </h1>
        <p className="text-sm leading-relaxed text-campus-ink/65">
          Sign in to manage listings, contact sellers, and report suspicious posts.
        </p>
      </div>

      {formError ? <FormError message={formError} title="Sign in failed" /> : null}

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

      <TextField fullWidth isInvalid={Boolean(fieldErrors.password)} isRequired>
        <Label>Password</Label>
        <PasswordInput
          autoComplete="current-password"
          name="password"
          value={password}
          onChange={setPassword}
        />
        {fieldErrors.password ? <FieldError>{fieldErrors.password}</FieldError> : null}
      </TextField>

      <div className="-mt-1 flex justify-end">
        <Link
          className="inline-flex min-h-9 items-center text-sm font-medium text-brand-700 hover:text-brand-800 hover:underline"
          to={ROUTES.passwordReset}
        >
          Forgot password?
        </Link>
      </div>

      <Button
        className="min-h-11 w-full"
        isDisabled={isSubmitting}
        type="submit"
        variant="primary"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
        {!isSubmitting ? <Icon className="size-4" name="arrowRight" /> : null}
      </Button>

      <div className="border-t border-line pt-5">
        <p className="text-center text-sm text-campus-ink/65">
          New here?{" "}
          <Link
            className="inline-flex min-h-9 items-center font-semibold text-brand-700 hover:text-brand-800 hover:underline"
            to={ROUTES.signUp}
          >
            Create an account
          </Link>
        </p>
      </div>
    </form>
  );
}
