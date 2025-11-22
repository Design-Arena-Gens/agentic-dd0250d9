"use client";

import { Toaster } from "react-hot-toast";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "var(--font-app-sans, sans-serif)",
            direction: "rtl",
          },
        }}
      />
    </>
  );
};
