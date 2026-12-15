import { Button, Description, FieldError, Label, TextField } from "@heroui/react";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FormError } from "@/components/feedback/FormError";
import { ROUTES } from "@/constants/route.constants";
import { AuthActionStatusMark } from "@/features/auth/components/AuthActionStatusMark";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { confirmPasswordResetSchema } from "@/features/auth/schemas/authSchemas";
import { authActionService } from "@/features/auth/services/authActionService";
import type { AuthActionMode, AuthActionStatus } from "@/features/auth/types/authAction.types";
import { getErrorMessage } from "@/utils/error.utils";
import { mapZodErrors, type FieldErrors } from "@/utils/validation.utils";

function assertNever(value: never): never {
  throw new Error(`Unhandled auth action mode: ${String(value)}`);
}

function successCopy(mode: AuthActionMode, email: string | null): {
  title: string;
  body: string;
} {
  switch (mode) {
    case "verifyEmail":
    case "verifyAndChangeEmail":
      return {
        title: "Email confirmed",
        body: email
          ? `${email} is verified. You can post listings and manage your campus account.`
          : "Your email is verified. You can post listings and manage your campus account.",
      };
    case "resetPassword":
      return {
        title: "Password updated",
        body: "Your new password is ready. Sign in to get back to the marketplace.",
      };
    case "recoverEmail":
      return {
        title: "Email restored",
        body: email
          ? `Your account email is back to ${email}.`
          : "Your previous email address has been restored.",
      };
    case "revertSecondFactorAddition":
      return {
        title: "Change reverted",
        body: "The recent security change on your account was cancelled.",
      };
    default:
      return assertNever(mode);
  }
}

