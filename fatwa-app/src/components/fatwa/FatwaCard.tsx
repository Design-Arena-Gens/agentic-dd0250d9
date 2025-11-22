"use client";

import Link from "next/link";
import { Bookmark, CalendarDays, Eye } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Fatwa } from "@/lib/types";
import { cn } from "@/lib/utils";

type FatwaCardProps = {
  fatwa: Fatwa;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  highlighted?: boolean;
};

export const FatwaCard = ({
  fatwa,
  isFavorite,
  onToggleFavorite,
  highlighted = false,
}: FatwaCardProps) => {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-primary/10 bg-white/80 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:shadow-xl",
        highlighted && "shadow-soft",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-dark">
          {fatwa.category}
        </span>
        <button
          onClick={() => onToggleFavorite(fatwa.id)}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
            isFavorite
              ? "border-primary bg-primary/15 text-primary-dark"
              : "border-transparent text-muted hover:border-primary/30 hover:text-primary-dark",
          )}
          aria-pressed={isFavorite}
          aria-label="إضافة إلى المفضلة"
        >
          <Bookmark
            size={18}
            className={cn(isFavorite && "text-primary-dark")}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>
      <Link href={`/fatwa/${fatwa.id}`} className="mt-4 flex flex-1 flex-col">
        <h3 className="text-lg font-semibold text-primary-dark transition-colors group-hover:text-primary">
          {fatwa.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">
          {fatwa.content}
        </p>
        <div className="mt-auto flex items-center justify-between pt-6 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={16} />
            {formatDate(fatwa.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye size={16} />
            {fatwa.views.toLocaleString("ar")}
          </span>
        </div>
      </Link>
    </article>
  );
};
