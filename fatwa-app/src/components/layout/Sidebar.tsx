"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import { useFatwaNotifications } from "@/hooks/useFatwaNotifications";
import { cn } from "@/lib/utils";
import { navLinks } from "./navLinks";

export const Sidebar = () => {
  const pathname = usePathname();
  const { enabled, toggle } = useFatwaNotifications();

  return (
    <aside className="glass-card sticky top-6 hidden h-[calc(100vh-3rem)] w-72 flex-shrink-0 flex-col justify-between rounded-2xl p-6 shadow-soft lg:flex">
      <div>
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
              ف
            </span>
            <div>
              <p className="text-sm text-muted">منصة الفتوى</p>
              <h1 className="text-xl font-semibold text-primary-dark">
                منبر الفتاوى
              </h1>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            ابحث عن الفتاوى الموثوقة واحصل على إجابات موثوقة لأسئلتك الشرعية.
          </p>
        </div>

        <nav className="space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all",
                  "hover:bg-primary/10 hover:text-primary-dark",
                  isActive ? "bg-primary/15 text-primary-dark" : "text-muted",
                )}
              >
                <Icon size={18} />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-2xl bg-primary/10 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-primary-dark">
              إشعارات الفتاوى
            </p>
            <p className="text-xs text-muted">
              استلم تنبيهاً عند إضافة فتوى جديدة.
            </p>
          </div>
          <button
            onClick={toggle}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border transition-all",
              enabled
                ? "border-primary bg-primary/10 text-primary-dark"
                : "border-gray-200 text-muted hover:border-primary/50",
            )}
            aria-pressed={enabled}
            aria-label="تبديل الإشعارات"
          >
            <Bell size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};
