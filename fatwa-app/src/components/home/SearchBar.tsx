"use client";

import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const SearchBar = ({ value, onChange }: Props) => {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-transparent bg-white/85 py-4 pr-4 pl-12 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
        placeholder="ابحث عن فتوى أو كلمة مفتاحية..."
        dir="rtl"
      />
    </div>
  );
};
