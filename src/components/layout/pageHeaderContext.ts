import { createContext, useContext, useEffect } from "react";

type PageHeaderTitleContextValue = {
  readonly setPageTitle: (title: string | null) => void;
};

export const PageHeaderTitleContext = createContext<PageHeaderTitleContextValue>({
  setPageTitle: () => {},
});

/**
 * Lets a nested page publish its display title to the shared app header.
 * The title is cleared automatically when the page unmounts or changes.
 */
export function usePageHeaderTitle(title: string | null | undefined): void {
  const { setPageTitle } = useContext(PageHeaderTitleContext);

  useEffect(() => {
    setPageTitle(title ?? null);
    return () => {
      setPageTitle(null);
    };
  }, [setPageTitle, title]);
}
