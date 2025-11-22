"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Fatwa } from "@/lib/types";
import { FatwaCard } from "./FatwaCard";

type Props = {
  title: string;
  actionLabel?: string;
  actionHref?: string;
  items: Fatwa[];
  onToggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

export const FatwaSection = ({
  title,
  actionLabel,
  actionHref,
  items,
  onToggleFavorite,
  isFavorite,
}: Props) => {
  if (!items.length) return null;
  return (
    <section className="rounded-3xl bg-white/75 p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted">محتوى منسق خصيصاً لك</p>
          <h2 className="text-xl font-semibold text-primary-dark">{title}</h2>
        </div>
        {actionHref && actionLabel && (
          <Link
            href={actionHref}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
          >
            {actionLabel}
            <ArrowLeft size={16} />
          </Link>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((fatwa) => (
          <FatwaCard
            key={fatwa.id}
            fatwa={fatwa}
            highlighted
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite(fatwa.id)}
          />
        ))}
      </div>
    </section>
  );
};
