"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { FatwaCategory } from "@/lib/types";

const icons: Record<FatwaCategory, string> = {
  العبادات: "🕌",
  المعاملات: "💼",
  الأسرة: "👪",
  العقيدة: "📖",
  الأخلاق: "🌿",
  "فتاوى عامة": "❓",
};

type Props = {
  category: FatwaCategory;
  active: boolean;
  onSelect: (category: FatwaCategory | null) => void;
};

export const CategoryCard = ({ category, active, onSelect }: Props) => {
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "flex h-28 w-full flex-col justify-between rounded-2xl border border-primary/10 bg-white/80 p-4 text-right backdrop-blur transition-colors",
        active ? "border-primary bg-primary/10" : "hover:border-primary/40",
      )}
      onClick={() => onSelect(active ? null : category)}
      aria-pressed={active}
    >
      <span className="text-2xl">{icons[category]}</span>
      <div>
        <p className="text-sm text-muted">قسم الفتاوى</p>
        <p className="text-base font-semibold text-primary-dark">{category}</p>
      </div>
    </motion.button>
  );
};
