"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { EditorialBrush } from "@/components/svg/editorial-brush";
import {
  headerNavLinkClassName,
  headerNavTextClassName,
} from "./header-nav-styles";

interface HeaderNavLinkProps {
  href: string;
  label: string;
  active?: boolean;
  selectionBrush?: ReactNode;
}

const normalizePathname = (path: string): string => {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
};

const HeaderNavLink = ({ href, label, active, selectionBrush }: HeaderNavLinkProps) => {
  const pathname = usePathname();
  const isActive = active ?? normalizePathname(pathname) === normalizePathname(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={headerNavLinkClassName}
    >
      <span className={headerNavTextClassName}>{label}</span>
      {isActive && (
        selectionBrush ?? <EditorialBrush
          variant="selection"
          className="absolute bottom-1 left-1/2 h-3 w-[72px] -translate-x-1/2 text-google-paper/80"
        />
      )}
    </Link>
  );
};

export { HeaderNavLink };
