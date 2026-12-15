import { Button } from "@heroui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Modal } from "@/components/ui/Modal";
import { authRequiredMessage, isAuthRequiredPath, ROUTES } from "@/constants/route.constants";
import { AuthGateContext } from "@/features/auth/context/authGateContext";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { AuthGateRequestOptions } from "@/features/auth/types/auth.interfaces";

type PendingAuthRequest = {
  readonly from: string;
  readonly message?: string;
};

const DEFAULT_DESCRIPTION = "You need to sign in to use this feature.";

function resolveInternalPath(anchor: HTMLAnchorElement): string | null {
  if (anchor.target && anchor.target !== "_self") {
    return null;
  }
  if (anchor.hasAttribute("download")) {
    return null;
  }

  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#")) {
    return null;
  }

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return null;
  }

  if (url.origin !== window.location.origin) {
    return null;
  }

  return `${url.pathname}${url.search}${url.hash}`;
}

export function AuthGateProvider() {
  const { isAuthenticated, isLoading } = useAuth();
  const { pathname, search, hash, key } = useLocation();
  const [request, setRequest] = useState<PendingAuthRequest | null>(null);
  const [lastLocationKey, setLastLocationKey] = useState(key);

  if (lastLocationKey !== key) {
    setLastLocationKey(key);
    setRequest(null);
  }

  const closeRequest = useCallback(() => {
    setRequest(null);
  }, []);

  const promptSignIn = useCallback(
    (options?: AuthGateRequestOptions) => {
      const from = options?.from ?? `${pathname}${search}${hash}`;
      setRequest({
        from,
        message: options?.message ?? authRequiredMessage(from),
      });
    },
    [hash, pathname, search],
  );

  const requireAuth = useCallback(
    (options?: AuthGateRequestOptions) => {
      if (isAuthenticated) {
        return true;
      }
      promptSignIn(options);
      return false;
    },
    [isAuthenticated, promptSignIn],
  );

  useEffect(() => {
    if (isAuthenticated || isLoading) {
      return;
    }

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      const destination = resolveInternalPath(anchor);
      if (!destination) {
        return;
      }

      const url = new URL(destination, window.location.origin);
      if (!isAuthRequiredPath(url.pathname)) {
        return;
      }

      event.preventDefault();
      promptSignIn({ from: destination });
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [isAuthenticated, isLoading, promptSignIn]);

  const contextValue = useMemo(
    () => ({ requireAuth, promptSignIn }),
    [promptSignIn, requireAuth],
  );

  const isRequestVisible = request !== null && !isAuthenticated;
  const from = request?.from ?? `${pathname}${search}${hash}`;

  return (
    <AuthGateContext.Provider value={contextValue}>
      <Outlet />
      <Modal
        description={request?.message ?? DEFAULT_DESCRIPTION}
        isOpen={isRequestVisible}
        size="sm"
        title="Sign in required"
        onClose={closeRequest}
      >
        <p className="text-sm leading-relaxed text-campus-ink/65">
          Sign in to continue, or create an account if you are new here.
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button className="min-h-11" variant="secondary" onPress={closeRequest}>
            Not now
          </Button>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-campus-leaf px-5 text-sm font-semibold text-white transition hover:bg-campus-leaf-deep"
            state={{ from }}
            to={ROUTES.signIn}
            onClick={closeRequest}
          >
            Sign in
          </Link>
        </div>
        <p className="mt-4 text-center text-sm text-campus-ink/65">
          New here?{" "}
          <Link
            className="font-semibold text-brand-700 underline-offset-2 hover:text-brand-800 hover:underline"
            state={{ from }}
            to={ROUTES.signUp}
            onClick={closeRequest}
          >
            Create an account
          </Link>
        </p>
      </Modal>
    </AuthGateContext.Provider>
  );
}
