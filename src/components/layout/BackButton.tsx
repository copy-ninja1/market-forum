import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import { fallbackPathFor } from "@/constants/route.constants";

type BackButtonProps = {
  readonly className?: string;
  readonly fallbackTo?: string;
};

/**
 * Mobile-style back control. Pops browser history when available and falls
 * back to the logical parent route on direct deep-link visits.
 */
export function BackButton({ className = "", fallbackTo }: BackButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
      return;
    }
    navigate(fallbackTo ?? fallbackPathFor(location.pathname), { replace: true });
  };

  return (
    <button
      aria-label="Go back"
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl  bg-white text-campus-ink transition hover:bg-surface-subtle active:scale-95 ${className}`.trim()}
      type="button"
      onClick={handleBack}
    >
      <Icon className="size-5" name="arrowLeft" />
    </button>
  );
}
