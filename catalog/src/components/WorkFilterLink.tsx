"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import type { WorkFilter } from "../lib/types";

type Filter = WorkFilter | "Available";

function filterHref(search: string, filter: Filter) {
  const query = new URLSearchParams(search);
  if (filter === "Available") {
    if (query.get("available") === "1") query.delete("available");
    else query.set("available", "1");
  } else if (filter === "All") {
    query.delete("category");
  } else {
    query.set("category", filter);
  }
  return query.size ? `/works?${query}` : "/works";
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { filter: Filter };

export default function WorkFilterLink({ filter, ...props }: Props) {
  const params = useSearchParams();

  return (
    <Link
      {...props}
      href={filterHref(params.toString(), filter)}
      prefetch={false}
      onNavigate={(event) => {
        // A second click can arrive before React renders the first selection.
        const href = filterHref(window.location.search, filter);
        window.history.replaceState(null, "", href);
        event.preventDefault();
      }}
    />
  );
}
