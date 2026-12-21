import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./ui";
import { localizedPath, routeFromInternal } from "../i18n";

export function Breadcrumbs({
  lang,
  items,
}: {
  lang: string;
  items: { name: string; path: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-surface">
      <Container className="py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={it.path} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />
                )}
                {last ? (
                  <span className="font-medium text-foreground" aria-current="page">
                    {it.name}
                  </span>
                ) : (
                  (() => {
                    const { key, child } = routeFromInternal(it.path);
                    return (
                      <Link
                        href={localizedPath(lang, key, child)}
                        className="transition-colors hover:text-foreground"
                      >
                        {it.name}
                      </Link>
                    );
                  })()
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
}
