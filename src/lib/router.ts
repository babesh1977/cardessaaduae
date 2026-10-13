// Thin compatibility layer so page/component code can use familiar
// navigation helpers on top of TanStack Router.
import {
  Link as TanstackLink,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import type { ComponentType } from "react";

type LinkProps = {
  to: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  [key: string]: unknown;
};

export const Link = TanstackLink as unknown as ComponentType<LinkProps>;

export function useNavigate() {
  const router = useRouter();
  return (to: string, options?: { replace?: boolean }) =>
    router.navigate({ to, replace: options?.replace } as never);
}

export function useLocation() {
  const location = useRouterState({ select: (s) => s.location });
  return {
    pathname: location.pathname,
    search: location.searchStr,
    hash: location.hash,
    key: location.href,
  };
}

export function useSearchParams(): [URLSearchParams] {
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  return [new URLSearchParams(searchStr)];
}
