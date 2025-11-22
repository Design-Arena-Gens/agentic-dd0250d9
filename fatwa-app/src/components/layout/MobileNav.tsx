"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, X } from "lucide-react";
import { useFatwaNotifications } from "@/hooks/useFatwaNotifications";
import { navLinks } from "./navLinks";
import { cn } from "@/lib/utils";

export const MobileNav = () => {
  const pathname = usePathname();
  const { enabled, toggle } = useFatwaNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative mb-4 flex items-center justify-between rounded-2xl bg-white/75 px-4 py-3 shadow-sm backdrop-blur lg:hidden">
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 text-primary"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="القائمة الرئيسية"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      <div className="text-center">
        <p className="text-xs text-muted">منصة الفتوى</p>
        <p className="text-base font-semibold text-primary-dark">منبر الفتاوى</p>
      </div>
      <button
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
          enabled
            ? "border-primary bg-primary/10 text-primary-dark"
            : "border-gray-200 text-muted",
        )}
        onClick={toggle}
        aria-label="تفعيل الإشعارات"
        aria-pressed={enabled}
      >
        <Bell size={18} />
      </button>
      {open && (
        <div className="absolute left-4 right-4 top-20 z-50 rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur">
          <nav className="flex flex-col gap-2 text-sm">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3",
                    "hover:bg-primary/10 hover:text-primary-dark",
                    isActive ? "bg-primary/15 text-primary-dark" : "text-muted",
                  )}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={17} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
};