export function AuthActionPanel() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isLoading: isAuthLoading, refreshUser } = useAuth();
  const modeParam = searchParams.get("mode");
  const oobCode = searchParams.get("oobCode");

  const [status, setStatus] = useState<AuthActionStatus>("idle");
  const [mode, setMode] = useState<AuthActionMode | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [didCompleteCode, setDidCompleteCode] = useState(false);

  useEffect(() => {
    if (didCompleteCode) {
      return;
    }

    let cancelled = false;

    async function run(): Promise<void> {
      if (oobCode && authActionService.isAuthActionMode(modeParam)) {
        setMode(modeParam);
        setStatus("loading");
        setErrorMessage(null);

        try {
          const info = await authActionService.inspectAuthActionCode(oobCode, modeParam);
          if (cancelled) {
            return;
          }

          setEmail(info.email);

          if (modeParam === "resetPassword") {
            setStatus("ready");
            return;
          }

          if (modeParam === "verifyEmail" || modeParam === "verifyAndChangeEmail") {
            await authActionService.completeEmailVerification(oobCode);
            if (!cancelled) {
              await refreshUser();
            }
          } else if (modeParam === "recoverEmail") {
            await authActionService.completeEmailRecovery(oobCode);
            if (!cancelled) {
              await refreshUser();
            }
          } else if (modeParam === "revertSecondFactorAddition") {
            await authActionService.completeEmailRecovery(oobCode);
            if (!cancelled) {
              await refreshUser();
            }
          } else {
            assertNever(modeParam);
          }

          if (!cancelled) {
            setDidCompleteCode(true);
            setStatus("success");
          }
        } catch (cause) {
          if (!cancelled) {
            setStatus("error");
            setErrorMessage(
              getErrorMessage(cause, "Could not complete this email action."),
            );
          }
        }
        return;
      }

      if (isAuthLoading) {
        setStatus("loading");
        return;
      }

      const alreadyVerified = user?.emailVerified === true;
      const verifiedEmail = user?.email ?? null;

      if (!modeParam && !oobCode && alreadyVerified) {
        setMode("verifyEmail");
        setEmail(verifiedEmail);
        setStatus("success");
        return;
      }

      if (!authActionService.isAuthActionMode(modeParam)) {
        setStatus("unsupported");
        setErrorMessage("This email link is missing a valid action.");
        return;
      }

      if (
        (modeParam === "verifyEmail" || modeParam === "verifyAndChangeEmail") &&
        alreadyVerified
      ) {
        setMode(modeParam);
        setEmail(verifiedEmail);
        setStatus("success");
        return;
      }

      setStatus("error");
      setErrorMessage("This email link is incomplete. Open the latest message and try again.");
      setMode(modeParam);
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [
    didCompleteCode,
    isAuthLoading,
    modeParam,
    oobCode,
    refreshUser,
    user?.email,
    user?.emailVerified,
  ]);

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!oobCode) {
      return;
    }

    setFieldErrors({});
    setErrorMessage(null);

    const parsed = confirmPasswordResetSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setFieldErrors(mapZodErrors(parsed.error));
      return;
    }

    setIsSubmitting(true);
    try {
      await authActionService.completePasswordReset(oobCode, parsed.data.password);
      setDidCompleteCode(true);
      setStatus("success");
    } catch (cause) {
      setErrorMessage(getErrorMessage(cause, "Could not update your password."));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "idle" || status === "loading") {
    return (
      <div className="space-y-3" aria-busy="true" aria-live="polite">
        <AuthActionStatusMark variant="loading" />
        <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
          Opening your link
        </h1>
        <p className="text-sm leading-relaxed text-campus-ink/70">
          One moment while we finish the request from your inbox.
        </p>
      </div>
    );
  }

  if (status === "unsupported" || (status === "error" && mode === null)) {
    return (
      <div className="space-y-5">
        <AuthActionStatusMark variant="error" />
        <div className="space-y-2">
          <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
            Link not recognized
          </h1>
          <p className="text-sm leading-relaxed text-campus-ink/70">
            {errorMessage ?? "Open the latest email from Student Market Forum and use that link."}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            variant="primary"
            onPress={() => navigate(ROUTES.signIn)}
          >
            Back to sign in
          </Button>
          <Button
            className="w-full sm:w-auto"
            variant="secondary"
            onPress={() => navigate(ROUTES.passwordReset)}
          >
            Request a new link
          </Button>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="space-y-5">
        <AuthActionStatusMark variant="error" />
        <div className="space-y-2">
          <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
            Could not finish
          </h1>
          <p className="text-sm leading-relaxed text-campus-ink/70">
            {errorMessage ?? "This link may have expired or already been used."}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            variant="primary"
            onPress={() => navigate(ROUTES.signIn)}
          >
            Sign in
          </Button>
          <Button
            className="w-full sm:w-auto"
            variant="secondary"
            onPress={() =>
              navigate(mode === "resetPassword" ? ROUTES.passwordReset : ROUTES.signUp)
            }
          >
            {mode === "resetPassword" ? "Request a new reset" : "Create account"}
          </Button>
        </div>
      </div>
    );
  }

  if (status === "ready" && mode === "resetPassword") {
    return (
      <form className="space-y-5" onSubmit={handlePasswordSubmit} noValidate>
        <div className="space-y-2">
          <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">
            Choose a new password
          </h1>
          <p className="text-sm leading-relaxed text-campus-ink/70">
            {email
              ? `Set a new password for ${email}.`
              : "Set a new password for your campus account."}
          </p>
        </div>

        {errorMessage ? (
          <FormError message={errorMessage} title="Reset failed" />
        ) : null}

        <TextField isInvalid={Boolean(fieldErrors.password)} isRequired fullWidth>
          <Label>New password</Label>
          <PasswordInput
            autoComplete="new-password"
            name="password"
            value={password}
            onChange={setPassword}
          />
          <Description className="text-sm text-campus-ink/70">
            Use at least 6 characters.
          </Description>
          {fieldErrors.password ? <FieldError>{fieldErrors.password}</FieldError> : null}
        </TextField>

        <TextField isInvalid={Boolean(fieldErrors.confirmPassword)} isRequired fullWidth>
          <Label>Confirm password</Label>
          <PasswordInput
            autoComplete="new-password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
          {fieldErrors.confirmPassword ? (
            <FieldError>{fieldErrors.confirmPassword}</FieldError>
          ) : null}
        </TextField>

        <Button className="min-h-11 w-full" type="submit" isDisabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save new password"}
        </Button>
      </form>
    );
  }

  if (status === "success" && mode) {
    const copy = successCopy(mode, email);
    return (
      <div className="space-y-5 auth-action-success">
        <AuthActionStatusMark variant="success" />
        <div className="space-y-2">
          <h1 className="font-display text-3xl tracking-tight text-campus-ink sm:text-4xl">{copy.title}</h1>
          <p className="text-sm leading-relaxed text-campus-ink/70">{copy.body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            variant="primary"
            onPress={() => navigate(mode === "resetPassword" ? ROUTES.signIn : ROUTES.browse)}
          >
            {mode === "resetPassword" ? "Sign in" : "Browse listings"}
          </Button>
          {mode !== "resetPassword" ? (
            <Button
              className="w-full sm:w-auto"
              variant="secondary"
              onPress={() => navigate(ROUTES.signIn)}
            >
              Sign in
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  return null;
}
